"use client";

import { useEffect, useRef, useState } from "react";

type WalkthroughVideoProps = {
  src?: string;
  poster?: string;
  label?: string;
  keepMuted?: boolean;
  showControls?: boolean;
};

export function WalkthroughVideo({
  src = "/assets/boutique-walkthrough.mp4",
  poster = "/assets/boutique-walkthrough-poster.webp",
  label = "30-second boutique agent demonstration",
  keepMuted = false,
  showControls = true,
}: WalkthroughVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowAutoplay, setAllowAutoplay] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      const video = videoRef.current;
      const shouldPlay = !motionQuery.matches;
      setAllowAutoplay(shouldPlay);
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      if (!shouldPlay) {
        video.pause();
        return;
      }
      void video.play().catch(() => {});
    };

    syncPlayback();
    motionQuery.addEventListener("change", syncPlayback);
    return () => motionQuery.removeEventListener("change", syncPlayback);
  }, []);

  return (
    <video
      ref={videoRef}
      autoPlay={allowAutoplay}
      loop
      muted
      playsInline
      controls={showControls}
      preload="auto"
      poster={poster}
      aria-label={label}
      onVolumeChange={
        keepMuted
          ? (event) => {
              event.currentTarget.muted = true;
            }
          : undefined
      }
    >
      <source src={src} type="video/mp4" />
      Your browser does not support this video. Book the call and we’ll walk you through it.
    </video>
  );
}
