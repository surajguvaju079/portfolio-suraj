"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = [
    ["Work", "/#projects"],
    ["About", "/#about"],
    ["Experience", "/#experience"],
    ["CV", "/cv"],
  ];
  return (
    <header className="site-header">
      <div className="nav-inner wrap">
        <Link
          href="/"
          className="identity"
          aria-label="Suraj Guvaju home"
          onClick={() => setOpen(false)}
        >
          <span className="monogram">
            sg<span>.</span>
          </span>
          <span className="identity-name">
            Suraj Guvaju<span>Software Engineer</span>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([name, href]) => (
            <Link
              key={name}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
            >
              {name}
            </Link>
          ))}
        </nav>
        <Link href="/#contact" className="nav-contact">
          Let’s talk
        </Link>
        <button
          className="menu-toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav wrap"
          aria-label="Mobile navigation"
        >
          {[...links, ["Contact", "/#contact"]].map(([name, href]) => (
            <Link key={name} href={href} onClick={() => setOpen(false)}>
              {name}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
