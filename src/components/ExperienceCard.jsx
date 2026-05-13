function ExperienceCard({ exp }) {
  return (
    <div className="relative border border-slate-800 bg-slate-900 rounded-2xl p-6 hover:border-cyan-500 transition duration-300">

      {/* Timeline Dot */}
      <div className="hidden md:block absolute -left-[11px] top-8 w-5 h-5 rounded-full bg-cyan-400 border-4 border-slate-950"></div>

      <div className="flex flex-col gap-3">

        <div>
          <h3 className="text-2xl font-bold text-white">
            {exp.role}
          </h3>

          <p className="text-cyan-400 font-medium mt-1">
            {exp.company}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-slate-400">
          <p>{exp.duration}</p>
          <p>{exp.location}</p>
        </div>

        <ul className="mt-4 space-y-3">
          {exp.points.map((point, index) => (
            <li
              key={index}
              className="text-slate-300 leading-relaxed flex gap-3"
            >
              <span className="text-cyan-400 mt-1">▹</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

      </div>
    </div>
  );
}

export default ExperienceCard;