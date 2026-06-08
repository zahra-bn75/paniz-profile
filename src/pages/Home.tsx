import { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import ProjectsSection from "../components/ProjectsSection";
import Contact from "../components/Contact";
import { useActiveSection } from "../Context/NavigationContext";

function Home() {
  const {activeItem, setActiveItem } = useActiveSection();
  const location = useLocation();
  let isScrolled = useRef(false);
  const navigate = useNavigate();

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

  const section = location.state?.scrollTo;

  useEffect(()=>{
    if("scrollRestoration" in window.history){
      window.history.scrollRestoration = 'manual'
    }

    window.scrollTo(0,0)
  },[])
  
  useEffect(() => {
    if (!section) return;

    isScrolled.current = true;

    const target = sections.find((s) => s.name === section);

    target?.ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if(target){
      setActiveItem(target?.name)
    }

    const timeOut = setTimeout(() => {
      isScrolled.current = false;
      navigate(location.pathname,{replace:true})
    }, 700);
    
    return () => clearTimeout(timeOut);
  }, [section]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrolled.current) return;
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top),
          )[0];

        if (visibleSection) {
          const sectionData =
            visibleSection.target.getAttribute("data-section");

          if (sectionData) {
            setActiveItem(sectionData);
          }
        }
      },
      { rootMargin: "-60px 0px -80% 0px", threshold: 0 },
    );

    sections.forEach((section) => {
      if (section.ref.current) {
        observer.observe(section.ref.current);
      }
    });

    return () => observer.disconnect();
  }, [setActiveItem]);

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
