import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

function Home() {
  const location = useLocation();

  const homeRef = useRef(null);

  useEffect(() => {
    const section = location.state?.scrollTo;
    if (section == "Home") {
      homeRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.state]);

  return (
    <section className="pt-[100px] text-right">
      <div ref={homeRef}>Home</div>
    </section>
  );
}

export default Home;
