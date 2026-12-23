import { Logo } from "@/components/landing/Logo";

export function Footer() {
  return (
    <footer className="container site-footer">
      <a className="brand" href="#content" aria-label="Actionpackd">
        <Logo />
      </a>
      <span>Thoughtfully built in Chennai.</span>
      <span>© 2026 Actionpackd</span>
    </footer>
  );
}
