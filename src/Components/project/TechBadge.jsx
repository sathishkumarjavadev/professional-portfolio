import { FaJava, FaReact, FaGitAlt, FaGithub } from "react-icons/fa";

import {
  SiSpringboot,
  SiMysql,
  SiTailwindcss,
  SiFramer,
  SiPostman,
  SiHibernate,
} from "react-icons/si";

const iconMap = {
  Java: <FaJava />,
  ReactJS: <FaReact />,
  "Spring Boot": <SiSpringboot />,
  MySQL: <SiMysql />,
  Hibernate: <SiHibernate />,
  "Tailwind CSS": <SiTailwindcss />,
  "Framer Motion": <SiFramer />,
  Git: <FaGitAlt />,
  GitHub: <FaGithub />,
  Postman: <SiPostman />,

  "REST API": "🌐",
  "AES-256": "🔐",
  "SHA-256": "🛡️",
  "Cloud Security": "☁️",
};

const TechBadge = ({ tech }) => {
  return (
    <span className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm transition hover:border-cyan-400 hover:bg-cyan-500 hover:text-slate-950">
      <span className="text-lg">{iconMap[tech] || "💻"}</span>

      {tech}
    </span>
  );
};

export default TechBadge;
