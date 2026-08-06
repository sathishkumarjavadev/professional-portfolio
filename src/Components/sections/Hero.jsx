import { motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight } from "react-icons/fa";

import portfolio from "../../data/portfolio";

const personal = portfolio.personal;
const stats = portfolio.stats;

const Hero = () => {
  // console.log("Portfolio:", portfolio);
  // console.log("Personal:", personal);
  // console.log("Stats:", stats);
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-950"
    >
      {/* Background Blur */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
      <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-cyan-500/20 blur-[120px]" />

      <div className="container-custom grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-4 text-lg text-cyan-400">Hello, I'm</p>
          <h1 className="mb-3 text-5xl font-bold leading-tight md:text-7xl">
            <span className="gradient-text">{personal.name}</span>
          </h1>
          <h2 className="mb-6 text-2xl font-semibold text-slate-300 md:text-3xl">
            <Typewriter
              options={{
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 25,
                strings: [
                  "Full Stack Java Developer",
                  "React Developer",
                  "Spring Boot Developer",
                  "Frontend Enthusiast",
                ],
              }}
            />
          </h2>
          <p className="max-w-xl text-lg leading-8 text-slate-400">
            {personal.subtitle}
          </p>{" "}
          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-5">
            <a href="#projects" className="primary-btn flex items-center gap-3">
              View Projects
              <FaArrowRight />
            </a>

            <a
              href="/sathish_kumar_MCA_2024_Java_full_stack_resume.pdf"
              download="Sathish_Kumar_Resume.pdf"
              className="primary-btn flex items-center gap-3"
            >
              Download Resume
            </a>
          </div>
          {/* Social Icons */}
          <div className="mt-10 flex gap-6">
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="text-3xl text-slate-400 transition hover:text-blue-400"
            >
              <FaGithub />
            </a>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-3xl text-slate-400 transition hover:text-blue-400"
            >
              <FaLinkedin />
            </a>

            <a
              href={`mailto:${personal.professionalEmail}`}
              className="text-3xl text-slate-400 transition hover:text-blue-400"
            >
              <FaEnvelope />
            </a>
          </div>
          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-5">
            {stats.map((item, index) => (
              <div key={index} className="glass p-6 text-center">
                <h3 className="text-3xl font-bold gradient-text">
                  {item.number}
                </h3>

                <p className="mt-2 text-slate-400">{item.title}</p>
              </div>
            ))}
          </div>
        </motion.div>{" "}
        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-blue-600 blur-[80px] opacity-40" />

            <img
              src={`${import.meta.env.BASE_URL}profile.png`}
              alt="Profile"
              className="relative z-10 h-[450px] w-[450px] rounded-full border-4 border-cyan-400 object-cover shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
