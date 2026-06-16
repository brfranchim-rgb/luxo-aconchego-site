const partners = [
  { name: "IMOBILIÁRIA MEDEIROS", featured: true },
  { name: "Banco Construir" },
  { name: "Studio Arquitetura V&M" },
  { name: "Paisagismo Verdana" },
  { name: "Schindler Elevadores" },
  { name: "Deca Premium" },
  { name: "Portobello Shop" },
  { name: "Lumini Iluminação" },
];

export function PartnersMarquee() {
  // Duplicate the list for seamless loop
  const loop = [...partners, ...partners];

  return (
    <section className="bg-emerald-night border-y border-gold/30 overflow-hidden">
      <div className="py-5 text-center">
        <span className="font-sans text-[0.7rem] tracking-luxury text-gold/90">
          ◆ NOSSOS PARCEIROS ◆
        </span>
      </div>
      <div className="gold-divider opacity-50" />

      <div className="relative py-8 overflow-hidden">
        <div className="flex w-max animate-marquee">
          {loop.map((p, i) => (
            <div key={i} className="flex items-center shrink-0">
              <span
                className={
                  p.featured
                    ? "font-display text-2xl md:text-3xl text-gradient-gold font-bold tracking-[0.18em] px-10"
                    : "font-serif italic text-xl md:text-2xl text-cream/70 tracking-wider px-10"
                }
              >
                {p.name}
              </span>
              <span className="text-gold/60 text-2xl select-none">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
