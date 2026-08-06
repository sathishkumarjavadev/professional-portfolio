import { motion } from "framer-motion";

import contact from "../../data/contact";

const Contact = () => {
  return (
    <section id="contact" className="bg-slate-900 py-24">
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
          <p className="section-subtitle">Contact</p>

          <h2 className="section-title mb-16">Let's Work Together</h2>

          <div
            className="
grid
gap-10
md:grid-cols-2
"
          >
            {/* Contact Details */}

            <div className="glass p-8">
              <h3
                className="
text-2xl
font-semibold
"
              >
                Get In Touch
              </h3>

              <div className="mt-8 space-y-5">
                <div>
                  <p className="text-cyan-400">Email</p>

                  <p>{contact.professionalEmail}</p>
                </div>

                <div>
                  <p className="text-cyan-400">Phone</p>

                  <p>{contact.phone}</p>
                </div>

                <div>
                  <p className="text-cyan-400">Location</p>

                  <p>{contact.location}</p>
                </div>
              </div>

              <div className="mt-8 flex gap-5">
                <a
                  href={contact.github}
                  target="_blank"
                  className="
rounded-lg
border
border-cyan-400
px-4
py-2
"
                >
                  GitHub
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  className="
rounded-lg
border
border-cyan-400
px-4
py-2
"
                >
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Contact Form */}

            <form
              action="mailto:sathishkumar.javadev@gmail.com"
              method="post"
              encType="text/plain"
              className="
glass
p-8
space-y-5
"
            >
              <input
                type="text"
                name="from_name"
                placeholder="Your Name"
                required
                className="
w-full
rounded-lg
bg-slate-800
p-3
outline-none
"
              />

              <input
                type="email"
                name="reply_to"
                placeholder="Your Email"
                required
                className="
w-full
rounded-lg
bg-slate-800
p-3
outline-none
"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
                className="
w-full
rounded-lg
bg-slate-800
p-3
outline-none
"
              />

              <button
                type="submit"
                className="
rounded-lg
bg-cyan-500
px-6
py-3
font-semibold
text-slate-950
"
              >
                Send Email
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
