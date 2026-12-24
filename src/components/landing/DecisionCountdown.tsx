"use client";

import { useEffect, useState } from "react";
import { OFFER_DEADLINE_ISO, OFFER_DEADLINE_LABEL } from "@/lib/offer";

const deadline = Date.parse(OFFER_DEADLINE_ISO);

type Remaining = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function remainingUntil(now: number): Remaining | null {
  const delta = deadline - now;
  if (delta <= 0) return null;
  const totalSeconds = Math.floor(delta / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function DecisionCountdown() {
  const [remaining, setRemaining] = useState<Remaining | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const tick = () => {
      setRemaining(remainingUntil(Date.now()));
      setReady(true);
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  if (ready && remaining === null) return null;

  return (
    <div className="decision-countdown">
      <p className="decision-kicker">Decide before {OFFER_DEADLINE_LABEL}</p>
      {remaining ? (
        <div className="countdown-grid" aria-live="polite">
          <span>
            <strong>{remaining.days}</strong>
            Days
          </span>
          <span>
            <strong>{pad(remaining.hours)}</strong>
            Hours
          </span>
          <span>
            <strong>{pad(remaining.minutes)}</strong>
            Minutes
          </span>
          <span>
            <strong>{pad(remaining.seconds)}</strong>
            Seconds
          </span>
        </div>
      ) : (
        <div className="countdown-grid" aria-hidden="true">
          <span>
            <strong>—</strong>
            Days
          </span>
          <span>
            <strong>—</strong>
            Hours
          </span>
          <span>
            <strong>—</strong>
            Minutes
          </span>
          <span>
            <strong>—</strong>
            Seconds
          </span>
        </div>
      )}
    </div>
  );
}
