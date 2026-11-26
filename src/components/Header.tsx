import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand">
          <span className="brand-badge">N</span>
          <span>{SITE_CONFIG.name}</span>
        </Link>
        <nav className="nav-links" aria-label="主导航">
          {SITE_CONFIG.navLinks.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
