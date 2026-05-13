function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
        {title}
      </h2>

      {subtitle && (
        <p className="text-slate-400 text-base sm:text-lg max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;