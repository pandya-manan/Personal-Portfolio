import SectionTitle from "../components/SectionTitle";
import CertificateCard from "../components/CertificateCard";
import certificates from "../data/certificates";

function Certificates() {
  return (
    <section className="py-10 min-h-screen">

      <SectionTitle
        title="Certificates"
        subtitle="Professional certifications and technical courses completed across software engineering, programming, and machine learning."
      />

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {certificates.map((certificate, index) => (
          <CertificateCard
            key={index}
            certificate={certificate}
          />
        ))}
      </div>

    </section>
  );
}

export default Certificates;