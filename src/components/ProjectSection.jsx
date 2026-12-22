import { useState, useEffect } from "react";
import { projectsData } from "../data/projectsData";
import "./ProjectsSection.css";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="project-modal-card"
        style={{ "--accent": project.accent }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="project-modal-close"
          aria-label="Tutup detail project"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="project-modal-header">
          <h3 id="modal-project-title">{project.title}</h3>
          <p className="project-modal-category">{project.category}</p>
        </div>

        <div className="project-modal-body">
          <div className="project-modal-image">
            <img src={project.image} alt={project.title} />
          </div>

          <div className="project-modal-info">
            {project.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <div className="project-modal-links">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-title-wrap">
        <h2 className="projects-title">PROJECT</h2>
      </div>

      <div className="projects-container">
        <div className="projects-grid">
          {projectsData.map((project) => (
            <button
              key={project.id}
              type="button"
              className="project-card"
              onClick={() => setSelectedProject(project)}
            >
              <img src={project.image} alt={project.title} />
              <div className="project-card-overlay">
                <h3>{project.title}</h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}