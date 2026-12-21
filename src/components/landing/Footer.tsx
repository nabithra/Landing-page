import Link from "next/link";
import { BookButton } from "@/components/landing/BookButton";
import { Wordmark } from "@/components/landing/Wordmark";
import { Separator } from "@/components/ui/separator";

const pageLinks = [
  { href: "#agents", label: "Agents" },
  { href: "#channels", label: "Channels" },
  { href: "#faq", label: "FAQ" },
  { href: "#book", label: "Book an audit" },
];

const legalLinks = [
  { href: "#privacy", label: "Privacy" },
  { href: "#terms", label: "Terms" },
  { href: "#refund", label: "Refund policy" },
];

export function Footer() {
  return (
    <>
      <section className="scroll-mt-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-16 md:px-6 md:py-20">
          <div className="flex max-w-xl flex-col gap-3">
            <h2 className="text-2xl font-semibold tracking-tight text-balance">
              P.S. People are messaging you today.
            </h2>
            <p className="text-base leading-7 text-pretty text-muted-foreground">
              Some of them will buy from whoever answers first. A slow inbox does not look busy. It looks closed.
            </p>
            <p className="text-base leading-7 text-pretty text-muted-foreground">
              Book the audit. Fifteen minutes, one workflow, a demo on your channel.
            </p>
          </div>
          <BookButton className="self-start" />
        </div>
      </section>
      <footer>
        <Separator />
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 md:px-6">
          <Link href="/" aria-label="Actionpackd" className="w-fit rounded-sm">
            <Wordmark />
          </Link>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <nav aria-label="Page" className="flex flex-col gap-2">
              {pageLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-fit cursor-pointer rounded-sm text-sm text-muted-foreground outline-none transition-colors duration-200 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <nav aria-label="Legal" className="flex flex-col gap-2">
              {legalLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-fit cursor-pointer rounded-sm text-sm text-muted-foreground outline-none transition-colors duration-200 hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand/40"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <p className="text-sm text-muted-foreground">
            Actionpackd builds agents for sales, support, customer care, and reminders.
          </p>
        </div>
      </footer>
    </>
  );
}
