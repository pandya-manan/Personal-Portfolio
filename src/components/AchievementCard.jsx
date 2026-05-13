function AchievementCard({ achievement }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition duration-300">
      
      <h3 className="text-2xl font-bold text-white mb-3">
        {achievement.title}
      </h3>

      <p className="text-cyan-400 font-medium mb-4">
        {achievement.issuer}
      </p>

      <p className="text-slate-400 leading-relaxed">
        {achievement.description}
      </p>

    </div>
  );
}

export default AchievementCard;