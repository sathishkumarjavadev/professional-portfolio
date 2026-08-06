import { motion } from "framer-motion";
import skills from "../../data/skills";

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-slate-950">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle">My Skills</p>

          <h2 className="section-title mb-16">Technologies I Work With</h2>

          <div className="grid gap-8 md:grid-cols-2">
            {skills.map((category) => (
              <div key={category.category} className="glass p-8">
                <h3 className="mb-6 text-2xl font-semibold text-cyan-400">
                  {category.category}
                </h3>

                <div className="flex flex-wrap gap-3">
                  {category.items.map((skill) => {
                    const Icon = skill.icon;

                    return (
                      <div
                        key={skill.name}
                        className="
glass
flex
items-center
gap-3
rounded-xl
px-5
py-3
transition
duration-300
hover:-translate-y-2
hover:border-cyan-400
"
                      >
                        <Icon className={`text-3xl ${skill.color}`} />

                        <span className="text-sm font-medium">
                          {skill.name}
                        </span>
                        <div className="mt-3 w-full">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Skill Level</span>

                            <span>{skill.level}%</span>
                          </div>

                          <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-cyan-400"
                              style={{
                                width: `${skill.level}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
