import { ArrowUpRight } from "lucide-react";

export const Navbar = () => {
  const navLinks = [
    { name: "Inicio", href: "#" },
    { name: "Capacidades", href: "#capabilities" },
    { name: "Por qué Nisui", href: "#why-us" },
    { name: "Portafolio", href: "#portfolio" }
  ];

  return (
    <nav className="fixed top-4 left-0 right-0 z-50 flex items-center justify-between px-8 lg:px-16 py-3">
      {/* Logo */}
      <div className="flex items-center">
        <div className="h-12 w-12 bg-white/10 rounded-full flex items-center justify-center overflow-hidden liquid-glass border border-white/20">
          <span className="text-white text-sm font-bold italic tracking-tighter">N</span>
        </div>
        <span className="ml-3 text-white font-heading italic text-xl tracking-tight hidden sm:inline-block">Nisui Systems</span>
      </div>

      {/* Center Nav */}
      <div className="hidden md:flex items-center gap-1 liquid-glass rounded-full px-1.5 py-1">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="px-3 py-2 text-sm font-medium text-foreground/90 font-body transition-colors hover:text-white"
          >
            {link.name}
          </a>
        ))}
        <button className="flex items-center gap-1 bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-medium ml-2 transition-transform hover:scale-105 active:scale-95">
          Comenzar
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>

      {/* Right - Mobile Trigger (Simple) */}
      <div className="md:hidden">
         <button className="bg-white text-black rounded-full px-4 py-1.5 text-sm font-medium">
           Menú
         </button>
      </div>
    </nav>
  );
};

