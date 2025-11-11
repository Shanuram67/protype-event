import data from "../data/culturalEvents";

export default function CulturalEvents() {
  return (
    <section className="py-16 bg-white text-center">
      <h2 className="text-3xl font-bold text-primary mb-8">Cultural Events</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-5">
        {data.map((item, i) => (
          <div key={i} className="bg-accent/20 p-5 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-primary">{item.name}</h3>
            <p className="text-gray-700">{item.desc}</p>
            <p className="mt-2 font-bold">{item.prize}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
