import { motion } from "framer-motion";
import experience from "../../data/experience";

const Experience = () => {
  return (
    <section id="experience" className="bg-slate-900 py-24">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle">Experience</p>

          <h2 className="section-title mb-16">My Journey</h2>

          <div className="relative border-l-2 border-cyan-500 ml-4">
            {experience.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                className="relative mb-12 pl-10"
              >
                <div className="absolute -left-[11px] top-2 h-5 w-5 rounded-full border-4 border-slate-900 bg-cyan-400"></div>

                <span className="text-sm font-semibold text-cyan-400">
                  {item.year}
                </span>

                <div className="glass mt-3 p-6">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>

                  <p className="mt-2 text-blue-400">{item.company}</p>

                  <p className="mt-4 leading-7 text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
