import SectionTitle from "../components/SectionTitle";
import profileImage from "../assets/images/profile.jpg";

function About() {
  return (
    <section className="py-10 min-h-screen">

      <SectionTitle
        title="About Me"
        subtitle="A brief introduction about my background, interests, and software engineering journey."
      />

      <div className="grid lg:grid-cols-2 gap-12 items-center">

        {/* Image Section */}
        <div className="flex justify-center">
          <div className="relative group">

            <div className="absolute inset-0 bg-cyan-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-30 transition duration-300"></div>

            <img
              src={profileImage}
              alt="Manan Pandya"
              className="relative w-[280px] sm:w-[340px] md:w-[380px] rounded-3xl border border-slate-800 shadow-2xl object-cover"
            />

          </div>
        </div>

        {/* Content Section */}
        <div className="space-y-6 text-slate-300 leading-relaxed text-base sm:text-lg">

          <p>
            I am a passionate software engineer with experience in Java backend
            development, microservices architecture, full stack development,
            machine learning systems, and enterprise application development.
          </p>

          <p>
            My professional journey spans across backend engineering, software
            testing, ML-integrated systems, and scalable enterprise applications.
            I enjoy solving complex technical problems and building clean,
            production-ready software systems.
          </p>

          <p className="text-slate-300">
            I have worked with technologies including{" "}
            <span className="text-cyan-400 font-medium">Spring Boot</span>,{" "}
            <span className="text-cyan-400 font-medium">React</span>,{" "}
            <span className="text-cyan-400 font-medium">RabbitMQ Clustering</span>,{" "}
            <span className="text-cyan-400 font-medium">MySQL</span>,{" "}
            <span className="text-cyan-400 font-medium">PostgreSQL</span>,{" "}
            <span className="text-cyan-400 font-medium">MongoDB</span>,{" "}
            <span className="text-cyan-400 font-medium">Python</span>, {""}
            <span className="text-cyan-400 font-medium">Frappe</span>{" "}
            and <span className="text-cyan-400 font-medium">Machine Learning Frameworks</span>,{" "} while contributing to industrial and academic projects.
          </p>

          <p>
            Apart from software development, I actively pursue continuous
            learning through certifications, technical projects, and hands-on
            engineering experiences.
          </p>

        </div>

      </div>

    </section>
  );
}

export default About;