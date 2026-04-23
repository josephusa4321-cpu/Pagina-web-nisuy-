import { motion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { BlurText } from "../components/BlurText";
import { GlitchButton } from "../components/GlitchButton";

export const Hero = () => {
  const founders = ["Sebastián", "Josep"];

  return (
    <section className="relative overflow-visible h-[1000px] flex flex-col items-center">
      {/* Background Video */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/5" />
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-[300px] bg-gradient-to-t from-black to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center pt-[150px] px-8 max-w-7xl mx-auto w-full">
        {/* Badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="liquid-glass rounded-full px-1 py-1 flex items-center gap-3 mb-8 pr-4"
        >
          <span className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold">NISUI</span>
          <span className="text-white/90 text-xs font-body font-light">Laboratorio de Experimentación Técnica</span>
        </motion.div>

        {/* Heading */}
        <div className="flex flex-col items-center mb-8">
          <BlurText 
            text="Nuestro impacto no está en las ganancias" 
            className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-foreground leading-[0.8] tracking-[-4px]"
            delay={100}
          />
          <BlurText 
            text="— está en la mejora." 
            className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-foreground leading-[0.8] tracking-[-4px] mt-4"
            delay={300}
          />
        </div>

        {/* Subtext */}
        <motion.p
          initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-sm md:text-base text-white font-body font-light leading-tight max-w-md mb-12"
        >
          Descubriendo, validando y ejecutando oportunidades en el mercado tecnológico mediante métodos rigurosos basados en datos. Fundado por {founders.join(" y ")}.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-wrap justify-center items-center gap-6"
        >
          <GlitchButton>
            Comenzar
          </GlitchButton>
          <button className="flex items-center gap-2 text-sm font-medium text-white transition-opacity hover:opacity-70">
            <div className="bg-white rounded-full p-1.5">
              <Play className="h-3 w-3 text-black fill-current" />
            </div>
            El Método
          </button>
        </motion.div>

        {/* Lab Stats / Info */}
        <div className="mt-auto pb-8 pt-16 w-full">
           <div className="flex flex-col items-center gap-8">
              <div className="liquid-glass rounded-full px-4 py-1.5 text-[10px] uppercase tracking-widest text-white/40 font-medium">
                Áreas de Investigación
              </div>
              <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16">
                {["Ciencia de Datos", "Arquitectura de Software", "Automatización IA", "Descubrimiento de Mercado"].map(area => (
                  <span key={area} className="text-xl md:text-2xl font-heading italic text-white/60 hover:text-white transition-colors cursor-default">
                    {area}
                  </span>
                ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

