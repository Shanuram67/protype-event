export default function Team() {
  const team = [
    { name: "Dr. R. Prakash", role: "Principal – Patron" },
    { name: "Ms. Kavitha R.", role: "Convener" },
    { name: "Mr. Sanjay Kumar", role: "Coordinator" },
  ];

  return (
    <section id="team" className="py-16 bg-accent/10 text-center">
      <h2 className="text-3xl font-bold text-primary mb-8">Patrons & Organizing Team</h2>
      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {team.map((m, i) => (
          <div key={i} className="bg-white p-5 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-primary">{m.name}</h3>
            <p className="text-gray-600">{m.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
