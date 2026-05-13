import projects from "../data/projects";
import ProjectCard from "./ProjectCard";

function ProjectsGrid() {
  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {projects.map((project, index) => (
        <ProjectCard
          key={index}
          project={project}
        />
      ))}
    </div>
  );
}

export default ProjectsGrid;