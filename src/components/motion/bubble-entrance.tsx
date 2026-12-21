"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { easeOut } from "@/components/motion/ease";

export function BubbleEntrance({
  index,
  children,
}: {
  index: number;
  children: ReactNode;
}) {
  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: easeOut, delay: index * 0.045 }}
    >
      {children}
    </motion.div>
  );
}
