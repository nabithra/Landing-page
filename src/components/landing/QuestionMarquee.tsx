"use client";

import { useEffect, useRef } from "react";
import { questionMarquee } from "@/lib/content";

const panels = ["left", "center", "right"] as const;
const segment = Array.from({ length: 6 }, () => [...questionMarquee]).flat();
const PIXELS_PER_SECOND = 72;
const PAUSE_DAMPING = 0.18;

function MarqueeBand({ reverse }: { reverse: boolean }) {
  return (
    <div className={reverse ? "bm-band bm-band-reverse" : "bm-band"}>
      <div className="bm-track" data-reverse={reverse ? "1" : "0"}>
        {[0, 1].map((copy) => (
          <div className="bm-group" key={copy}>
            {segment.map((item, index) => (
              <span className="bm-item" key={`${copy}-${item}-${index}`}>
                {item}
                <span className="bm-sep" aria-hidden="true">
                  /
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function QuestionMarquee() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let loop = 0;
    let shift = 0;
    let speedMul = 1;
    let hovering = false;
    let frame = 0;
    let last = performance.now();

    const layout = () => {
      const wing = root.querySelector<HTMLElement>(".bm-left")?.offsetWidth ?? 0;
      const center = root.querySelector<HTMLElement>(".bm-center")?.offsetWidth ?? 0;
      root.querySelectorAll<HTMLElement>("[data-panel]").forEach((panel) => {
        const side = panel.dataset.panel;
        const x = side === "center" ? wing : side === "right" ? wing + center : 0;
        panel.querySelectorAll<HTMLElement>(".bm-track").forEach((track) => {
          track.style.left = `${-x}px`;
        });
      });
      loop = root.querySelector<HTMLElement>(".bm-group")?.offsetWidth ?? 0;
    };

    const paint = () => {
      if (loop <= 0) return;
      root.querySelectorAll<HTMLElement>(".bm-track").forEach((track) => {
        const reverse = track.dataset.reverse === "1";
        const x = reverse ? shift - loop : -shift;
        track.style.transform = `translate3d(${x}px,0,0)`;
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!motionQuery.matches && loop > 0) {
        const target = hovering ? 0 : 1;
        const blend = 1 - Math.exp(-dt / PAUSE_DAMPING);
        speedMul += (target - speedMul) * blend;
        shift = (shift + PIXELS_PER_SECOND * speedMul * dt) % loop;
        paint();
      }
      frame = window.requestAnimationFrame(tick);
    };

    const onEnter = () => {
      hovering = true;
    };
    const onLeave = () => {
      hovering = false;
    };

    layout();
    paint();
    void document.fonts.ready.then(() => {
      layout();
      paint();
    });

    const observer = new ResizeObserver(() => {
      layout();
      paint();
    });
    observer.observe(root);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    frame = window.requestAnimationFrame(tick);

    return () => {
      observer.disconnect();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="bm-strip" ref={rootRef} aria-hidden="true">
      <div className="bm-scene">
        <div className="bm-triptych">
          {panels.map((panel) => (
            <div className={`bm-panel bm-${panel}`} data-panel={panel} key={panel}>
              <MarqueeBand reverse={false} />
              <MarqueeBand reverse />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
