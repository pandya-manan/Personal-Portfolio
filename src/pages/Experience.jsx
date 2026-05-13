import SectionTitle from "../components/SectionTitle";
import ExperienceTimeline from "../components/ExperienceTimeline";

function Experience() {
  return (
    <section className="py-10 min-h-screen">
      <SectionTitle
        title="Work Experience"
        subtitle="My professional journey across software engineering, backend development, testing, enterprise systems, and machine learning projects."
      />

      <ExperienceTimeline />
    </section>
  );
}

export default Experience;