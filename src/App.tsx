import { Navbar } from "./sections/Navbar";
import { Hero } from "./sections/Hero";
import { StartSection } from "./sections/StartSection";
import { FeaturesChess } from "./sections/FeaturesChess";
import { FeaturesGrid } from "./sections/FeaturesGrid";
import { Portfolio } from "./sections/Portfolio";
import { Stats } from "./sections/Stats";
import { Testimonials } from "./sections/Testimonials";
import { CtaFooter } from "./sections/CtaFooter";

function App() {
  return (
    <div className="bg-black min-h-screen selection:bg-white selection:text-black">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <div className="bg-black">
          <StartSection />
          <FeaturesChess />
          <FeaturesGrid />
          <Portfolio />
          <Stats />
          <Testimonials />
          <CtaFooter />
        </div>
      </main>
    </div>
  );
}

export default App;

