"use client";

import { MenuIcon, MoonIcon, SunIcon, XIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { BookButton } from "@/components/landing/BookButton";
import { Wordmark } from "@/components/landing/Wordmark";
import { Separator } from "@/components/ui/separator";

const links = [
  { href: "#agents", label: "Agents" },
  { href: "#channels", label: "Channels" },
  { href: "#faq", label: "FAQ" },
];

function ThemeToggle() {
  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* private mode */
    }
  }

  return (
    <Button variant="ghost" size="icon" aria-label="Toggle color scheme" onClick={toggle}>
      <SunIcon className="hidden dark:inline" />
      <MoonIcon className="dark:hidden" />
    </Button>
  );
}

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
    <header className="sticky top-0 z-40 bg-background/95">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:ring-3 focus:ring-ring"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2 px-5 md:px-6">
        <Link href="/" aria-label="Actionpackd" className="mr-auto rounded-sm">
          <Wordmark />
        </Link>
        <nav aria-label="Page" className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-sm text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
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
        <nav
          id="mobile-nav"
          aria-label="Page"
          className="flex flex-col gap-1 px-5 py-3 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-2 text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2">
            <BookButton className="w-full" />
          </div>
        </nav>
      ) : null}
      <Separator />
    </header>
  );
}
