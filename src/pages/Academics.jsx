import SectionTitle from "../components/SectionTitle";
import AcademicCard from "../components/AcademicCard";
import academics from "../data/academics";

function Academics() {
  return (
    <section className="py-10 min-h-screen">

      <SectionTitle
        title="Academics"
        subtitle="My educational background and academic journey across engineering and information technology."
      />

      <div className="grid gap-8 md:grid-cols-2">
        {academics.map((education, index) => (
          <AcademicCard
            key={index}
            education={education}
          />
        ))}
      </div>

    </section>
  );
}

export default Academics;