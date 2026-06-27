import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <a
          href="#home"
          className="text-3xl font-bold text-cyan-400 cursor-pointer"
        >
          🌍 TravelNova
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-white">

          <a
            href="#home"
            className="hover:text-cyan-400 transition"
          >
            Home
          </a>

          <a
            href="#trips"
            className="hover:text-cyan-400 transition"
          >
            Trips
          </a>

          <a
            href="#about"
            className="hover:text-cyan-400 transition"
          >
            About
          </a>

          <a
            href="#contact"
            className="hover:text-cyan-400 transition"
          >
            Contact
          </a>

        </div>

        {/* Login */}
        <button className="hidden md:block bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-xl text-white transition">
          Login
        </button>

        {/* Mobile Icon */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-white text-2xl"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-slate-900/95 backdrop-blur-xl px-6 py-6 flex flex-col gap-5 text-white">

          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>

          <a href="#trips" onClick={() => setMenuOpen(false)}>
            Trips
          </a>

          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>

          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>

          <button className="bg-cyan-500 py-3 rounded-xl">
            Login
          </button>

        </div>
      )}
    </nav>
  );
}

export default Navbar;