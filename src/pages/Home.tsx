import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import Hero from "../components/Hero";

function Home() {
  const location = useLocation();

  const homeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = location.state?.scrollTo;
    if (section == "Home") {
      homeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.state]);

  return (
    <section className="pt-[60px]">
      <Hero ref={homeRef}/>
    </section>
  );
}

export default Home;
