import experience from "../data/experience";
import ExperienceCard from "./ExperienceCard";

function ExperienceTimeline() {
  return (
    <div className="relative">

      {/* Vertical Timeline Line */}
      <div className="hidden md:block absolute left-0 top-0 h-full w-[2px] bg-slate-700"></div>

      <div className="space-y-10 md:ml-10">
        {experience.map((exp, index) => (
          <ExperienceCard key={index} exp={exp} />
        ))}
      </div>
    </div>
  );
}

export default ExperienceTimeline;