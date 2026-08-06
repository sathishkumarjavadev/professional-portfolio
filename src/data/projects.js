const base = import.meta.env.BASE_URL;

const projects = [
  {
    id: 1,
    featured: true,
    title: "Parking Management System",
    year: "2026",
    category: "Full Stack Web Application",
    status: "Completed",
    duration: "2 Months",
    role: "Full Stack Developer",
    team: "Individual",
    company: "Personal Project",

    description:
      "A full-stack Parking Management System developed using ReactJS, Spring Boot, and MySQL. The application streamlines vehicle entry and exit, parking slot allocation, user management, and parking history through a secure, responsive, and user-friendly interface.",

    features: [
      "Secure User Authentication",
      "Vehicle Entry & Exit Management",
      "Parking Slot Allocation",
      "Parking History Tracking",
      "Admin Dashboard",
      "Responsive User Interface",
      "REST API Integration",
    ],

    technologies: ["Java", "Spring Boot", "ReactJS", "MySQL", "REST API"],

    github: "https://github.com/sathishkumarjavadev/parking-management-system",

    demo: "",

    screenshots: [
      `${base}projects/PMS/PMS1.png`,
      `${base}projects/PMS/PMS2.png`,
      `${base}projects/PMS/PMS3.png`,
      `${base}projects/PMS/PMS4.png`,
      `${base}projects/PMS/PMS5.png`,
      `${base}projects/PMS/PMS6.png`,
    ],
  },

  {
    id: 2,

    featured: false,

    title: "Data Security in Cloud Using Advanced Encryption Standard",

    year: "2024",

    category: "Cloud Security",

    status: "Completed",

    duration: "Final Year Project",

    role: "Frontend Developer",

    team: "Team Project",

    company: "Strydo Technologies",

    description:
      "An academic cloud security project developed to protect sensitive files using AES encryption, SHA-256 hashing, and OTP-based verification before securely storing data in the cloud.",

    features: [
      "User Registration & Login",
      "AES File Encryption",
      "SHA-256 Hash Generation",
      "OTP Verification",
      "Secure File Upload",
      "Cloud Data Protection",
    ],

    technologies: ["Java", "AES-256", "SHA-256", "MySQL", "Cloud Security"],

    github: "",

    demo: "",

    screenshots: [
      `${base}projects/DSC/DSC1.png`,
      `${base}projects/DSC/DSC2.png`,
      `${base}projects/DSC/DSC3.png`,
      `${base}projects/DSC/DSC4.png`,
    ],
  },

  {
    id: 3,

    featured: false,

    title: "Hostel Management System",

    year: "2026",

    category: "Full Stack Web Application",

    status: "Completed",

    duration: "1 Month",

    role: "Full Stack Developer",

    team: "Individual",

    company: "Personal Project",

    description:
      "A full-stack Hostel Management System developed using ReactJS, Spring Boot, and MySQL to simplify student registration, room allocation, hostel administration, and record management through a modern web interface.",

    features: [
      "Student Registration",
      "Room Allocation",
      "Student Management",
      "Hostel Record Management",
      "Admin Dashboard",
      "Responsive User Interface",
    ],

    technologies: ["Java", "Spring Boot", "ReactJS", "MySQL"],

    github: "https://github.com/sathishkumarjavadev/hostelmanagement",

    demo: "",

    screenshots: [
      `${base}projects/HMS/HMS1.png`,
      `${base}projects/HMS/HMS2.png`,
      `${base}projects/HMS/HMS3.png`,
    ],
  },

  {
    id: 4,

    featured: false,

    title: "Professional Portfolio Website",

    year: "2026",

    category: "Frontend Development",

    status: "Live",

    duration: "Ongoing",

    role: "Frontend Developer",

    team: "Individual",

    company: "Personal Project",

    description:
      "A modern developer portfolio built using ReactJS, Tailwind CSS, and Framer Motion to showcase projects, technical skills, certifications, education, and professional experience with a responsive and interactive user interface.",

    features: [
      "Responsive Design",
      "Modern Dark Theme",
      "Smooth Animations",
      "Reusable React Components",
      "Project Showcase",
      "GitHub Pages Deployment",
      "Professional Contact Section",
    ],

    technologies: ["ReactJS", "Tailwind CSS", "Framer Motion"],

    github: "https://github.com/sathishkumarjavadev",

    demo: "https://sathishkumarjavadev.github.io/Personal-portfolio/",

    screenshots: [
      `${base}projects/PORTFOLIO/PF1.png`,
      `${base}projects/PORTFOLIO/PF2.png`,
    ],
  },
];

export default projects;
