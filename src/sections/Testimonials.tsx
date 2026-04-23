export const Testimonials = () => {
  const testimonials = [
    {
      quote: "Una reconstrucción completa en cinco días. El resultado superó todo lo que habíamos pasado meses construyendo antes.",
      author: "Sarah Chen",
      role: "CEO, Luminary",
    },
    {
      quote: "Las conversiones aumentaron 4 veces. No es un error tipográfico. El diseño simplemente funciona diferente cuando se basa en datos reales.",
      author: "Marcus Webb",
      role: "Director de Crecimiento, Arcline",
    },
    {
      quote: "No solo diseñaron nuestro sitio. Definieron nuestra marca. El nivel mundial no alcanza para describirlo.",
      author: "Elena Voss",
      role: "Directora de Marca, Helix",
    },
  ];

  return (
    <section className="bg-black py-24 px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
            Lo que dicen de nosotros
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            No solo lo decimos nosotros.
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="liquid-glass rounded-2xl p-10 border border-white/5 flex flex-col gap-8">
              <p className="text-white/80 font-body font-light text-lg italic leading-relaxed">
                "{t.quote}"
              </p>
              <div>
                <div className="text-white font-body font-medium text-sm">
                  {t.author}
                </div>
                <div className="text-white/50 font-body font-light text-xs">
                  {t.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
