"use client";

export default function Press() {
  const publications = [
    "Architectural Digest",
    "ELLE Decor",
    "Vogue Living",
    "Design Anthology",
    "Livingetc",
    "Wallpaper*",
  ];

  return (
    <section id="press" className="relative bg-void py-24 border-t border-border/30 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-8">
        <span className="font-label text-[10px] text-gold tracking-[0.3em] block">
          13 — Recognition
        </span>
      </div>

      {/* Auto scrolling marquee wrapper */}
      <div className="relative w-full flex items-center overflow-hidden h-16 bg-surface border-y border-border/40 select-none">
        <div className="flex gap-16 whitespace-nowrap min-w-full justify-around animate-[marquee_25s_linear_infinite]">
          {/* Double loop array elements to avoid white space gaps */}
          {[...publications, ...publications].map((pub, idx) => (
            <span
              key={idx}
              className="font-display text-xl md:text-2xl text-champagne/40 hover:text-gold transition-colors tracking-widest cursor-pointer px-4"
            >
              {pub}
            </span>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
