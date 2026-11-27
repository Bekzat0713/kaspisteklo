"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import type { Config } from "@/lib/configurator";
import { useTweened } from "@/hooks/useConfigurator";

const VIEW = { w: 480, h: 360 };
/** Drawable box for the product (leaves room for dimension lines). */
const BOX = { x: 56, y: 28, w: 330, h: 236 };

const NAVY = "#1C2270";
const SUN = "#F3D35A";
const EDGE = "#3F9A8A";

const formatMm = (n: number) => `${new Intl.NumberFormat("ru-RU").format(n)} мм`;

/** Technical drawing of the configured product, to scale, with dimension lines. */
export function ConfiguratorPreview({ config }: { config: Config }) {
  const uid = useId().replace(/:/g, "");
  // Phones show the drawing smaller, so the size plates use bigger type there.
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const font = compact ? 16 : 11;
  const size = useTweened({ width: config.width, height: config.height });

  const scale = Math.min(BOX.w / size.width, BOX.h / size.height);
  const pw = size.width * scale;
  const ph = size.height * scale;
  const x0 = BOX.x + (BOX.w - pw) / 2;
  const y0 = BOX.y + (BOX.h - ph) / 2;
  const edge = config.thickness === 10 ? 3 : 2.2;
  const id = (name: string) => `${name}-${uid}`;

  const fill =
    config.productId === "mirrors"
      ? `url(#${id("mirror")})`
      : config.glass === "reeded"
        ? `url(#${id("reeded")})`
        : config.glass === "matte"
          ? "#EDF1F0"
          : config.glass === "tinted"
            ? `url(#${id("tinted")})`
            : `url(#${id("clear")})`;
  const rx = config.productId === "mirrors" ? Math.min(pw, ph) * 0.08 : config.productId === "custom" ? 6 : 0;
  const streaks = config.glass === "clear" || config.glass === "tinted" || config.productId === "mirrors";

  return (
    <svg
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      className="mx-auto block h-[26svh] max-h-60 w-auto max-w-full lg:h-auto lg:max-h-none lg:w-full"
      role="img"
      aria-label="Схема изделия с размерами"
    >
      <defs>
        <linearGradient id={id("clear")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#CFE6E0" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#F1F7F5" stopOpacity="0.2" />
          <stop offset="1" stopColor="#C4DDD7" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id={id("tinted")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7E8784" stopOpacity="0.55" />
          <stop offset="1" stopColor="#5E6765" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={id("mirror")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F6F8F8" />
          <stop offset="0.55" stopColor="#E0E6E6" />
          <stop offset="1" stopColor="#CBD3D3" />
        </linearGradient>
        <pattern id={id("reeded")} width="7" height="10" patternUnits="userSpaceOnUse">
          <rect width="7" height="10" fill="#E8F0EE" />
          <rect width="2" height="10" fill="#FFFFFF" opacity="0.95" />
          <rect x="5" width="1.2" height="10" fill="#BFD3CE" />
        </pattern>
        <clipPath id={id("clip")}>
          <rect x={x0} y={y0} width={pw} height={ph} rx={rx} />
        </clipPath>
      </defs>

      {/* Glass */}
      <rect x={x0} y={y0} width={pw} height={ph} rx={rx} fill={fill} stroke={EDGE} strokeWidth={edge} />
      {streaks && (
        <g clipPath={`url(#${id("clip")})`} opacity="0.85">
          <polygon points={`${x0 + pw * 0.18},${y0 + ph} ${x0 + pw * 0.32},${y0 + ph} ${x0 + pw * 0.86},${y0} ${x0 + pw * 0.72},${y0}`} fill="#FFFFFF" opacity="0.45" />
          <polygon points={`${x0 + pw * 0.4},${y0 + ph} ${x0 + pw * 0.44},${y0 + ph} ${x0 + pw * 0.98},${y0} ${x0 + pw * 0.94},${y0}`} fill="#FFFFFF" opacity="0.55" />
        </g>
      )}

      <ProductDetails productId={config.productId} x0={x0} y0={y0} pw={pw} ph={ph} widthMm={size.width} />

      {/* Width dimension */}
      <g stroke={NAVY} strokeWidth="1">
        <line x1={x0} y1={y0 + ph + 8} x2={x0} y2={y0 + ph + 30} strokeDasharray="2 3" opacity="0.5" />
        <line x1={x0 + pw} y1={y0 + ph + 8} x2={x0 + pw} y2={y0 + ph + 30} strokeDasharray="2 3" opacity="0.5" />
        <line x1={x0} y1={y0 + ph + 24} x2={x0 + pw} y2={y0 + ph + 24} />
        <line x1={x0} y1={y0 + ph + 19} x2={x0} y2={y0 + ph + 29} />
        <line x1={x0 + pw} y1={y0 + ph + 19} x2={x0 + pw} y2={y0 + ph + 29} />
      </g>
      <DimPlate x={x0 + pw / 2} y={y0 + ph + 24} text={formatMm(config.width)} font={font} />

      {/* Height dimension */}
      <g stroke={NAVY} strokeWidth="1">
        <line x1={x0 + pw + 8} y1={y0} x2={x0 + pw + 30} y2={y0} strokeDasharray="2 3" opacity="0.5" />
        <line x1={x0 + pw + 8} y1={y0 + ph} x2={x0 + pw + 30} y2={y0 + ph} strokeDasharray="2 3" opacity="0.5" />
        <line x1={x0 + pw + 24} y1={y0} x2={x0 + pw + 24} y2={y0 + ph} />
        <line x1={x0 + pw + 19} y1={y0} x2={x0 + pw + 29} y2={y0} />
        <line x1={x0 + pw + 19} y1={y0 + ph} x2={x0 + pw + 29} y2={y0 + ph} />
      </g>
      <DimPlate x={x0 + pw + 24} y={y0 + ph / 2} text={formatMm(config.height)} font={font} />
    </svg>
  );
}

function DimPlate({ x, y, text, font }: { x: number; y: number; text: string; font: number }) {
  const w = text.length * font * 0.6 + font * 1.2;
  const h = font * 1.65;
  // Keep the plate inside the drawing.
  const cx = Math.min(VIEW.w - w / 2 - 2, Math.max(w / 2 + 2, x));
  return (
    <g>
      <rect x={cx - w / 2} y={y - h / 2} width={w} height={h} fill={SUN} />
      <text x={cx} y={y + font * 0.36} textAnchor="middle" fontSize={font} fontWeight="600" fill={NAVY} letterSpacing="0.04em">
        {text}
      </text>
    </g>
  );
}

type DetailProps = { productId: string; x0: number; y0: number; pw: number; ph: number; widthMm: number };

/** Product-specific hardware and divisions, drawn on top of the glass. */
function ProductDetails({ productId, x0, y0, pw, ph, widthMm }: DetailProps): ReactNode {
  const segments = (every: number) => Math.max(1, Math.round(widthMm / every));
  switch (productId) {
    case "showers": {
      const split = x0 + pw * 0.55;
      return (
        <g>
          <line x1={split} y1={y0} x2={split} y2={y0 + ph} stroke={EDGE} strokeWidth="1.5" />
          <rect x={split + 8} y={y0 + ph * 0.4} width="3" height={ph * 0.22} rx="1.5" fill={NAVY} />
          <line x1={x0 - 6} y1={y0 + ph + 3} x2={x0 + pw + 6} y2={y0 + ph + 3} stroke={NAVY} strokeWidth="2" />
        </g>
      );
    }
    case "partitions":
    case "storefront": {
      const n = segments(1000);
      const frame = productId === "storefront" ? 4 : 2.5;
      return (
        <g stroke={NAVY}>
          <rect x={x0} y={y0} width={pw} height={ph} fill="none" strokeWidth={frame} />
          {Array.from({ length: n - 1 }, (_, i) => (
            <line key={i} x1={x0 + (pw * (i + 1)) / n} y1={y0} x2={x0 + (pw * (i + 1)) / n} y2={y0 + ph} strokeWidth={frame * 0.7} />
          ))}
          {productId === "storefront" && <line x1={x0} y1={y0 + ph * 0.28} x2={x0 + pw} y2={y0 + ph * 0.28} strokeWidth={frame * 0.7} />}
        </g>
      );
    }
    case "doors":
      return (
        <g fill={NAVY}>
          <rect x={x0 + pw * 0.84} y={y0 + ph * 0.36} width="3.5" height={ph * 0.28} rx="1.75" />
          <rect x={x0 - 1} y={y0 + ph * 0.08} width="9" height="5" />
          <rect x={x0 - 1} y={y0 + ph * 0.88} width="9" height="5" />
        </g>
      );
    case "railings": {
      const n = segments(1200);
      return (
        <g>
          {Array.from({ length: n - 1 }, (_, i) => (
            <line key={i} x1={x0 + (pw * (i + 1)) / n} y1={y0} x2={x0 + (pw * (i + 1)) / n} y2={y0 + ph} stroke="#FFFFFF" strokeWidth="3" />
          ))}
          <line x1={x0 - 4} y1={y0 - 3} x2={x0 + pw + 4} y2={y0 - 3} stroke={NAVY} strokeWidth="4" strokeLinecap="round" />
          <line x1={x0 - 10} y1={y0 + ph + 3} x2={x0 + pw + 10} y2={y0 + ph + 3} stroke={NAVY} strokeWidth="2" />
        </g>
      );
    }
    case "triplex":
      // Laminated: two sheets bonded by a film — shown as an inner layer line.
      return <rect x={x0 + 4} y={y0 + 4} width={Math.max(0, pw - 8)} height={Math.max(0, ph - 8)} fill="none" stroke={EDGE} strokeWidth="1" strokeDasharray="5 3" opacity="0.8" />;
    default:
      return null;
  }
}
