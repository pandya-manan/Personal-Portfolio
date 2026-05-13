import skills from "../data/skills";

function SkillsSection() {
  return (
    <section className="py-20">
      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        
        {skills.map((skillGroup) => (
          <div
            key={skillGroup.category}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition duration-300"
          >
            <h3 className="text-2xl font-semibold text-cyan-400 mb-6">
              {skillGroup.category}
            </h3>

            <div className="flex flex-wrap gap-3">
              {skillGroup.items.map((skill) => (
                <span
                  key={skill}
                  className="bg-slate-800 text-slate-300 px-4 py-2 rounded-lg text-sm hover:bg-cyan-500 hover:text-white transition duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
