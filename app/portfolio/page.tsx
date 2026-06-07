import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { PortfolioCard } from "@/components/PortfolioCard";
import { SectionHeader } from "@/components/SectionHeader";
import { featuredProject, portfolioFilters, portfolioItems } from "@/data/portfolio";
import { whatsappLink } from "@/data/navigation";

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portofolio Saya"
        title="Kumpulan karya, eksperimen, desain, website, dan project digital."
        description="Showcase dibuat modern dan mudah dipindai, dengan kategori UI statis yang nanti bisa disambungkan ke database."
        actions={[
          { label: "Pesan Jasa", href: "/services" },
          { label: "Hubungi Saya", href: whatsappLink, variant: "secondary" }
        ]}
        visual={
          <div className="showcase-visual" aria-label="Visual grid portofolio">
            <span />
            <span />
            <span />
            <span />
          </div>
        }
      />

      <section className="section">
        <Container>
          <SectionHeader
            eyebrow="Filter kategori"
            title="Temukan karya berdasarkan tipe."
            description="Filter ini masih visual statis untuk tahap UI/UX."
          />
          <div className="filter-row" aria-label="Filter portfolio statis">
            {portfolioFilters.map((filter, index) => (
              <button className={index === 0 ? "is-active" : ""} key={filter} type="button">
                {filter}
              </button>
            ))}
          </div>
          <div className="portfolio-grid">
            {portfolioItems.map((item) => (
              <PortfolioCard key={item.title} {...item} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-soft" id="case-study">
        <Container>
          <article className="featured-project reveal">
            <div className="featured-visual" aria-label={`Preview ${featuredProject.title}`}>
              <span />
              <span />
              <span />
            </div>
            <div className="featured-copy">
              <Badge>{featuredProject.category}</Badge>
              <h2>{featuredProject.title}</h2>
              <p>{featuredProject.description}</p>
              <div className="case-grid">
                <div>
                  <h3>Masalah</h3>
                  <p>{featuredProject.problem}</p>
                </div>
                <div>
                  <h3>Solusi</h3>
                  <p>{featuredProject.solution}</p>
                </div>
                <div>
                  <h3>Hasil</h3>
                  <p>{featuredProject.result}</p>
                </div>
              </div>
              <Button href="/projects" variant="secondary">
                Lihat Progress Project
              </Button>
            </div>
          </article>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeader
            eyebrow="Format case study"
            title="Layout detail portofolio sudah disiapkan."
            description="Saat konten asli sudah siap, setiap project bisa memakai pola masalah, proses, solusi, hasil, dan bukti."
          />
          <div className="case-step-grid">
            {["Masalah", "Proses", "Solusi", "Hasil", "Bukti"].map((step, index) => (
              <article className="case-step reveal" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Punya ide project? Mari kita buat menjadi karya nyata."
        primaryLabel="Pesan Jasa"
        primaryHref="/services"
        secondaryLabel="Hubungi Saya"
        secondaryHref={whatsappLink}
      />
    </>
  );
}
