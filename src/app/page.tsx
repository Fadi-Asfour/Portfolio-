import About from "./about/AboutSection";
import Projects from "./projects/Projects";
import Contact from "./components/contactus/ContactUsSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Certificates from "./components/certificates/CertificatesSection";
import SkillsSection from "./components/skills/SkillsSection";
import Experience from "./components/experience/ExperienceSection";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />

      <Experience />
      <SkillsSection />
      {/* Blogs */}
      {/* <Newsletter /> */}
      <Certificates />
      <Contact />
      <Footer />
    </>
  );
}
