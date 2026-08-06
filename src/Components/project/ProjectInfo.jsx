import {
  FaCalendarAlt,
  FaUsers,
  FaGithub,
  FaExternalLinkAlt,
  FaEye,
} from "react-icons/fa";
import { MdCategory } from "react-icons/md";
import { IoCheckmarkCircle } from "react-icons/io5";

import TechBadge from "./TechBadge";

const ProjectInfo = ({ project, onViewDetails }) => {
  return (
    <div className="space-y-6">
      {/* Heading */}
      <div>
        <p className="text-sm uppercase tracking-widest text-cyan-400">
          Featured Project
        </p>

        <h2 className="mt-2 text-4xl font-bold">{project.title}</h2>
      </div>

      {/* Project Details */}
      <div className="flex flex-wrap gap-6 text-slate-400">
        <div className="flex items-center gap-2">
          <FaCalendarAlt />
          <span>{project.year}</span>
        </div>

        <div className="flex items-center gap-2">
          <MdCategory />
          <span>{project.category}</span>
        </div>

        <div className="flex items-center gap-2">
          <IoCheckmarkCircle />
          <span>{project.status}</span>
        </div>

        <div className="flex items-center gap-2">
          <FaUsers />
          <span>{project.team}</span>
        </div>
      </div>

      {/* Description */}
      <p className="leading-8 text-slate-400">{project.description}</p>

      {/* Features */}
      <div>
        <h3 className="mb-4 text-xl font-semibold">Key Features</h3>

        <div className="grid gap-3 md:grid-cols-2">
          {project.features.map((feature) => (
            <div key={feature} className="flex items-center gap-3">
              <IoCheckmarkCircle className="text-cyan-400" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Technologies */}
      <div>
        <h3 className="mb-4 text-xl font-semibold">Technologies</h3>

        <div className="flex flex-wrap gap-3">
          {project.technologies.map((tech) => (
            <TechBadge key={tech} tech={tech} />
          ))}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap gap-4 pt-4">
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
  );
};

export default ProjectInfo;
