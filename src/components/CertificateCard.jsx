function CertificateCard({ certificate }) {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500 transition duration-300">

      <h3 className="text-xl font-bold text-white mb-3">
        {certificate.title}
      </h3>

      <p className="text-cyan-400">
        {certificate.issuer}
      </p>

    </div>
  );
}

export default CertificateCard;