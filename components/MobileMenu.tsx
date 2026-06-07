"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { IconGlyph } from "@/components/IconGlyph";
import { navLinks, whatsappLink } from "@/data/navigation";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);

    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <div className="mobile-menu-shell">
      <button
        aria-expanded={open}
        aria-label={open ? "Tutup menu" : "Buka menu"}
        className="icon-button"
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <IconGlyph name={open ? "X" : "Menu"} />
      </button>
      <div className={`mobile-menu ${open ? "is-open" : ""}`}>
        <nav aria-label="Navigasi mobile">
          {navLinks.map((link) => (
            <Link
              className={pathname === link.href ? "is-active" : ""}
              href={link.href}
              key={link.href}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a className="button button-primary" href={whatsappLink} onClick={() => setOpen(false)}>
          <span>Hubungi Saya</span>
          <IconGlyph name="ArrowUpRight" size={18} />
        </a>
      </div>
    </div>
  );
}
