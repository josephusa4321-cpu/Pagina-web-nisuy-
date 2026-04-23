import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BlurText } from "../components/BlurText";

const projects = [
  {
    title: "LUPA",
    category: "Experimentación Técnica",
    description: "Una herramienta especializada para el descubrimiento de oportunidades de mercado a través de una validación de datos rigurosa y experimentación técnica.",
    image: "https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=1000",
    tags: ["Ciencia de Datos", "Python", "Análisis de Mercado"]
  },
  {
    title: "Chatbot IA",
    category: "Automatización Inteligente",
    description: "IA conversacional de nivel empresarial diseñada para automatizar interacciones complejas con clientes y flujos de trabajo internos.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
    tags: ["LLM", "RAG", "Node.js"]
  },
  {
    title: "MCM CRM",
    category: "Arquitectura de Software",
    description: "Un sistema de gestión de relaciones personalizado y optimizado para equipos de ventas de alto rendimiento y seguimiento detallado de datos.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
    tags: ["Fullstack", "PostgreSQL", "React"]
  }
];

export const Portfolio = () => {
  return (
    <section className="py-32 px-8 bg-black relative overflow-hidden" id="portfolio">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 text-center">
          <BlurText 
            text="Experimentos Seleccionados" 
            className="text-5xl md:text-6xl font-heading italic text-white mb-6"
            delay={100}
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white/60 font-body max-w-xl mx-auto"
          >
            Un vistazo a los resultados de nuestro laboratorio, donde la ciencia de datos se une a la ingeniería de software para resolver desafíos reales del mercado.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="liquid-glass rounded-3xl overflow-hidden group hover:scale-[1.02] transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 desaturate group-hover:desaturate-0"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="absolute top-4 left-4">
                  <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-3xl font-heading italic text-white">{project.title}</h3>
                  <button className="text-white/40 group-hover:text-white transition-colors">
                    <ArrowUpRight className="h-6 w-6" />
                  </button>
                </div>
                <p className="text-white/60 font-body text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-body text-white/40 border border-white/10 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
