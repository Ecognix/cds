import { projects } from "../../lib/data";
import { Cta, ProjectCard } from "../../components/Site";

export const metadata = {
  title: "Selected Projects | Creative Design Studios (CDS)",
  description:
    "Explore our portfolio of bespoke architecture, contemporary exterior facade engineering, and turnkey luxury interiors.",
};

export default function Projects() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          PORTFOLIO ARCHIVE
        </p>
        <h1>
          Structures engineered with<br />
          <em>lasting distinction.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>
            Immerse yourself in our collection of residential villas, commercial structures, contemporary facade transformations, and turnkey interior environments.
          </p>
          <span>02 / THE ARCHIVE</span>
        </div>
      </section>

      <section className="section projects-page">
        <div className="wrap">
          <div className="project-grid all-projects">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
          <p className="disclaimer">
            Curated architectural studies, exterior facade engineering schematics, and turnkey interior projects by Creative Design Studios.
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
