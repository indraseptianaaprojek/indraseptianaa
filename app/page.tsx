import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PortalCard } from "@/components/PortalCard";
import { SectionHeader } from "@/components/SectionHeader";
import { highlights, portalItems } from "@/data/portal";

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-grid-bg" aria-hidden="true">
          <span className="hero-line line-a" />
          <span className="hero-line line-b" />
          <span className="hero-panel panel-a" />
          <span className="hero-panel panel-b" />
          <span className="hero-panel panel-c" />
        </div>
        <Container className="home-hero-inner">
          <div className="home-hero-copy reveal">
            <Badge>Personal Digital Portal</Badge>
            <h1>Indra Septianaa</h1>
            <p>
              Membangun karya digital, portofolio, project, jasa, dan ruang belajar dalam satu
              ekosistem personal.
            </p>
            <div className="button-row">
              <Button href="#portal">Masuk ke Portal</Button>
              <Button href="/portfolio" variant="secondary">
                Lihat Portofolio
              </Button>
            </div>
          </div>
          <div className="hero-status-strip reveal delay-1" aria-label="Highlight website">
            <span>UI/UX</span>
            <span>Portfolio</span>
            <span>Project</span>
            <span>Services</span>
            <span>Learning</span>
          </div>
        </Container>
      </section>

      <section className="section" id="portal">
        <Container>
          <SectionHeader
            eyebrow="Portal utama"
            title="Pilih halaman yang paling Anda butuhkan."
            description="Landing page dibuat sebagai pintu masuk singkat menuju profil, karya, project aktif, jasa, dan membership belajar."
          />
          <div className="portal-grid">
            {portalItems.map((item, index) => (
              <PortalCard featured={index === 0} key={item.href} {...item} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <SectionHeader
            eyebrow="Personal highlight"
            title="Kreatif, terstruktur, dan siap berkembang."
            description="Tiga nilai utama yang menjaga website ini tetap profesional, ringan, dan mudah dilanjutkan ke tahap berikutnya."
            align="center"
          />
          <div className="highlight-grid">
            {highlights.map((item) => (
              <article className="highlight-card reveal" key={item.title}>
                <span />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
