import Link from "next/link";
import { navLinks, socialLinks, whatsappLink } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link className="brand" href="/">
            <span>IS</span>
            <strong>Indra Septianaa</strong>
          </Link>
          <p>
            Personal digital portal untuk portofolio, project, jasa, dan ruang belajar digital.
          </p>
        </div>
        <div>
          <h2>Navigasi</h2>
          <nav>
            {navLinks.map((link) => (
              <Link href={link.href} key={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h2>Kontak</h2>
          <nav>
            <a href={whatsappLink}>WhatsApp</a>
            <a href="mailto:halo@indraseptanaa.my.id">halo@indraseptanaa.my.id</a>
            {socialLinks.map((link) => (
              <a href={link.href} key={link.label}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>indraseptanaa.my.id</span>
        <span>Copyright 2026 Indra Septianaa. All rights reserved.</span>
      </div>
    </footer>
  );
}
