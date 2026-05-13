import { SiGithub } from '@icons-pack/react-simple-icons';

function ProjectCard({ project }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 hover:-translate-y-2 transition duration-300 flex flex-col justify-between">

      <div>

        {/* Category */}
        <p className="text-cyan-400 text-sm font-medium mb-3">
          {project.category}
        </p>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-4">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-3 mb-6">
          {project.tech.map((tech, index) => (
            <span
              key={index}
              className="bg-slate-800 text-slate-300 px-3 py-2 rounded-lg text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* GitHub Link */}
      {project.github && (
        <div className="mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-300 hover:text-cyan-400 transition duration-300"
          >
            <SiGithub size={20} />
            GitHub Repository
          </a>
        </div>
      )}
    </div>
  );
}

export default ProjectCard;