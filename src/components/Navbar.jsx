"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle.jsx";

const navItems = [
  { label: "about", href: "#about" },
  { label: "articles", href: "#articles" },
  { label: "experience", href: "#experience" },
  { label: "projects", href: "#projects" },
  { label: "skills", href: "#skills" },
];

const handleAnchorClick = (event, href) => {
  const target = document.querySelector(href);

  if (!target) {
    return;
  }

  event.preventDefault();
  target.scrollIntoView({ behavior: "smooth", block: "start" });
  window.history.replaceState(null, "", href);
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="site-header">
      <a className="skip" href="#main-content">
        skip to content
      </a>
      <nav className="navbar container" aria-label="Primary navigation">
        <Link
          className="brand"
          href={isHome ? "#top" : "/"}
          aria-label="Roydon Tay home"
          onClick={(event) => {
            if (isHome) handleAnchorClick(event, "#top");
          }}
        >
          <span className="brand-mark" aria-hidden="true">
            rt
          </span>
          <span className="brand-name">roydon tay</span>
        </Link>
        <div className="nav-actions">
          <ul
            id="primary-nav-links"
            className={`nav-links ${menuOpen ? "is-open" : ""}`.trim()}
            onClick={() => setMenuOpen(false)}
          >
            {navItems.map((item) => {
              const resolvedHref = isHome ? item.href : `/${item.href}`;
              return (
                <li key={item.href}>
                  <Link
                    href={resolvedHref}
                    onClick={(event) => {
                      if (isHome) handleAnchorClick(event, item.href);
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <ThemeToggle />
          <button
            type="button"
            className="pill nav-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav-links"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "close" : "menu"}
          </button>
        </div>
      </nav>
    </header>
  );
}
