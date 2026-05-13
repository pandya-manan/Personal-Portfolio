import { FaLinkedin, FaEnvelope } from "react-icons/fa6";
import { SiGithub} from 'react-icons/si';
import { FaLocationDot,FaPhone } from "react-icons/fa6";

import SectionTitle from "../components/SectionTitle";

function Contact() {
  return (
    <section className="py-10 min-h-screen">

      <SectionTitle
        title="Contact"
        subtitle="Feel free to connect with me regarding software engineering opportunities, collaborations, projects, or technical discussions."
      />

      <div className="max-w-5xl mx-auto">

        <div className="grid gap-8 md:grid-cols-2">

          {/* Left Side */}
          <div className="space-y-6">

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition duration-300">
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400" size={28} />

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Email
                  </h3>

                  <a
                    href="mailto:mananpandya99@gmail.com"
                    className="text-slate-400 hover:text-cyan-400 transition duration-300"
                  >
                    mananpandya99@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition duration-300">
              <div className="flex items-center gap-4">
                <FaPhone className="text-cyan-400" size={28} />

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Phone
                  </h3>

                  <p className="text-slate-400">
                    +91 9019061874
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition duration-300">
              <div className="flex items-center gap-4">
                <FaLocationDot className="text-cyan-400" size={28} />

                <div>
                  <h3 className="text-xl font-semibold text-white">
                    Location
                  </h3>

                  <p className="text-slate-400">
                    Vadodara, Gujarat, India
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 hover:border-cyan-500 transition duration-300">

            <h3 className="text-3xl font-bold text-white mb-6">
              Connect With Me
            </h3>

            <p className="text-slate-400 leading-relaxed mb-8">
              I am open to software engineering roles, backend development
              opportunities, full stack projects, internships, and technical
              collaborations.
            </p>

            <div className="flex flex-col gap-4">

              <a
                href="https://github.com/pandya-manan"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-slate-800 hover:bg-cyan-500 transition duration-300 py-4 rounded-xl font-semibold"
              >
                <SiGithub size={22} />
                GitHub Profile
              </a>

              <a
                href="https://linkedin.com/in/manan-h-pandya"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 bg-slate-800 hover:bg-cyan-500 transition duration-300 py-4 rounded-xl font-semibold"
              >
                <FaLinkedin size={22} />
                LinkedIn Profile
              </a>

              <a
                href="mailto:mananpandya99@gmail.com"
                className="flex items-center justify-center gap-3 bg-cyan-500 hover:bg-cyan-600 transition duration-300 py-4 rounded-xl font-semibold"
              >
                <FaEnvelope size={22} />
                Send Email
              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;