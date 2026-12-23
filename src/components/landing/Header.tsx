import { Logo } from "@/components/landing/Logo";
import { WhatsAppButton } from "@/components/landing/WhatsAppButton";

const navItems = [
  { href: "#see-it-work", label: "See it work" },
  { href: "#collection", label: "Collection" },
  { href: "#team", label: "Team" },
  { href: "#faq", label: "FAQ" },
] as const;

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#content" aria-label="Actionpackd home">
          <Logo />
        </a>
        <div className="header-right">
          <nav className="header-nav" aria-label="Page sections">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <WhatsAppButton compact />
        </div>
      </div>
    </header>
  );
}
