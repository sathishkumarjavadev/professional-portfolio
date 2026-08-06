import projects from "../../data/projects";
import ProjectCard from "./ProjectCard";

const ProjectGrid = ({ onViewDetails }) => {
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <section className="mt-24">
      <h2 className="mb-10 text-3xl font-bold">Other Projects</h2>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {otherProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onViewDetails={onViewDetails}
          />
        ))}
      </div>
    </section>
  );
};

export default ProjectGrid;
