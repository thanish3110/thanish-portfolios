import { useEffect } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import ProfessionalAreas from "./components/ProfessionalAreas.jsx";
import Education from "./components/Education.jsx";
import Certifications from "./components/Certifications.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
    useEffect(() => {
    let cancelled = false;
    let timer;

    const scrollToInitialSection = async () => {
      await document.fonts.ready;
      if (cancelled || !window.location.hash) return;

      timer = window.setTimeout(() => {
        const id = decodeURIComponent(
          window.location.hash.slice(1)
        );
        const section = document.getElementById(id);
        if (!section) return;

        window.scrollTo({
          top: Math.max(
            0,
            section.getBoundingClientRect().top +
              window.scrollY -
              84
          ),
          behavior: "instant",
        });
      }, 150);
    };

    scrollToInitialSection();

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);
  
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 22, mass: 0.4 });

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-ink-950 font-sans text-slate-200 antialiased">
      {/* Scroll progress bar */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500"
        aria-hidden="true"
      />

      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <ProfessionalAreas />
        <Education />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </div>
    </MotionConfig>
  );
}
