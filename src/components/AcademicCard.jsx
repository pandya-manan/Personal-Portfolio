function AcademicCard({ education }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition duration-300">

      <h3 className="text-2xl font-bold text-white mb-3">
        {education.institution}
      </h3>

      <p className="text-cyan-400 font-medium mb-2">
        {education.degree}
      </p>

      <div className="space-y-2 text-slate-400">
        <p>{education.duration}</p>
        <p>{education.score}</p>
        <p>{education.location}</p>
      </div>

    </div>
  );
}

export default AcademicCard;