"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { easeOut } from "@/components/motion/ease";

export function Pressable({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.22, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}
