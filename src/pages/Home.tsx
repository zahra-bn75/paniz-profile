import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";

function Home() {
  const location = useLocation();

  const homeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = location.state?.scrollTo;
    switch (section) {
      case 'Home':
        homeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        break;
      case 'About':
        aboutRef.current?.scrollIntoView({behavior:'smooth', block:"start"})
        break;
      case 'Skills':
        skillsRef.current?.scrollIntoView({behavior:'smooth', block:'start'})
        break;
    }
  }, [location.state]);

  return (
    <section className="pt-[60px]">
      <Hero ref={homeRef}/>
      <section className="px-[100px]">
        <About ref={aboutRef}/>
        <Skills ref={skillsRef}/>
      </section>
    </section>
  );
}

export default Home;
