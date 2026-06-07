import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { CTASection } from "@/components/CTASection";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { Timeline } from "@/components/Timeline";
import { activeProjects, projectPreview, projectStatusSteps } from "@/data/projects";
import { whatsappLink } from "@/data/navigation";

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Project Saat Ini"
        title="Project aktif yang sedang dikerjakan, dikembangkan, dan diuji."
        description="Halaman ini memperlihatkan bahwa website hidup, bergerak, dan terus berkembang dari ide menuju hasil."
        actions={[
          { label: "Lihat Portofolio", href: "/portfolio" },
          { label: "Diskusi Project", href: whatsappLink, variant: "secondary" }
        ]}
        visual={
          <div className="progress-visual" aria-label="Visual progress project">
            <span className="progress-node is-done" />
            <span className="progress-node is-done" />
            <span className="progress-node is-active" />
            <span className="progress-node" />
            <span className="progress-node" />
          </div>
        }
      />

      <section className="section">
        <Container>
          <SectionHeader
            eyebrow="Active projects"
            title="Progress yang bisa dilihat, bukan cuma direncanakan."
            description="Semua data masih statis dan siap diganti nanti ketika masuk tahap backend."
          />
          <div className="project-grid">
            {activeProjects.map((project) => (
              <ProjectCard key={project.name} {...project} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section section-soft">
        <Container>
          <SectionHeader
            eyebrow="Progress timeline"
            title="Alur dari ide sampai launch."
            description="Garis progress dibuat responsive: horizontal di layar luas dan tetap rapi di layar kecil."
          />
          <Timeline items={projectStatusSteps} />
        </Container>
      </section>

      <section className="section" id="project-preview">
        <Container>
          <SectionHeader
            eyebrow="Project detail preview"
            title="Layout detail sudah tersedia untuk pengembangan berikutnya."
          >
            <Button href="/services" variant="ghost">
              Diskusi Kolaborasi
            </Button>
          </SectionHeader>
          <div className="detail-preview-grid">
            {projectPreview.map((item) => (
              <article className="detail-preview-card reveal" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <CTASection
        title="Lihat bagaimana project ini berkembang dari ide sampai hasil."
        primaryLabel="Lihat Portofolio"
        primaryHref="/portfolio"
        secondaryLabel="Diskusi Project"
        secondaryHref={whatsappLink}
      />
    </>
  );
}
