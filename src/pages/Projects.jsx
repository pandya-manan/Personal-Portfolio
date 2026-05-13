import SectionTitle from "../components/SectionTitle";
import ProjectsGrid from "../components/ProjectsGrid";

function Projects() {
  return (
    <section className="py-10 min-h-screen">
      <SectionTitle
        title="Projects"
        subtitle="A collection of industrial, academic, backend, full stack, and machine learning projects demonstrating problem solving, scalable system design, and software engineering skills."
      />

      <ProjectsGrid />
    </section>
  );
}

export default Projects;