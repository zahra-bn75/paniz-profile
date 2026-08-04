import { useEffect, useRef, useState } from "react";

const useScrollReveal = () => {
  const [show, setShow] = useState(false);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  const[showProjects, setShowProjects] = useState(false);

  const setRef = (element: HTMLElement | null) => {
    if (element && !itemsRef.current.includes(element)) {
      itemsRef.current.push(element);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        if (entry.target.classList.contains("section-title-line")) {
          setShow(true);
        }

        if (entry.target.classList.contains("projects-section")) {
          setShowProjects(true);
        }

        if (entry.target.classList.contains("section-reveal")) {
          entry.target.classList.add("active");
        }

        observer.unobserve(entry.target)
      });
    });

    itemsRef.current.forEach((item, index) => {
      setTimeout(() => {
        if (item) observer.observe(item);
      }, index * 400);
    });

    return () => observer.disconnect();
  }, []);

  return {
    show,
    setRef,
    showProjects
  };
};

export default useScrollReveal;
