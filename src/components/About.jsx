export default function About() {
  return (
    <section id="about" className="py-16 bg-accent/10">
      <div className="max-w-6xl mx-auto px-5 text-center">
        <h2 className="text-3xl font-bold text-primary mb-8">About VIBRANCE 2K26</h2>

        <p className="mb-5 text-gray-700">
          Vibrance 2K26 is a National-Level Inter-Collegiate Fest celebrating talent, innovation and collaboration.  
          It brings together students from across India to participate in cultural and sports events under one roof.
        </p>

        <div className="grid md:grid-cols-4 gap-6 mt-10">
          {[
            { title: "Vision", text: "To create a national platform for showcasing creative and athletic excellence." },
            { title: "Mission", text: "To inspire youth to express their potential through festive competition and fun." },
            { title: "Objective", text: "Encourage inter-college unity, leadership, and innovation." },
            { title: "Benefits", text: "Networking, exposure, and recognition with exciting rewards." },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-5 shadow-md rounded-lg border-t-4 border-primary">
              <h3 className="text-xl font-semibold mb-2 text-primary">{item.title}</h3>
              <p className="text-gray-600">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <img src="/memory-collage.jpg" alt="Memories" className="mx-auto rounded-lg shadow-md w-full md:w-2/3" />
        </div>
      </div>
    </section>
  );
}
