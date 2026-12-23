"use client";

import { useEffect, useRef, useState } from "react";

export function WalkthroughVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowAutoplay, setAllowAutoplay] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      const video = videoRef.current;
      const shouldPlay = !motionQuery.matches;
      setAllowAutoplay(shouldPlay);
      if (!video) return;
      if (!shouldPlay) {
        video.pause();
        return;
      }
      video.muted = true;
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
      controls
      preload="auto"
      poster="/assets/boutique-walkthrough-poster.webp"
      aria-label="30-second boutique agent demonstration"
    >
      <source src="/assets/boutique-walkthrough.mp4" type="video/mp4" />
      Your browser does not support this video. Message us on WhatsApp and we’ll walk you
      through it.
    </video>
  );
}
