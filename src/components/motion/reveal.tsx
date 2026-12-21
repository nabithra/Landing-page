"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { easeOut, revealViewport } from "@/components/motion/ease";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  lift?: boolean;
  as?: "div" | "li";
};

export function Reveal({
  children,
  className,
  delay = 0,
  lift = false,
  as = "div",
}: RevealProps) {
  const Component = as === "li" ? motion.li : motion.div;

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={revealViewport}
      transition={{ duration: 0.45, ease: easeOut, delay }}
    >
      {lift ? (
        <motion.div
          className="h-full"
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.985 }}
          transition={{ duration: 0.25, ease: easeOut }}
        >
          {children}
        </motion.div>
      ) : (
        children
      )}
    </Component>
  );
}

export function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: easeOut, delay }}
    >
      {children}
    </motion.div>
  );
}
