import About from "./about/AboutSection";
import Projects from "./projects/Projects";
import Contact from "./components/contactus/ContactUsSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Certificates from "./components/certificates/CertificatesSection";
import SkillsSection from "./components/skills/SkillsSection";
import Experience from "./components/experience/ExperienceSection";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Experience />
      <SkillsSection />
      <Certificates />
      <Contact />
      <Footer />
    </>
  );
}