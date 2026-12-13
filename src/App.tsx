import React, { useEffect } from "react";
import Lenis from "lenis";
import "./index.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Experience from "./components/sections/Experience";
import Record from "./components/sections/Record";
import Skills from "./components/sections/Skills";
import Contact from "./components/sections/Contact";
import CustomCursor from "./components/ui/CustomCursor";
import ScrollRail from "./components/ui/ScrollRail";
import { Grain } from "./components/ui/Texture";
import { setLenis } from "./lib/scroll";

const App: React.FC = () => {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // One smooth-scroll implementation for the whole page.
    const lenis = new Lenis({
      duration: reduce ? 0.1 : 1.15,
      smoothWheel: !reduce,
      touchMultiplier: 1.6,
    });
    setLenis(lenis);

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen">
      <Grain />
      <CustomCursor />
      <ScrollRail />

      <Navbar />

      <main id="main" className="canvas-paper">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Record />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default App;
