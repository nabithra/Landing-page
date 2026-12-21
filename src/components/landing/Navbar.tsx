"use client";

import { MenuIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BookButton } from "@/components/landing/BookButton";
import { Wordmark } from "@/components/landing/Wordmark";
import { Button } from "@/components/ui/button";

const links = [
  { href: "#agents", label: "Agents" },
  { href: "#channels", label: "Channels" },
  { href: "#faq", label: "FAQ" },
];

const navLinkClass =
  "cursor-pointer rounded-sm text-sm text-muted-foreground outline-none transition-colors duration-200 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40";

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
    <header className="sticky top-0 z-40 border-b border-border/80 bg-card/85 backdrop-blur-md">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2 focus:ring-2 focus:ring-brand/40"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2 px-5 md:px-6">
        <Link href="/" aria-label="Actionpackd" className="mr-auto rounded-sm">
          <Wordmark />
        </Link>
        <nav aria-label="Page" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </a>
          ))}
        </nav>
        <BookButton className="hidden md:inline-flex" />
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <XIcon /> : <MenuIcon />}
        </Button>
      </div>
      {open ? (
        <nav id="mobile-nav" aria-label="Page" className="flex flex-col gap-1 px-5 py-3 md:hidden">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-md px-2 py-2 text-sm outline-none transition-colors duration-200 hover:bg-muted focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <BookButton className="w-full" />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
