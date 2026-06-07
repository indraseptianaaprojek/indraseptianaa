import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { IconGlyph } from "@/components/IconGlyph";
import { PageHero } from "@/components/PageHero";
import { PricingCard } from "@/components/PricingCard";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { Timeline } from "@/components/Timeline";
import { whatsappLink } from "@/data/navigation";
import { problems, servicePackages, services, trustPoints, workflow } from "@/data/services";

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Jasa Saya"
        title="Jasa digital untuk membantu ide Anda jadi nyata."
        description="Mulai dari UI/UX, landing page, website portofolio, branding visual, hingga konsultasi digital yang terarah."
        actions={[
          { label: "Konsultasi Sekarang", href: whatsappLink },
          { label: "Lihat Portofolio", href: "/portfolio", variant: "secondary" }
        ]}
        visual={
          <div className="service-visual" aria-label="Visual layanan digital">
            <span className="service-card-mini">UI/UX</span>
            <span className="service-card-mini">Landing</span>
            <span className="service-card-mini">Brand</span>
          </div>
        }
      />

      <section className="section">
        <Container>
          <SectionHeader
            eyebrow="Masalah yang sering muncul"
            title="Website dan tampilan digital sering berhenti di titik yang sama."
          />
          <div className="problem-grid">
            {problems.map((problem) => (
              <article className="problem-card reveal" key={problem}>
                <IconGlyph name="CircleDot" size={18} />
                <h3>{problem}</h3>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <SectionHeader
            eyebrow="Service cards"
            title="Layanan yang bisa membantu tampilan digital Anda lebih siap."
            description="Setiap card menjelaskan nama jasa, cocok untuk siapa, output yang didapat, dan CTA diskusi."
          />
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeader
            eyebrow="Paket jasa"
            title="Paket statis yang bisa diganti saat harga sudah final."
            description="Harga masih placeholder sesuai instruksi PRD."
          />
          <div className="pricing-grid">
            {servicePackages.map((item) => (
              <PricingCard
                buttonHref={whatsappLink}
                buttonLabel="Pesan Jasa"
                key={item.name}
                {...item}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <SectionHeader
            eyebrow="Alur kerja"
            title="Proses jelas dari diskusi sampai siap lanjut development."
          />
          <Timeline items={workflow} />
        </Container>
      </section>

      <section className="section">
        <Container className="split-layout">
          <SectionHeader
            eyebrow="Trust section"
            title="Mulai lebih mudah, bahkan dari ide yang masih mentah."
            description="Bagian ini memberi alasan rasional untuk calon klien sebelum menghubungi."
          >
            <Button href="/portfolio" variant="ghost">
              Lihat Bukti Karya
            </Button>
          </SectionHeader>
          <div className="trust-list reveal">
            {trustPoints.map((point) => (
              <div key={point}>
                <IconGlyph name="Check" size={18} />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Siap membuat tampilan digital yang lebih profesional?"
        primaryLabel="Hubungi via WhatsApp"
        primaryHref={whatsappLink}
        secondaryLabel="Lihat Portofolio"
        secondaryHref="/portfolio"
      />
    </>
  );
}
