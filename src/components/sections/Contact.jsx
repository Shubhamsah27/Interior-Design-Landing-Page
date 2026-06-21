"use client";

import { useState } from "react";
import { Send, MessageSquare } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", desc: "" });
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      setStatus("Please fill in required fields.");
      return;
    }
    setStatus("Thank you. Our principal architect will contact you shortly.");
    setForm({ name: "", email: "", desc: "" });
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-void py-32 px-6 md:px-12 border-t border-border/30 flex items-center"
    >
      {/* Background low-opacity visual atmosphere */}
      <div className="absolute inset-0 bg-cover bg-center opacity-5 pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200')" }} />

      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-16 relative z-10">
        {/* Left Column: Heading */}
        <div className="w-full md:w-1/2 flex flex-col items-start justify-center gap-6">
          <span className="font-label text-[10px] text-gold tracking-[0.3em]">
            14 — Enquire
          </span>
          <h2 className="font-display text-4xl md:text-6xl text-champagne leading-tight font-light max-w-md">
            Begin your spatial project.
          </h2>
          <p className="font-body text-mist text-sm md:text-base leading-relaxed max-w-sm">
            Every extraordinary space begins with a conversation. Reach out to schedule a consultation with our principal team.
          </p>

          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-label text-[10px] tracking-[0.25em] text-void bg-emerald-500 hover:bg-emerald-400 px-8 py-4 rounded-sm transition-colors mt-6 shadow-lg shadow-emerald-950/20"
          >
            <MessageSquare size={16} />
            CHAT ON WHATSAPP
          </a>
        </div>

        {/* Right Column: Minimal Form */}
        <div className="w-full md:w-1/2 bg-surface border border-border/60 p-8 md:p-12 rounded-sm shadow-2xl shadow-void">
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-1">
              <label className="font-label text-[8px] text-mist tracking-widest uppercase">
                Your Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-void border border-border/70 rounded-sm py-3 px-4 text-sm text-champagne focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all"
                placeholder="e.g. Rohan Mehta"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label text-[8px] text-mist tracking-widest uppercase">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-void border border-border/70 rounded-sm py-3 px-4 text-sm text-champagne focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all"
                placeholder="e.g. rohan@email.com"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label text-[8px] text-mist tracking-widest uppercase">
                Tell us about your space
              </label>
              <textarea
                rows={4}
                value={form.desc}
                onChange={(e) => setForm({ ...form, desc: e.target.value })}
                className="w-full bg-void border border-border/70 rounded-sm py-3 px-4 text-sm text-champagne focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30 transition-all resize-none"
                placeholder="Residential villa, office penthouse, luxury materials..."
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-3 w-full font-label text-[10px] tracking-[0.25em] text-void bg-gold hover:bg-gold-light py-4 rounded-sm transition-colors mt-4"
            >
              <Send size={14} />
              SUBMIT ENQUIRY
            </button>

            {status && (
              <span className="font-label text-[9px] tracking-wider text-gold text-center block mt-2">
                {status}
              </span>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
