import { useState } from "react";

export default function RegisterForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", event: "", file: null });
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.event)
      return setMessage("Please fill all fields!");
    if (!/^[0-9]{10}$/.test(form.phone)) return setMessage("Enter a valid 10-digit phone number!");
    if (!/\S+@\S+\.\S+/.test(form.email)) return setMessage("Enter a valid email!");
    setMessage("🎉 Registration submitted successfully!");
    setForm({ name: "", email: "", phone: "", event: "", file: null });
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-lg mx-auto px-5">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">Register Now</h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 border rounded-lg"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded-lg"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="w-full p-3 border rounded-lg"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <select
            className="w-full p-3 border rounded-lg"
            value={form.event}
            onChange={(e) => setForm({ ...form, event: e.target.value })}
          >
            <option value="">Select Event</option>
            <option value="Cultural">Cultural</option>
            <option value="Sports">Sports</option>
          </select>

          <input type="file" className="w-full p-3 border rounded-lg" onChange={(e) => setForm({ ...form, file: e.target.files[0] })} />

          <button type="submit" className="w-full bg-primary text-white p-3 rounded-lg font-semibold">
            Submit
          </button>

          {message && <p className="text-center text-green-600 font-semibold mt-2">{message}</p>}
        </form>
      </div>
    </section>
  );
}
