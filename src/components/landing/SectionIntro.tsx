import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export function Section({
  id,
  children,
  className,
  surface = "canvas",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  surface?: "canvas" | "white";
}) {
  return (
    <section id={id} className={cn("scroll-mt-20", surface === "white" && "bg-card", className)}>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-5 py-16 md:px-6 md:py-20">
        {children}
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal className="flex max-w-2xl flex-col gap-3">
      <p className="font-mono text-xs font-medium text-caption">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-balance md:text-4xl">
        {title}
      </h2>
      <p className="text-base leading-7 text-pretty text-muted-foreground md:text-lg md:leading-8">
        {children}
      </p>
    </Reveal>
  );
}
