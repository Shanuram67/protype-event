export default function Sponsors() {
  const sponsors = ["TechCorp", "Star Bank", "EduSmart", "MegaMart"];
  return (
    <section id="sponsors" className="py-16 bg-white text-center">
      <h2 className="text-3xl font-bold text-primary mb-8">Our Sponsors & Partners</h2>
      <div className="flex flex-wrap justify-center gap-8">
        {sponsors.map((s, i) => (
          <div key={i} className="bg-accent/20 px-6 py-4 rounded-lg shadow-sm font-semibold">
            {s}
          </div>
        ))}
      </div>
    </section>
  );
}
