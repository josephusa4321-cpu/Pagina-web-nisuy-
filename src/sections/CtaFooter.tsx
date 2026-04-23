import { VideoBackground } from "../components/VideoBackground";
import { GlitchButton } from "../components/GlitchButton";

export const CtaFooter = () => {
  return (
    <footer className="relative w-full overflow-hidden pt-32 pb-12" id="contact">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 opacity-40">
        <VideoBackground 
          src="https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8"
          className="w-full h-full"
        />
        <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center px-8 max-w-7xl mx-auto">
        {/* CTA Content */}
        <div className="text-center max-w-4xl mb-32">
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white leading-[0.85] tracking-tighter mb-8">
            ¿Listo para experimentar?
          </h2>
          <p className="text-white/70 font-body font-light text-base md:text-lg mb-12 max-w-2xl mx-auto">
            Descubramos juntos la próxima oportunidad técnica. Ya sea ciencia de datos, software a medida o automatización con IA, nuestro laboratorio está listo.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6">
            <GlitchButton>
              Contactar al Laboratorio
            </GlitchButton>
            <button className="bg-white text-black rounded-full px-8 py-4 text-sm font-medium transition-transform hover:scale-105 active:scale-95">
              Nuestra Metodología
            </button>
          </div>
        </div>

        {/* Footer Bar */}
        <div className="w-full pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-white/40 text-xs font-body font-light">
            &copy; {new Date().getFullYear()} Nisui Systems. Todos los derechos reservados.
          </div>
          <div className="flex gap-8">
            {["Identidad", "Privacidad", "Términos"].map(link => (
              <a key={link} href="#" className="text-white/40 text-xs font-body font-light hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

