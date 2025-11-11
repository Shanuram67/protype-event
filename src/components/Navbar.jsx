import { Link } from "react-router-dom";
import { useState } from "react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-10 h-10" />
          <span className="text-xl font-bold">VIBRANCE 2K26</span>
        </Link>

        <div className="hidden md:flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/cultural">Cultural</Link>
          <Link to="/sports">Sports</Link>
          <Link to="/register" className="bg-accent text-black px-3 py-1 rounded-lg font-semibold">
            Register
          </Link>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden">
          ☰
        </button>
      </div>

      {open && (
        <div className="md:hidden flex flex-col bg-primary text-center pb-3">
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/cultural" onClick={() => setOpen(false)}>Cultural</Link>
          <Link to="/sports" onClick={() => setOpen(false)}>Sports</Link>
          <Link to="/register" onClick={() => setOpen(false)}>Register</Link>
        </div>
      )}
    </nav>
  );
}
