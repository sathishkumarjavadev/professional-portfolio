import { motion } from "framer-motion";

import certificates from "../../data/certificates";

const Certificates = () => {
  return (
    <section id="certificates" className="bg-slate-950 py-24">
      <div className="container-custom">
        <motion.div
          initial={{
            opacity: 0,
            y: 70,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
        >
          <p className="section-subtitle">Certificates</p>

          <h2 className="section-title mb-16">My Certifications</h2>

          <div
            className="
grid
gap-8
md:grid-cols-2
"
          >
            {certificates.map((certificate, index) => (
              <motion.div
                key={certificate.id}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.2,
                }}
                viewport={{
                  once: true,
                }}
                className="
glass
rounded-2xl
p-8
transition
duration-300
hover:-translate-y-3
"
              >
                <h3
                  className="
text-2xl
font-semibold
"
                >
                  {certificate.title}
                </h3>

                <p
                  className="
mt-3
text-cyan-400
"
                >
                  {certificate.issuer}
                </p>

                <p
                  className="
mt-2
text-sm
text-slate-400
"
                >
                  {certificate.duration}
                </p>

                <p
                  className="
mt-5
leading-7
text-slate-400
"
                >
                  {certificate.description}
                </p>

                <a
                  href={certificate.certificate}
                  target="_blank"
                  className="
mt-6
inline-block
rounded-lg
bg-cyan-500
px-5
py-2
font-medium
text-slate-950
"
                >
                  View Certificate
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Certificates;
