import { useEffect, useState } from "react";
import { portfolioData } from "../data/data";

function ProjectGallery() {
  const { projects } = portfolioData;
  type TechnologyFilter =
    | typeof projects.allTechnologies
    | (typeof projects.items)[number]["technologies"][number];
  const [activeTechnology, setActiveTechnology] = useState<TechnologyFilter>(projects.allTechnologies);
  const [selectedProject, setSelectedProject] = useState<(typeof projects.items)[number] | null>(null);

  const technologyOptions = [
    projects.allTechnologies,
    ...new Set(projects.items.flatMap((project) => project.technologies)),
  ];

  const visibleProjects =
    activeTechnology === projects.allTechnologies
      ? projects.items
      : projects.items.filter((project) =>
          (project.technologies as readonly string[]).includes(activeTechnology),
        );

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [selectedProject]);

  return (
    <section className="project-gallery" id="proyek" aria-labelledby="projects-title">
      <div className="project-gallery-inner">
        <header className="project-gallery-heading" data-reveal>
          <p className="project-gallery-eyebrow">{projects.eyebrow}</p>
          <h2 id="projects-title">{projects.title}</h2>
        </header>

        <div
          className="project-filter-list"
          data-reveal
          role="group"
          aria-label={projects.technologiesLabel}
        >
          {technologyOptions.map((technology) => (
            <button
              className="project-filter-button"
              key={technology}
              type="button"
              aria-pressed={activeTechnology === technology}
              onClick={() => setActiveTechnology(technology)}
            >
              {technology}
            </button>
          ))}
        </div>

        {visibleProjects.length > 0 ? (
        <div className="project-gallery-grid" data-reveal>
          {visibleProjects.map((project) => (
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
                <ul
                  className="gallery-tech-list"
                  aria-label={projects.projectTechnologiesLabel}
                >
                  {project.technologies.map((technology) => (
                    <li key={technology}>
                      <i className={projects.technologyIcons[technology]} aria-hidden="true" />
                      <span>{technology}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className="gallery-detail-button"
                  type="button"
                  aria-haspopup="dialog"
                  onClick={() => setSelectedProject(project)}
                >
                  {projects.detailsLabel}
                </button>
              </div>
            </article>
          ))}
        </div>
        ) : (
          <p className="project-empty-message">{projects.emptyMessage}</p>
        )}
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedProject(null);
            }
          }}
        >
          <section
            className="project-modal project-modal-enter"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              className="project-modal-close"
              type="button"
              aria-label={projects.closeDetailsLabel}
              onClick={() => setSelectedProject(null)}
            >
              ×
            </button>
            <img
              className="project-modal-image"
              src={selectedProject.image}
              alt={selectedProject.imageAlt}
            />
            <div className="project-modal-content">
              <p className="gallery-card-category">{selectedProject.category}</p>
              <h2 id="project-modal-title">{selectedProject.title}</h2>
              <p className="gallery-card-description">{selectedProject.description}</p>

              <div className="project-modal-summary">
                <p className="project-modal-label">{projects.projectRoleLabel}</p>
                <p className="project-modal-role">{selectedProject.role}</p>
              </div>

              <div className="project-modal-focus">
                <h3>{projects.projectChallengeLabel}</h3>
                <p>{selectedProject.focus}</p>
              </div>

              <div className="project-modal-highlights">
                <h3>{projects.projectHighlightsLabel}</h3>
                <ul>
                  {selectedProject.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>

              <h3>{projects.detailsHeading}</h3>
              <ul
                className="gallery-tech-list"
                aria-label={projects.projectTechnologiesLabel}
              >
                {selectedProject.technologies.map((technology) => (
                  <li key={technology}>
                    <i className={projects.technologyIcons[technology]} aria-hidden="true" />
                    <span>{technology}</span>
                  </li>
                ))}
              </ul>
              <div className="project-modal-links">
                {selectedProject.demoUrl && (
                  <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer">
                    {projects.demoLabel}
                  </a>
                )}
                {selectedProject.githubUrl && (
                  <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                    {projects.githubLabel}
                  </a>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}

export default ProjectGallery;
