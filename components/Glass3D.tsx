"use client";

/**
 * Scroll-driven 3D glass sheet (Three.js / React Three Fiber).
 *
 * Isolated from the rest of the site: load it with `next/dynamic` and
 * `ssr: false`. The scene does not animate on its own — it renders whatever
 * `progress` (0…1, driven by GSAP ScrollTrigger) says:
 *
 *   0 → ROTATION_END   the sheet tilts backward from upright to lying flat
 *   ROTATION_END → 1   horizontal product detail (callouts — rendered in the DOM)
 *
 * The camera distance is solved every frame from the sheet's projected
 * corners, so the glass keeps a large, constant share of the viewport at
 * every angle and on every screen shape.
 */

import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/* ------------------------------------------------------------------ */
/* Scene constants                                                     */
/* ------------------------------------------------------------------ */

const PANEL = { width: 1.9, height: 2.6 };
/** Polished bevel: size in the panel plane (units) and depth as a share of thickness. */
const BEVEL = { size: 0.014, depthShare: 0.2 };
/** Constant yaw revealing the polished side edge (≈12.6°). */
const YAW = -0.22;

/**
 * Millimetres → scene units. Exaggerated on purpose: at true scale a 10 mm
 * edge on a large sheet would be a hairline. This is a demonstration model.
 */
export const MM_TO_UNITS = 0.01;

/** Scroll fraction at which the sheet is fully horizontal; the rest is the detail hold. */
export const ROTATION_END = 0.75;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const clamp01 = (t: number) => THREE.MathUtils.clamp(t, 0, 1);

/**
 * Tilt amount (0 upright → 1 flat) for scroll progress `p`, matching the brief
 * (as fractions of the rotation): starts at 20 %, ≈45° at 50 %, nearly flat
 * by 75 %, flat at 100 %. Smooth at both ends.
 */
export function tiltAt(p: number) {
  const r = clamp01(p / ROTATION_END);
  const s = clamp01((r - 0.2) / 0.8);
  return ease(s ** 0.707);
}

/**
 * Callout anchors in pivot-local space (sheet centred at the origin, upright
 * orientation). `z` is multiplied by the current thickness. After the tilt,
 * local −Y is the FRONT edge (towards the viewer) and local +Z is the top face.
 */
export const ANCHORS = [
  { id: "thickness", local: [PANEL.width / 2, -PANEL.height * 0.3, 0] as const },
  { id: "edge", local: [-PANEL.width * 0.16, -PANEL.height / 2, 0] as const },
  { id: "clarity", local: [-PANEL.width * 0.06, PANEL.height * 0.12, 0.5] as const },
];

export type FrameInfo = {
  progress: number;
  /** Canvas-relative pixel positions of ANCHORS. */
  anchors: { x: number; y: number; visible: boolean }[];
  width: number;
  height: number;
};

/** Framing per layout: viewport fill and screen offset (fractions of the canvas). */
const FRAMING = {
  desktop: {
    upright: { fillX: 0.62, fillY: 0.8, offsetX: 0.12, offsetY: 0.035 },
    flat: { fillX: 0.76, fillY: 0.78, offsetX: 0, offsetY: 0.02 },
  },
  mobile: {
    upright: { fillX: 0.76, fillY: 0.44, offsetX: 0, offsetY: 0.11 },
    // Centred between the label band above and the two label columns below.
    flat: { fillX: 0.86, fillY: 0.38, offsetX: 0, offsetY: -0.02 },
  },
};

/** Camera direction (from the sheet) by tilt: front-on → elevated three-quarter. */
const VIEW = {
  upright: { azimuth: 0.02, elevation: 0.05 },
  flat: { azimuth: 0.5, elevation: 0.64 },
};

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */

/**
 * Rectangular sheet with polished bevels. Unit depth (thickness applied via
 * scale.z). ExtrudeGeometry groups: 0 = broad faces, 1 = edges + bevels.
 */
function createSheetGeometry() {
  const w = PANEL.width / 2 - BEVEL.size;
  const h = PANEL.height / 2 - BEVEL.size;
  const shape = new THREE.Shape();
  shape.moveTo(-w, -h);
  shape.lineTo(w, -h);
  shape.lineTo(w, h);
  shape.lineTo(-w, h);
  shape.closePath();

  const depth = 1 - 2 * BEVEL.depthShare;
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: BEVEL.depthShare,
    bevelSize: BEVEL.size,
    bevelSegments: 4,
    curveSegments: 1,
  });
  geometry.translate(0, 0, -depth / 2);
  geometry.computeVertexNormals();
  return geometry;
}

/* ------------------------------------------------------------------ */
/* Glass rig                                                           */
/* ------------------------------------------------------------------ */

type SceneProps = {
  thickness: number;
  progress: RefObject<{ value: number }>;
  onFrame?: (info: FrameInfo) => void;
};

function GlassRig({ thickness, progress, onFrame }: SceneProps) {
  const yawGroup = useRef<THREE.Group>(null);
  const pivot = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);

  const tmp = useMemo(
    () => ({
      v: new THREE.Vector3(),
      dir: new THREE.Vector3(),
      right: new THREE.Vector3(),
      up: new THREE.Vector3(),
      target: new THREE.Vector3(),
      worldUp: new THREE.Vector3(0, 1, 0),
      corners: Array.from({ length: 8 }, () => new THREE.Vector3()),
    }),
    [],
  );
  const anchorsOut = useMemo(() => ANCHORS.map(() => ({ x: 0, y: 0, visible: false })), []);

  const { geometry, faceMaterial, edgeMaterial, materials } = useMemo(() => {
    const geometry = createSheetGeometry();

    // Broad faces: clear float glass — full transmission, barely tinted, polished.
    const faceMaterial = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      metalness: 0,
      roughness: 0.01,
      transmission: 1,
      ior: 1.52,
      thickness: 0.08,
      attenuationColor: new THREE.Color("#e6f4f0"),
      attenuationDistance: 5,
      specularIntensity: 1,
      // A thin polished coat lifts reflections just enough to read on pure white.
      clearcoat: 0.6,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.2,
    });

    // Edges & bevels: light travels the sheet's length here, so they read
    // cyan-green. DoubleSide lets the far edges show *through* the faces.
    const edgeMaterial = new THREE.MeshPhysicalMaterial({
      color: "#dcefe9",
      metalness: 0,
      roughness: 0.03,
      transmission: 1,
      ior: 1.52,
      thickness: 1.6,
      attenuationColor: new THREE.Color("#3f9a8a"),
      attenuationDistance: 0.85,
      specularIntensity: 1,
      envMapIntensity: 1.8,
      side: THREE.DoubleSide,
    });

    return { geometry, faceMaterial, edgeMaterial, materials: [faceMaterial, edgeMaterial] };
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      faceMaterial.dispose();
      edgeMaterial.dispose();
    },
    [geometry, faceMaterial, edgeMaterial],
  );

  // Initial thickness without animation (scale is NOT a prop — it animates).
  useEffect(() => {
    if (mesh.current) mesh.current.scale.z = thickness;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame((state, rawDelta) => {
    const m = mesh.current;
    const g = pivot.current;
    const y = yawGroup.current;
    if (!m || !g || !y) return;
    const dt = Math.min(rawDelta, 0.05);
    const p = progress.current?.value ?? 0;
    const camera = state.camera as THREE.PerspectiveCamera;
    const { width, height } = state.size;

    // Thickness morph (6 / 8 / 10 mm buttons).
    m.scale.z = THREE.MathUtils.damp(m.scale.z, thickness, 7, dt);
    faceMaterial.thickness = m.scale.z;

    // Upright (0) → tilted backward, lying flat (−π/2). Top edge moves away.
    const k = tiltAt(p);
    g.rotation.x = (-Math.PI / 2) * k;
    y.rotation.y = YAW;
    y.updateMatrixWorld(true);

    // Camera direction: front-on → elevated three-quarter.
    const az = THREE.MathUtils.lerp(VIEW.upright.azimuth, VIEW.flat.azimuth, k);
    const el = THREE.MathUtils.lerp(VIEW.upright.elevation, VIEW.flat.elevation, k);
    tmp.dir.set(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    tmp.right.crossVectors(tmp.worldUp, tmp.dir).normalize();
    tmp.up.crossVectors(tmp.dir, tmp.right);

    // Framing for this layout and tilt.
    const aspect = width / height;
    const layout = aspect < 0.85 ? FRAMING.mobile : FRAMING.desktop;
    const f = {
      fillX: THREE.MathUtils.lerp(layout.upright.fillX, layout.flat.fillX, k),
      fillY: THREE.MathUtils.lerp(layout.upright.fillY, layout.flat.fillY, k),
      offsetX: THREE.MathUtils.lerp(layout.upright.offsetX, layout.flat.offsetX, k),
      offsetY: THREE.MathUtils.lerp(layout.upright.offsetY, layout.flat.offsetY, k),
    };

    // Solve the camera distance so every corner fits inside the fill box.
    tmp.target.setFromMatrixPosition(g.matrixWorld);
    const tanV = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2);
    const tanH = tanV * aspect;
    const hx = PANEL.width / 2;
    const hy = PANEL.height / 2;
    const hz = m.scale.z / 2;
    let distance = 0;
    tmp.corners.forEach((c, i) => {
      c.set(i & 1 ? hx : -hx, i & 2 ? hy : -hy, i & 4 ? hz : -hz);
      g.localToWorld(c).sub(tmp.target);
      const cx = c.dot(tmp.right);
      const cy = c.dot(tmp.up);
      const cz = c.dot(tmp.dir);
      distance = Math.max(distance, cz + Math.abs(cx) / (tanH * f.fillX), cz + Math.abs(cy) / (tanV * f.fillY));
    });

    camera.position.copy(tmp.target).addScaledVector(tmp.dir, distance);
    camera.up.copy(tmp.worldUp);
    camera.lookAt(tmp.target);
    // Shift the image on screen (room for the headline / mobile list) without moving the camera.
    camera.setViewOffset(width, height, -f.offsetX * width, -f.offsetY * height, width, height);
    camera.updateMatrixWorld();

    // Project callout anchors to canvas pixels (they follow the real geometry).
    ANCHORS.forEach((anchor, i) => {
      const [ax, ay, az2] = anchor.local;
      tmp.v.set(ax, ay, az2 * m.scale.z);
      g.localToWorld(tmp.v);
      tmp.v.project(camera);
      const out = anchorsOut[i]!;
      out.x = (tmp.v.x * 0.5 + 0.5) * width;
      out.y = (-tmp.v.y * 0.5 + 0.5) * height;
      out.visible = tmp.v.z < 1;
    });
    onFrame?.({ progress: p, anchors: anchorsOut, width, height });
  });

  return (
    <group ref={yawGroup} rotation-y={YAW}>
      {/* Pivot at the sheet's centre keeps it fixed in the frame while it tilts. */}
      <group ref={pivot}>
        <mesh ref={mesh} geometry={geometry} material={materials} />
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Studio                                                              */
/* ------------------------------------------------------------------ */

/**
 * Soft white studio. Clear glass only shows what it reflects, so a few black
 * flags (the product-photography trick) give the faces and bevels their
 * defining lines; large softboxes give the bright highlights.
 */
function Studio() {
  return (
    <Environment resolution={512} frames={1}>
      <color attach="background" args={["#ebebe9"]} />
      {/* Overhead and front softboxes */}
      <Lightformer form="rect" intensity={2.4} position={[0, 7, 0]} rotation-x={Math.PI / 2} scale={[10, 10, 1]} />
      <Lightformer form="rect" intensity={1.6} position={[1, 3, 6]} target={[0, 0, 0]} scale={[7, 3, 1]} />
      {/* Bright strips — highlights on the bevels */}
      <Lightformer form="rect" intensity={4} position={[5, 1, 2.5]} target={[0, 0, 0]} scale={[0.5, 10, 1]} />
      <Lightformer form="rect" intensity={3} position={[-4.5, 2, -3.5]} target={[0, 0, 0]} scale={[0.6, 10, 1]} />
      {/* Black flags — reflected as fine dark lines and soft gradients */}
      <Lightformer form="rect" color="#000000" intensity={1} position={[-2.2, 0.5, 5.6]} target={[0, 0, 0]} scale={[0.9, 12, 1]} />
      {/* Two long bands where the flat sheet reflects (opposite the elevated camera) */}
      <Lightformer form="rect" color="#000000" intensity={1} position={[-2.4, 3.1, -4.5]} target={[0, 0, 0]} scale={[14, 0.55, 1]} />
      <Lightformer form="rect" color="#000000" intensity={1} position={[-2.1, 4.2, -3.8]} target={[0, 0, 0]} scale={[14, 0.25, 1]} />
      <Lightformer form="rect" color="#1c1c1c" intensity={1} position={[3.5, -1.5, -4.5]} target={[0, 0, 0]} scale={[4, 6, 1]} />
      <Lightformer form="rect" color="#2a2a2a" intensity={1} position={[0, -6, 0]} rotation-x={-Math.PI / 2} scale={[12, 12, 1]} />
    </Environment>
  );
}

/* ------------------------------------------------------------------ */
/* Public component                                                    */
/* ------------------------------------------------------------------ */

type Props = {
  /** Demonstration thickness in millimetres. */
  thicknessMm: number;
  /** Scroll progress 0…1 (mutable ref — read every frame, no re-renders). */
  progress: RefObject<{ value: number }>;
  /** Called every rendered frame with projected anchor positions. */
  onFrame?: (info: FrameInfo) => void;
  /** Render loop runs only while true (section in viewport). */
  active: boolean;
  /** Shown if WebGL is unavailable. */
  fallback?: ReactNode;
  /** Scene background — must match the section background exactly. */
  background?: string;
  className?: string;
};

export default function Glass3D({ thicknessMm, progress, onFrame, active, fallback, background = "#ffffff", className }: Props) {
  const [bg] = useState(background);

  return (
    <div className={className} aria-hidden>
      <Canvas
        frameloop={active ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ fov: 26, position: [0, 0, 9], near: 0.1, far: 80 }}
        // No tone mapping: white seen *through* the glass must stay exactly the
        // stage white (tone mapping would turn it grey against the clear colour).
        gl={{ antialias: true, powerPreference: "high-performance", toneMapping: THREE.NoToneMapping }}
        fallback={fallback}
        // Scrolling must never be captured by the canvas.
        style={{ touchAction: "pan-y", pointerEvents: "none" }}
      >
        {/* Same colour as the section: glass transmits it, no visible canvas. */}
        <color attach="background" args={[bg]} />
        <Studio />
        <GlassRig thickness={thicknessMm * MM_TO_UNITS} progress={progress} onFrame={onFrame} />
      </Canvas>
    </div>
  );
}
