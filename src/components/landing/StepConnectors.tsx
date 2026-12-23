"use client";

import { motion } from "motion/react";
import { easeOut, revealViewport } from "@/components/motion/ease";

const connectors = [
  { className: "step-connector step-connector-first", delay: 0.35 },
  { className: "step-connector step-connector-second", delay: 1.15 },
] as const;

export function StepConnectors() {
  return (
    <>
      {connectors.map((connector) => (
        <motion.span
          key={connector.className}
          className={connector.className}
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={revealViewport}
          transition={{ duration: 0.8, ease: easeOut, delay: connector.delay }}
        />
      ))}
    </>
  );
}
