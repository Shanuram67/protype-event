import { Link } from "react-router-dom";

export default function Events() {
  const cards = [
    {
      title: "Cultural Events",
      desc: "Dance, Music, Drama, Fashion Show and more!",
      path: "/cultural",
    },
    {
      title: "Sports Events",
      desc: "Football, Cricket, Basketball, Athletics, and more!",
      path: "/sports",
    },
  ];

  return (
    <section id="events" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-5 text-center">
        <h2 className="text-3xl font-bold text-primary mb-8">Event Highlights</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {cards.map((event, idx) => (
            <div key={idx} className="bg-accent/20 p-6 rounded-lg shadow-md hover:scale-105 transition">
              <h3 className="text-2xl font-semibold mb-2">{event.title}</h3>
              <p className="mb-4">{event.desc}</p>
              <Link to={event.path} className="inline-block bg-primary text-white px-5 py-2 rounded-lg">
                Explore
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
