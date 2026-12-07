import { portfolioData } from "../data/data";

function ProjectGallery() {
  const { projects } = portfolioData;

  return (
    <section className="project-gallery" id="proyek" aria-labelledby="projects-title">
      <div className="project-gallery-inner">
        <header className="project-gallery-heading">
          <p className="project-gallery-eyebrow">{projects.eyebrow}</p>
          <h2 id="projects-title">{projects.title}</h2>
        </header>

        <div className="project-gallery-grid">
          {projects.items.map((project) => (
            <article className="gallery-card" key={project.title}>
              <img
                className="gallery-card-image"
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <div className="gallery-card-content">
                <p className="gallery-card-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="gallery-card-description">{project.description}</p>
                <ul className="gallery-tech-list" aria-label="Teknologi proyek">
                  {project.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProjectGallery;
