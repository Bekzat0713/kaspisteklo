"use client";

import { useEffect, useRef, useState } from "react";
import { heroVideo } from "@/config/media";
import { cn } from "@/lib/cn";

/** One video element, with a poster underneath until playback succeeds. */
export function HeroVideo({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setMotionAllowed(!preference.matches);
      if (preference.matches) setPlaying(false);
    };
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container || !motionAllowed) return;
    let visible = true;
    let disposed = false;
    const sync = () => {
      if (!visible || document.hidden) {
        video.pause();
        return;
      }
      video.muted = true;
      void video.play().catch(() => {
        if (!disposed && visible && !document.hidden && video.paused) setPlaying(false);
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    }, { rootMargin: "200px 0px" });
    observer.observe(container);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [motionAllowed]);

  return (
    <div ref={containerRef} className={cn("relative flex items-center justify-center", className)} aria-hidden="true">
      <div className="relative aspect-[32/15] w-full overflow-hidden">
        {/* Native img shares the video's poster URL for browser cache reuse. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroVideo.poster} alt="" width={1920} height={1080} fetchPriority="high" className="hero-video absolute inset-0" />
        {motionAllowed && (
          <video
            ref={videoRef}
            src={heroVideo.sources[0].src}
            autoPlay muted loop playsInline
            controls={false}
            disablePictureInPicture disableRemotePlayback
            preload="auto"
            poster={heroVideo.poster}
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
            onError={() => setPlaying(false)}
            className={cn("hero-video absolute inset-0", !playing && "opacity-0")}
          />
        )}
      </div>
    </div>
  );
}
