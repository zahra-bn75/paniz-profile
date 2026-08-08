import { useRef } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import ProjectsSection from "../components/ProjectsSection";
import Contact from "../components/Contact";
import useSectionNavigation from "../hooks/useSectionNavigation";

function Home() {
  const homeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);
  const projectsRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  const sections = [
    { name: "Home", ref: homeRef },
    { name: "About", ref: aboutRef },
    { name: "Skills", ref: skillsRef },
    { name: "Projects", ref: projectsRef },
    { name: "Contact", ref: contactRef },
  ];

  useSectionNavigation(sections);


  return (
    <main className="pt-[60px]">
      <Hero ref={homeRef} contactSectionRef={contactRef}/>
      <section className="px-[15px] md:px-[100px]">
        <About ref={aboutRef} />
        <Skills ref={skillsRef} />
      </section>
      <ProjectsSection ref={projectsRef} />
      <Contact ref={contactRef} />
    </main>
  );
}

export default Home;
