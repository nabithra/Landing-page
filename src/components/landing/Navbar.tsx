"use client";

import { MenuIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";

const links = [
  { href: "#chat", label: "See it work" },
  { href: "#collection", label: "Collection" },
  { href: "#team", label: "Team" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:ring-2 focus:ring-brand/40"
      >
        Skip to content
      </a>
      <div className="mx-auto flex min-h-14 w-full max-w-6xl items-center gap-3 px-5 py-3 md:px-6">
        <a href="#top" className="mr-auto flex items-center gap-2 rounded-sm">
          <span className="grid size-7 place-items-center rounded-lg bg-brand text-sm font-bold text-brand-foreground">
            A
          </span>
          <span className="text-sm font-bold">Actionpackd · Boutiques</span>
        </a>
        <nav aria-label="Page" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm text-sm text-muted-foreground outline-none transition-colors duration-200 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <WhatsAppButton className="hidden md:inline-flex" />
        <button
          type="button"
          className="grid size-10 place-items-center rounded-md md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Page" className="flex flex-col gap-1 px-5 py-3 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2 text-sm outline-none transition-colors duration-200 hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <WhatsAppButton className="w-full" />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
