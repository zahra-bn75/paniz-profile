import React, { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useActiveSection } from "../Context/NavigationContext";
type Section = {
  name: string;
  ref: React.RefObject<HTMLElement | null>;
};

const useSectionNavigation = (sections: Section[]) => {
  const location = useLocation();
  const { setActiveItem } = useActiveSection();
  const navigate = useNavigate();
  const section = location.state?.scrollTo;
  const isScrolled = useRef(false);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  useEffect(() => {
    if (!section) return;

    isScrolled.current = true;

    const target = sections.find((s) => s.name === section);
    target?.ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    if (target) {
      setActiveItem(target.name);
    }

    const timeOut = setTimeout(() => {
      isScrolled.current = false;
      navigate(location.pathname, { replace: true });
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
          if (sectionData) setActiveItem(sectionData);
        }
      },
      { rootMargin: "-60px 0px -80% 0px", threshold: 0 },
    );

    sections.forEach(section => {
      if(section.ref.current) observer.observe(section.ref.current)
    });

    return ()=> observer.disconnect()
  },[setActiveItem]);
};

export default useSectionNavigation;
