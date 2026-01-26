import { Link } from "react-router-dom";
import logo from "../assets/logo.jpeg";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#1a1612]/95 border-b border-[#2d2520]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* LEFT: Logo + Name */}
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Santhiya Metals Logo"
            className="w-10 h-10 rounded-full"
          />
          <span className="font-display text-xl text-[#d4af37] font-semibold">
            Santhiya Metals
          </span>
        </div>

        {/* CENTER: Links */}
        <div className="hidden md:flex items-center gap-8 text-[#c9b896]">
          <a href="#products" className="hover:text-[#d4af37] transition">
            Products
          </a>

          {/* ✅ SPECIFICATIONS ADDED */}
          <a href="#specifications" className="hover:text-[#d4af37] transition">
            Specifications
          </a>

          <a href="#contact" className="hover:text-[#d4af37] transition">
            Contact
          </a>
        </div>

        {/* RIGHT: Contact Numbers */}
        <div className="hidden lg:flex flex-col text-right text-sm leading-tight">
          <a
            href="tel:8220459971"
            className="text-[#d4af37] font-semibold hover:underline"
          >
            Senthilkumar V: 8220459971
          </a>
          <a
            href="tel:9443071405"
            className="text-[#d4af37] font-semibold hover:underline"
          >
            C Vairavel: 9443071405
          </a>
        </div>
      </div>
    </nav>
  );
}
