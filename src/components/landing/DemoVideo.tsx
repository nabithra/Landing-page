"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/motion/reveal";

export function DemoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playWhenVisible = ([entry]: IntersectionObserverEntry[]) => {
      if (!entry) return;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.45) {
        video.preload = "auto";
        void video.play().catch(() => undefined);
        return;
      }
      video.pause();
    };

    const observer = new IntersectionObserver(playWhenVisible, {
      threshold: [0, 0.45, 0.7],
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="border-t border-border" aria-labelledby="video-title">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-12 md:grid-cols-[minmax(0,1fr)_240px] md:px-6 md:py-16">
        <Reveal>
          <h2 id="video-title" className="text-3xl font-bold">
            Watch in 30 seconds
          </h2>
          <p className="mt-3 max-w-md text-base leading-7 text-muted-foreground">
            A short walkthrough of the boutique agent on WhatsApp.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <video
            ref={videoRef}
            className="mx-auto aspect-[9/16] w-full max-w-[240px] rounded-[14px] bg-black"
            controls
            muted
            playsInline
            preload="none"
            poster="/kit/demo-poster.webp"
            width={1080}
            height={1920}
            aria-label="30-second Actionpackd boutique demo"
          >
            <source src="/actionpackd-demo-video.mp4" type="video/mp4" />
          </video>
        </Reveal>
      </div>
    </section>
  );
}
