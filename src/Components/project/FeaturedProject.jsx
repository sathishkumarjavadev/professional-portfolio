import projects from "../../data/projects";

import ProjectCarousel from "./ProjectCarousel";
import ProjectInfo from "./ProjectInfo";

const FeaturedProject = ({ onViewDetails }) => {
  const featuredProject = projects.find((project) => project.featured);

  return (
    <section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <ProjectCarousel
          screenshots={featuredProject.screenshots}
          title={featuredProject.title}
        />

        <ProjectInfo project={featuredProject} onViewDetails={onViewDetails} />
      </div>
    </section>
  );
};

export default FeaturedProject;
