import { Badge } from "@/components/Badge";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { IconGlyph } from "@/components/IconGlyph";
import { PageHero } from "@/components/PageHero";
import { PricingCard } from "@/components/PricingCard";
import { SectionHeader } from "@/components/SectionHeader";
import { TestimonialCard } from "@/components/TestimonialCard";
import { whatsappLink } from "@/data/navigation";
import {
  audiences,
  benefits,
  materials,
  membershipPackages,
  proofStats
} from "@/data/membership";
import { testimonials } from "@/data/testimonials";

export default function MembershipPage() {
  return (
    <>
      <PageHero
        eyebrow="Membership Belajar"
        title="Belajar membangun skill digital dengan arah yang lebih jelas."
        description="Ruang belajar untuk memahami UI/UX, website, AI tools, branding, workflow project, dan cara menjual jasa digital."
        actions={[
          { label: "Gabung Membership", href: whatsappLink },
          { label: "Lihat Materi", href: "#materials", variant: "secondary" }
        ]}
        visual={
          <div className="learning-visual" aria-label="Visual membership belajar">
            <span className="learning-card">UI/UX</span>
            <span className="learning-card">AI Tools</span>
            <span className="learning-card">Project</span>
            <span className="learning-card">Jasa</span>
          </div>
        }
      />

      <section className="section">
        <Container>
          <SectionHeader
            eyebrow="Untuk siapa?"
            title="Membership ini dibuat untuk yang ingin mulai dengan arah lebih rapi."
          />
          <div className="audience-grid">
            {audiences.map((item) => (
              <article className="audience-card reveal" key={item}>
                <IconGlyph name="User" size={18} />
                <p>{item}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-soft">
        <Container className="split-layout">
          <SectionHeader
            eyebrow="Benefit"
            title="Belajar dari materi, contoh, template, dan studi kasus."
            description="Benefit dibuat sebagai checklist agar pengunjung cepat memahami value membership."
          />
          <div className="benefit-list reveal">
            {benefits.map((benefit) => (
              <div key={benefit}>
                <IconGlyph name="Check" size={18} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section" id="materials">
        <Container>
          <SectionHeader
            eyebrow="Materi"
            title="Kategori pembelajaran yang akan dipelajari."
            description="Semua materi masih dummy dan bisa diganti saat kurikulum final."
          />
          <div className="material-grid">
            {materials.map((material) => (
              <article className="material-card reveal" key={material}>
                <Badge tone="light">Materi</Badge>
                <h3>{material}</h3>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <SectionHeader
            eyebrow="Paket membership"
            title="Pilih paket belajar sesuai kebutuhan."
            description="Harga masih placeholder dan seluruh CTA diarahkan ke kontak."
          />
          <div className="pricing-grid">
            {membershipPackages.map((item) => (
              <PricingCard
                buttonHref={whatsappLink}
                buttonLabel="Gabung Sekarang"
                key={item.name}
                {...item}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeader
            eyebrow="Social proof placeholder"
            title="Bukti sosial dummy untuk tahap UI."
            description="Nanti bagian ini bisa diganti dengan jumlah member, rating, dan testimoni asli."
          />
          <div className="proof-grid">
            {proofStats.map((stat) => (
              <article className="proof-card reveal" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <TestimonialCard key={item.name} {...item} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Mulai belajar dengan arah yang lebih jelas."
        primaryLabel="Gabung Sekarang"
        primaryHref={whatsappLink}
        secondaryLabel="Tanya Dulu"
        secondaryHref={whatsappLink}
      />
    </>
  );
}
