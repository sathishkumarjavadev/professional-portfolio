import { useState } from "react";
import { motion } from "framer-motion";

import FeaturedProject from "../project/FeaturedProject";
import ProjectGrid from "../project/ProjectGrid";
import ProjectModal from "../project/ProjectModal";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="bg-slate-950 py-24">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle">My Projects</p>

          <h2 className="section-title mb-16">Things I've Built</h2>

          <FeaturedProject onViewDetails={setSelectedProject} />

          <ProjectGrid onViewDetails={setSelectedProject} />
        </motion.div>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};

export default Projects;
