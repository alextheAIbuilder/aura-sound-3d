"use client";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });

export default function Home() {
  return (
    <main className="bg-aura-black text-white">
      <Navbar />
      {/* Hero */}
      <section className="relative h-screen">
        <Hero3D />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none z-10">
          <h1 className="font-heading text-5xl md:text-7xl tracking-wider text-neon glow-neon">
            FEEL THE SOUND
          </h1>
          <p className="mt-4 text-gray-400 max-w-md text-lg">
            Immersive 3D audio engineered for those who demand perfection.
          </p>
          <button className="pointer-events-auto mt-8 px-8 py-3 bg-aura-neon text-black font-bold rounded-full hover:bg-aura-purple hover:text-white transition-colors">
            Pre-Order Now
          </button>
        </div>
      </section>

      {/* Features */}
      <section id="technology" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="font-heading text-3xl md:text-4xl text-center text-neon mb-16">TECHNOLOGY</h2>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            { title: "Spatial Audio", desc: "360° immersive soundstage powered by custom 50mm drivers.", icon: "🎵" },
            { title: "Active Noise Cancel", desc: "AI-adaptive ANC that learns your environment in real-time.", icon: "🔇" },
            { title: "48hr Battery", desc: "Marathon listening sessions with rapid USB-C charging.", icon: "⚡" },
          ].map((f) => (
            <div key={f.title} className="bg-aura-dark border border-aura-neon/10 rounded-2xl p-8 hover:border-aura-neon/30 transition-colors">
              <span className="text-4xl">{f.icon}</span>
              <h3 className="font-heading text-xl mt-4 mb-2 text-white">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 px-6 bg-aura-dark/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-neon mb-12">REVIEWS</h2>
          <blockquote className="text-2xl text-gray-300 italic">
            &ldquo;The best headphones I&apos;ve ever worn. The neon aesthetic is just a bonus.&rdquo;
          </blockquote>
          <p className="mt-4 text-aura-neon font-semibold">— TechVision Magazine</p>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="py-24 px-6 text-center">
        <h2 className="font-heading text-3xl md:text-5xl text-neon glow-neon mb-6">READY TO LISTEN?</h2>
        <p className="text-gray-400 mb-8 max-w-md mx-auto">Join the waitlist and be the first to experience AURA.</p>
        <div className="flex justify-center gap-3 max-w-md mx-auto">
          <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 bg-aura-dark border border-aura-neon/20 rounded-lg text-white placeholder-gray-600 focus:outline-none focus:border-aura-neon" />
          <button className="px-6 py-3 bg-aura-neon text-black font-bold rounded-lg hover:bg-aura-purple hover:text-white transition-colors">
            Join
          </button>
        </div>
      </section>

      <Footer />
    </main>
  );
}
