import { portfolioData } from "./data/data";
import { useState } from "react";
import type { Project } from "./types/portfolio";

function App() {
    const { profile, about, skillGroups, projects, contact, text } = portfolioData;

    return (
        <>
            <header id="profil">
                <nav aria-label="Navigasi utama">
                    <a href="#profil">{profile.name}</a>

                    <div>
                        <a href="#tentang">{text.navAbout}</a>
                        <a href="#skill">{text.navSkills}</a>
                        <a href="#proyek">{text.navProjects}</a>
                        <a href="#kontak">{text.navContact}</a>
                    </div>
                </nav>

                <section>
                    <p>{profile.location}</p>
                    <h1>{profile.name}</h1>
                    <h2>{profile.role}</h2>
                    <p>{profile.introduction}</p>
                </section>
            </header>

            <main>
                <section id="tentang">
                    <h2>{text.aboutTitle}</h2>
                    {about.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </section>

                <section id="skill">
                    <h2>{text.skillsTitle}</h2>
                    {skillGroups.map((group) => (
                        <div key={group.title}>
                            <h3>{group.title}</h3>
                            <ul>
                                {group.skills.map((skill) => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </section>

                <section id="proyek">
                    <h2>{text.projectsTitle}</h2>

                    <div aria-label={text.projectsTitle}>
                        {technologyOptions.map((technology) => (
                            <button
                                key={technology}
                                type="button"
                                aria-pressed={activeTechnology === technology}
                                onClick={() => setActiveTechnology(technology)}
                            >
                                {technology}
                            </button>
                        ))}
                    </div>

                    <div>
                        {visibleProjects.map((project) => (
                            <button
                                key={project.title}
                                type="button"
                                onClick={() => setSelectedProject(project)}
                            >
                                <h3>{project.title}</h3>
                                <p>{project.category} · {project.year}</p>
                                <p>{project.technologies.join(", ")}</p>
                            </button>
                        ))}
                    </div>

                    {selectedProject && (
                        <div role="dialog" aria-modal="true" aria-labelledby="project-title">
                            <button
                                type="button"
                                aria-label={text.closeProject}
                                onClick={() => setSelectedProject(null)}
                            >
                                ×
                            </button>

                            <h3 id="project-title">{selectedProject.title}</h3>
                            <p>{selectedProject.category} · {selectedProject.year}</p>
                            <p>{selectedProject.description}</p>
                            <p>{selectedProject.technologies.join(", ")}</p>

                            {selectedProject.demoUrl && (
                                <a href={selectedProject.demoUrl}>{text.viewDemo}</a>
                            )}

                            {selectedProject.githubUrl && (
                                <a href={selectedProject.githubUrl}>{text.viewCode}</a>
                            )}
                        </div>
                    )}
                </section>

                <section id="kontak">
                    <h2>{text.contactTitle}</h2>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    <p>
                        <a href={contact.github}>GitHub</a>
                        {" · "}
                        <a href={contact.instagram}>Instagram</a>
                    </p>
                </section>
            </main>
        </>
    );
}

export default App;

const technologyOptions = [
    text.allTechnologies,
    ...new Set(projects.flatMap((project) => project.technologies)),
];

const [activeTechnology, setActiveTechnology] = useState(text.allTechnologies);
const [selectedProject, setSelectedProject] = useState<Project | null>(null);

const visibleProjects =
    activeTechnology === text.allTechnologies
        ? projects
        : projects.filter((project) =>
            project.technologies.includes(activeTechnology),
        );
