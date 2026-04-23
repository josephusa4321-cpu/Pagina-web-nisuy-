import { Database, Beaker, Layout, Globe } from "lucide-react";

export const FeaturesGrid = () => {
  const features = [
    {
      icon: <Database className="h-5 w-5" />,
      title: "Basado en Datos",
      description: "Cada decisión comienza con un análisis de datos riguroso. No adivinamos; calculamos.",
    },
    {
      icon: <Beaker className="h-5 w-5" />,
      title: "Experimentación Primero",
      description: "Validamos hipótesis a través de una experimentación técnica rápida y prototipos funcionales.",
    },
    {
      icon: <Layout className="h-5 w-5" />,
      title: "Excelencia Técnica",
      description: "Nuestra arquitectura de software está construida para el rendimiento, la escalabilidad y la estabilidad a largo plazo.",
    },
    {
      icon: <Globe className="h-5 w-5" />,
      title: "Perspicacia de Mercado",
      description: "La comprensión profunda de las dinámicas del mercado nos permite identificar y ejecutar oportunidades de alto impacto.",
    },
  ];

  return (
    <section className="bg-black py-24 px-8 lg:px-16" id="why-us">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
            Nuestros Pilares
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            La Diferencia Nisui.
          </h2>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, i) => (
            <div 
              key={i}
              className="liquid-glass rounded-2xl p-8 border border-white/5 flex flex-col gap-6 transition-transform hover:-translate-y-2"
            >
              <div className="liquid-glass-strong rounded-full w-12 h-12 flex items-center justify-center text-white">
                {feature.icon}
              </div>
              <div>
                <h4 className="text-xl font-heading italic text-white mb-3">
                  {feature.title}
                </h4>
                <p className="text-white/60 font-body font-light text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

