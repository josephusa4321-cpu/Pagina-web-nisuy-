export const FeaturesChess = () => {
  return (
    <section className="bg-black py-24 px-8 lg:px-16" id="capabilities">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center md:text-left">
          <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
            Capacidades
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            El Laboratorio en Acción.
          </h2>
        </header>

        {/* Row 1 */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-tight">
              Descubrimiento de Oportunidades de Mercado
            </h3>
            <p className="text-white/60 font-body font-light text-base max-w-md">
              Miramos donde otros no lo hacen. Utilizando ciencia de datos avanzada, identificamos brechas de mercado y oportunidades técnicas que otros pasan por alto.
            </p>
            <button className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium transition-transform hover:scale-105">
              Explorar Investigación
            </button>
          </div>
          <div className="flex-1 w-full">
            <div className="liquid-glass rounded-2xl overflow-hidden border border-white/5 aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bbbda546697c?auto=format&fit=crop&q=80&w=1000" 
                alt="Data analysis" 
                className="w-full h-full object-cover desaturate opacity-80"
              />
            </div>
          </div>
        </div>

        {/* Row 2 */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-16">
          <div className="flex-1 space-y-6">
            <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-tight">
              Validación Técnica Rápida
            </h3>
            <p className="text-white/60 font-body font-light text-base max-w-md">
              Construimos para validar. Nuestro equipo ejecuta experimentos funcionales y rápidos para demostrar la viabilidad técnica y el encaje en el mercado antes de escalar.
            </p>
            <button className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium transition-transform hover:scale-105">
              Nuestro Proceso
            </button>
          </div>
          <div className="flex-1 w-full">
            <div className="liquid-glass rounded-2xl overflow-hidden border border-white/5 aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1000" 
                alt="Technology validation" 
                className="w-full h-full object-cover desaturate opacity-80"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
