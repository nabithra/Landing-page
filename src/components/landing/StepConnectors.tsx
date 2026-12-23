"use client";

import { useEffect, useRef } from "react";

const INTRO_DELAY_MS = 350;
const LINE_DURATION_MS = 800;
const INTRO_DURATION_MS = INTRO_DELAY_MS + LINE_DURATION_MS * 2;

function clamp(value: number) {
  return Math.min(1, Math.max(0, value));
}

function easeOut(progress: number) {
  return 1 - (1 - progress) ** 3;
}

function lineProgress(progress: number, index: number) {
  return clamp(progress * 2 - index);
}

function scrollProgress(grid: HTMLElement) {
  const top = grid.getBoundingClientRect().top;
  const view = window.innerHeight;
  const drawnAt = view * 0.42;
  const emptyAt = view * 0.88;

  if (top <= drawnAt) return 1;
  if (top >= emptyAt) return 0;
  return (emptyAt - top) / (emptyAt - drawnAt);
}

export function StepConnectors() {
  const firstRef = useRef<HTMLSpanElement>(null);
  const secondRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const first = firstRef.current;
    const second = secondRef.current;
    const grid = first?.parentElement;
    if (!first || !second || !grid) return;

    const paint = (progress: number) => {
      first.style.transform = `scaleX(${lineProgress(progress, 0)})`;
      second.style.transform = `scaleX(${lineProgress(progress, 1)})`;
    };

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) {
      paint(1);
      return;
    }

    paint(0);

    let introStarted = false;
    let introDone = false;
    let frame = 0;
    let introStart = 0;

    const followScroll = () => {
      paint(scrollProgress(grid));
    };

    const playIntro = (now: number) => {
      const elapsed = now - introStart;
      if (elapsed < INTRO_DELAY_MS) {
        paint(0);
      } else if (elapsed < INTRO_DELAY_MS + LINE_DURATION_MS) {
        const line = easeOut((elapsed - INTRO_DELAY_MS) / LINE_DURATION_MS);
        paint(line * 0.5);
      } else if (elapsed < INTRO_DURATION_MS) {
        const line = easeOut((elapsed - INTRO_DELAY_MS - LINE_DURATION_MS) / LINE_DURATION_MS);
        paint(0.5 + line * 0.5);
      } else {
        paint(1);
        introDone = true;
        followScroll();
        return;
      }
      frame = window.requestAnimationFrame(playIntro);
    };

    const startIntro = () => {
      if (introStarted) return;
      introStarted = true;
      introStart = performance.now();
      frame = window.requestAnimationFrame(playIntro);
    };

    const onScroll = () => {
      if (!introDone) return;
      followScroll();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) startIntro();
      },
      { threshold: 0.35 },
    );

    observer.observe(grid);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <>
      <span ref={firstRef} className="step-connector step-connector-first" aria-hidden="true" />
      <span ref={secondRef} className="step-connector step-connector-second" aria-hidden="true" />
    </>
  );
}
