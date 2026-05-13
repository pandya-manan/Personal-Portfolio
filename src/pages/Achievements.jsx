import SectionTitle from "../components/SectionTitle";
import AchievementCard from "../components/AchievementCard";
import achievements from "../data/achievements";

function Achievements() {
  return (
    <section className="py-10 min-h-screen">
      
      <SectionTitle
        title="Achievements"
        subtitle="Recognitions, certifications, and milestones achieved during my academic and professional journey."
      />

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {achievements.map((achievement, index) => (
          <AchievementCard
            key={index}
            achievement={achievement}
          />
        ))}
      </div>

    </section>
  );
}

export default Achievements;