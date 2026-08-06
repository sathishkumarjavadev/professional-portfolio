import { motion } from "framer-motion";
import portfolio from "../../data/portfolio";

const about = portfolio.about;
const personal = portfolio.personal;

const About = () => {
  return (
    <section id="about" className="bg-slate-900 py-24">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="section-subtitle">About Me</p>

          <h2 className="section-title mb-12">Know Me Better</h2>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Left */}

            <div>
              <h3 className="mb-6 text-3xl font-semibold">
                Passionate Full Stack Developer
              </h3>

              <p className="leading-8 text-slate-400 whitespace-pre-line">
                {about.description}
              </p>
            </div>

            {/* Right */}

            <div className="grid gap-5">
              <div className="glass p-5">
                <p className="text-cyan-400 text-sm uppercase">Name</p>

                <h4 className="mt-2 text-lg">{personal.name}</h4>
              </div>

              <div className="glass p-5">
                <p className="text-cyan-400 text-sm uppercase">Email</p>

                <h4 className="mt-2 text-lg">{personal.professionalEmail}</h4>
              </div>

              <div className="glass p-5">
                <p className="text-cyan-400 text-sm uppercase">Phone</p>

                <h4 className="mt-2 text-lg">{personal.phone}</h4>
              </div>

              <div className="glass p-5">
                <p className="text-cyan-400 text-sm uppercase">Location</p>

                <h4 className="mt-2 text-lg">{personal.location}</h4>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
