import { VideoBackground } from "../components/VideoBackground";

export const Stats = () => {
  const stats = [
    { value: "200+", label: "Sitios lanzados" },
    { value: "98%", label: "Satisfacción del cliente" },
    { value: "3.2x", label: "Más conversiones" },
    { value: "5 días", label: "Entrega promedio" },
  ];

  return (
    <section className="relative w-full py-32 overflow-hidden">
      {/* Background Video (Desaturated) */}
      <div className="absolute inset-0 z-0">
        <VideoBackground 
          src="https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8"
          desaturated
          className="w-full h-full opacity-40"
        />
        <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-black to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="liquid-glass rounded-3xl p-12 md:p-20 border border-white/5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
            {stats.map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/60 font-body font-light text-xs md:text-sm uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
