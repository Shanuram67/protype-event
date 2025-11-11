export default function Hero() {
  return (
    <section className="relative h-[90vh] flex items-center justify-center text-center text-white">
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        src="/bg.mp4"
      ></video>

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold">VIBRANCE 2K26</h1>
        <p className="text-lg mt-3">National Level Intercollegiate Fest</p>
        <p className="mt-2 text-accent text-xl font-semibold">08 - 01 - 2026</p>
        <a href="/register" className="inline-block mt-5 bg-accent text-black px-6 py-2 rounded-lg font-semibold">
          Register Now
        </a>
      </div>
    </section>
  );
}
