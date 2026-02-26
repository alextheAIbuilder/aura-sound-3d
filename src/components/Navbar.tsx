"use client";
import { useState } from "react";

const links = [
  { label: "Products", href: "#products" },
  { label: "Technology", href: "#technology" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-aura-black/80 backdrop-blur-md border-b border-aura-neon/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-heading text-xl tracking-widest text-neon">
          AURA
        </a>
        <div className="hidden md:flex gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-gray-300 hover:text-aura-neon transition-colors">
              {l.label}
            </a>
          ))}
        </div>
        <button className="hidden md:block px-5 py-2 text-sm font-semibold bg-aura-neon text-black rounded-full hover:bg-aura-purple hover:text-white transition-colors">
          Shop Now
        </button>
        <button className="md:hidden text-aura-neon" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-aura-black/95 border-t border-aura-neon/10 px-6 py-4 space-y-3">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="block text-gray-300 hover:text-aura-neon" onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
