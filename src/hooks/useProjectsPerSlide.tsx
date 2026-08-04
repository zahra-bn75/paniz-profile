import { useEffect, useState } from "react";

const useProjectsPerSlide = () => {
  const [projectsPerSlide, setProjectsPerSlide] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setProjectsPerSlide(3);
      } else if (window.innerWidth >= 768) {
        setProjectsPerSlide(2);
      } else {
        setProjectsPerSlide(1);
      }
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return projectsPerSlide;
};

export default useProjectsPerSlide;