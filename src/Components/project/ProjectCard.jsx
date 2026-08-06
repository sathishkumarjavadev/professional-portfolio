import { FaGithub, FaExternalLinkAlt, FaEye } from "react-icons/fa";

import TechBadge from "./TechBadge";

const ProjectCard = ({ project, onViewDetails }) => {
  const image = project.screenshots[0];

  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition duration-500 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,.2)]">
      <div className="overflow-hidden">
        <img
          src={image}
          alt={project.title}
          className="h-60 w-full object-cover transition duration-700 group-hover:scale-110"
        />
      </div>

      <div className="p-6">
        <span className="text-sm text-cyan-400">{project.category}</span>

        <h3 className="mt-2 text-2xl font-bold">{project.title}</h3>

        <p className="mt-2 text-slate-400">
          {project.status}•{project.year}
        </p>

        <p className="mt-5 leading-7 text-slate-400">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <TechBadge key={tech} tech={tech} />
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="primary-btn flex items-center gap-2"
            >
              <FaGithub />
              GitHub
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="secondary-btn flex items-center gap-2"
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>
          )}

          <button
            onClick={() => onViewDetails(project)}
            className="secondary-btn flex items-center gap-2"
          >
            <FaEye />
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
