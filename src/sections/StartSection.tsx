import { VideoBackground } from "../components/VideoBackground";

export const StartSection = () => {
  return (
    <section className="relative w-full min-h-[600px] flex items-center justify-center overflow-hidden py-24" id="method">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 opacity-60">
        <VideoBackground 
          src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
          className="w-full h-full"
        />
        {/* Gradient fades */}
        <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-8 max-w-4xl">
        <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-6">
          Nuestro Método
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading italic tracking-tight leading-[0.9] text-white mb-6">
          Descubrir. Validar. Ejecutar.
        </h2>
        <p className="text-white/70 font-body font-light text-base md:text-lg mb-10 max-w-2xl">
          Nisui Systems es un laboratorio de experimentación técnica. Transformamos las oportunidades del mercado en realidad técnica mediante una validación rigurosa basada en datos.
        </p>
        <button className="liquid-glass-strong rounded-full px-8 py-3 text-sm font-medium transition-transform hover:scale-105 active:scale-95">
          Ver Trabajo del Laboratorio
        </button>
      </div>
    </section>
  );
};

