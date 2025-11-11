export default function Schedule() {
  const schedule = [
    { time: "9:00 AM", event: "Inauguration & Opening Ceremony" },
    { time: "10:00 AM – 4:00 PM", event: "Cultural & Sports Events" },
    { time: "5:00 PM", event: "Award Distribution & Closing Ceremony" },
  ];

  return (
    <section id="schedule" className="py-16 bg-accent/10">
      <div className="max-w-5xl mx-auto px-5 text-center">
        <h2 className="text-3xl font-bold text-primary mb-8">Event Schedule</h2>
        <div className="space-y-4">
          {schedule.map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold text-primary">{item.time}</h3>
              <p className="text-gray-700">{item.event}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
