"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { MobileMenu } from "@/components/MobileMenu";
import { navLinks, whatsappLink } from "@/data/navigation";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <Link aria-label="Indra Septianaa home" className="brand" href="/">
          <span>IS</span>
          <strong>Indra Septianaa</strong>
        </Link>
        <nav aria-label="Navigasi utama" className="desktop-nav">
          {navLinks.map((link) => (
            <Link className={pathname === link.href ? "is-active" : ""} href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="desktop-cta">
          <Button href={whatsappLink} variant="secondary">
            Hubungi Saya
          </Button>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
