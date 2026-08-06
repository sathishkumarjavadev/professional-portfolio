import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaReact,
  FaJava,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiSpringboot,
  SiMysql,
  SiPostman,
  SiHibernate,
  SiJavascript,
} from "react-icons/si";

const skills = [
  {
    category: "Frontend",
    items: [
      {
        name: "HTML5",
        icon: FaHtml5,
        color: "text-orange-500",
        level: 90,
      },

      {
        name: "CSS3",
        icon: FaCss3Alt,
        color: "text-blue-500",
        level: 85,
      },

      {
        name: "Bootstrap",
        icon: FaBootstrap,
        color: "text-purple-500",
        level: 85,
      },

      {
        name: "JavaScript",
        icon: SiJavascript,
        color: "text-yellow-400",
        level: 80,
      },

      {
        name: "ReactJS",
        icon: FaReact,
        color: "text-cyan-400",
        level: 85,
      },

      {
        name: "Tailwind CSS",
        icon: SiTailwindcss,
        color: "text-sky-400",
        level: 75,
      },
    ],
  },

  {
    category: "Backend",
    items: [
      {
        name: "Java",
        icon: FaJava,
        color: "text-red-500",
        level: 90,
      },

      {
        name: "Spring Boot",
        icon: SiSpringboot,
        color: "text-green-500",
        level: 85,
      },

      {
        name: "Hibernate",
        icon: SiHibernate,
        color: "text-orange-400",
        level: 75,
      },

      {
        name: "REST API",
        icon: FaReact,
        color: "text-cyan-400",
        level: 80,
      },
    ],
  },

  {
    category: "Database",
    items: [
      {
        name: "MySQL",
        icon: SiMysql,
        color: "text-blue-400",
        level: 85,
      },
    ],
  },

  {
    category: "Tools",
    items: [
      {
        name: "Git",
        icon: FaGitAlt,
        color: "text-orange-500",
        level: 85,
      },

      {
        name: "GitHub",
        icon: FaGithub,
        color: "text-white",
        level: 90,
      },

      {
        name: "Postman",
        icon: SiPostman,
        color: "text-orange-400",
        level: 80,
      },
    ],
  },
];

export default skills;
