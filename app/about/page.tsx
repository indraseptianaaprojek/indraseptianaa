import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Timeline } from "@/components/Timeline";
import { whatsappLink } from "@/data/navigation";

const skills = [
  "UI/UX",
  "Web Design",
  "Frontend",
  "Branding",
  "AI Tools",
  "Digital Product",
  "Automation",
  "Content / Learning"
];

const journey = [
  {
    title: "Awal belajar",
    description: "Mulai memahami dasar desain, web, dan cara membangun karya digital."
  },
  {
    title: "Mulai membuat project",
    description: "Mengubah ide menjadi tampilan, eksperimen, dan komponen yang bisa diuji."
  },
  {
    title: "Membangun portofolio",
    description: "Menyusun karya agar mudah dibaca calon klien, partner, dan rekruter."
  },
  {
    title: "Menjual jasa",
    description: "Membantu orang lain membuat tampilan digital yang lebih profesional."
  },
  {
    title: "Membuat membership belajar",
    description: "Menyiapkan ruang belajar untuk pemula yang ingin berkembang lebih terarah."
  }
];

const principles = [
  "Desain harus jelas.",
  "Website harus responsive.",
  "Proses harus terstruktur.",
  "Hasil harus bisa dibuktikan."
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Saya"
        title="Membangun personal brand digital yang rapi, jelas, dan terus berkembang."
        description="Saya sedang membangun ekosistem personal yang menyatukan karya, project, jasa digital, dan ruang belajar dalam satu website."
        actions={[
          { label: "Lihat Portofolio", href: "/portfolio" },
          { label: "Hubungi Saya", href: whatsappLink, variant: "secondary" }
        ]}
        visual={
          <div className="avatar-visual" aria-label="Visual abstrak personal brand Indra">
            <span className="avatar-ring" />
            <span className="avatar-core">IS</span>
            <span className="avatar-chip chip-one">UI/UX</span>
            <span className="avatar-chip chip-two">Web</span>
            <span className="avatar-chip chip-three">AI</span>
          </div>
        }
      />

      <section className="section">
        <Container className="split-layout">
          <SectionHeader
            eyebrow="Cerita singkat"
            title="Dari ide mentah menuju karya digital yang bisa dipahami."
          />
          <div className="story-copy reveal">
            <p>
              Indra Septianaa membangun website ini sebagai rumah digital untuk memperlihatkan
              <strong> karya</strong>, menjelaskan <strong>arah project</strong>, menawarkan
              <strong> jasa digital</strong>, dan menyiapkan ruang <strong>belajar terstruktur</strong>.
            </p>
            <p>
              Fokus utamanya adalah membuat tampilan yang modern, responsive, mudah direvisi, dan
              siap disambungkan ke sistem yang lebih dinamis saat waktunya tiba.
            </p>
            <Button href="/projects" variant="ghost">
              Lihat Project Aktif
            </Button>
          </div>
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <SectionHeader
            eyebrow="Skill"
            title="Kemampuan yang mendukung ekosistem personal ini."
            description="Skill disusun sebagai card kecil agar mudah dipindah, diganti, atau dikembangkan nanti."
          />
          <div className="skill-grid">
            {skills.map((skill) => (
              <article className="skill-card reveal" key={skill}>
                {skill}
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeader
            eyebrow="Timeline"
            title="Perjalanan yang dibuat bertahap."
            description="Bukan langsung sempurna, tetapi dibangun dari proses yang bisa dilihat dan dikembangkan."
          />
          <Timeline items={journey} />
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <SectionHeader eyebrow="Prinsip kerja" title="Hal sederhana yang menjaga hasil tetap kuat." />
          <div className="principle-grid">
            {principles.map((principle) => (
              <article className="principle-card reveal" key={principle}>
                <span />
                <h3>{principle}</h3>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Lihat karya saya atau mulai diskusi project bersama saya."
        primaryLabel="Lihat Portofolio"
        primaryHref="/portfolio"
        secondaryLabel="Hubungi Saya"
        secondaryHref={whatsappLink}
      />
    </>
  );
}
