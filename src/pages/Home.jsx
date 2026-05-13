import { motion } from "framer-motion";
import { SiGithub } from 'react-icons/si';
import { FaLinkedin, FaDownload } from "react-icons/fa6";


import SectionTitle from "../components/SectionTitle";
import SkillsSection from "../components/SkillsSection";

import resume from "../assets/resume/Manan_Pandya_Resume.pdf";

function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <section className="min-h-[90vh] flex items-center">
        <div className="max-w-6xl w-full">

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-cyan-400 text-base sm:text-lg mb-4"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
          >
            Manan Pandya
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-lg sm:text-2xl md:text-3xl lg:text-4xl text-slate-300 mb-6 leading-relaxed"
          >
            Java Backend Developer | Full Stack Developer | ML Enthusiast
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1 }}
            className="text-slate-400 text-lg leading-relaxed max-w-3xl"
          >
            Passionate software engineer experienced in{" "}
            <span className="text-cyan-400 font-semibold">Spring Boot</span>,
            <span className="text-emerald-400 font-semibold"> Microservices</span>,
            <span className="text-blue-400 font-semibold"> React</span>,
            <span className="text-purple-400 font-semibold"> Frappe</span>,
            <span className="text-amber-400 font-semibold"> Machine Learning</span>, and
            scalable backend systems. I enjoy building production-ready applications and
            solving complex engineering problems.
          </motion.p>
          {/* BUTTONS */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >

            <a
              href={resume}
              download
              className="inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 transition duration-300 px-6 py-3 rounded-xl font-semibold"
            >
              <FaDownload size={20} />
              Download Resume
            </a>

            <a
              href="https://github.com/pandya-manan"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition duration-300 px-6 py-3 rounded-xl font-semibold"
            >
              <SiGithub size={20} />
              GitHub
            </a>

            <a
              href="https://linkedin.com/in/manan-h-pandya"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-white transition duration-300 px-6 py-3 rounded-xl font-semibold"
            >
              <FaLinkedin size={20} />
              LinkedIn
            </a>

          </motion.div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="py-10">
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies, frameworks, tools, and platforms I have worked with across backend development, frontend engineering, databases, and machine learning."
        />

        <SkillsSection />
      </section>

    </div>
  );
}

export default Home;