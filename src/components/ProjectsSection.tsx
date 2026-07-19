import useEmblaCarousel from "embla-carousel-react";
import { forwardRef, useEffect, useRef, useState } from "react";
import { FiExternalLink } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const ProjectsSection = forwardRef<HTMLElement, {}>((props, ref) => {
  const projects = [
    {
      id: 1,
      title: "Project one",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 2,
      title: "Project two",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 3,
      title: "Project Three",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 4,
      title: "Project four",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 5,
      title: "Project five",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 6,
      title: "Project six",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
  ];
  const groups = [];
  const [projectsPerSlide, setProjectsPerSlide] = useState(3);
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  const [emblaRef, emblaApi] = useEmblaCarousel();
  const [selectedIndex, setSelectedIndex] = useState(0);

  for (let i = 0; i < projects.length; i += projectsPerSlide) {
    groups.push(projects.slice(i, i + projectsPerSlide));
  }

  const setRef = (element: HTMLElement | null) => {
    if (element && !itemsRef.current.includes(element)) {
      itemsRef.current.push(element);
    }
  };

  const handleButtonClick = () => {
    navigate("/projects");
  };

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (
          entry.isIntersecting &&
          entry.target.classList.contains("section-title-line")
        ) {
          setShow(true);
        }

        if (
          entry.isIntersecting &&
          entry.target.classList.contains("slide-box")
        ) {
          entry.target.classList.add("slide-reveal");
        } 

        if(entry.isIntersecting &&
          entry.target.classList.contains("section-reveal")) {
          entry.target.classList.add("active");
        }
      });
    });

    itemsRef.current.forEach((item, index) => {
      setTimeout(() => {
        if (item) observer.observe(item);
      }, index * 400);
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setSelectedIndex(0);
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

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => emblaApi.off("select", onSelect);
  }, [emblaApi, groups.length]);

  return (
    <section
      data-section="Projects"
      className="flex flex-col gap-4 px-[15px] md:px-[100px] py-[25px]"
      ref={ref}
    >
      <h2
        ref={setRef}
        className="w-full flex items-center gap-4 md:gap-6 text-lg md:text-2xl font-[550] section-reveal section-title-line"
      >
        <span>
          My
          <span className="bg-gradient-to-r from-pink-300 to-fuchsia-500 bg-clip-text text-transparent">
            {" "}
            Projects
          </span>
        </span>
        <span
          className={`flex-1 h-[2px] bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-transparent shadow-[0_0_10px_rgba(220,100,255,.3)]
        origin-left duration-700 transition-transform ${show ? "scale-x-100" : "scale-x-0"}`}
        ></span>
      </h2>
      <p
        ref={setRef}
        className="text-gray-100 text-sm md:text-base leading-relaxed section-reveal"
      >
        Here are some of the projects i've worked on.
        <br />
        Each one helped me grow and sharpen my skills
      </p>
      <section className="my-4">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {groups.map((group, index) => (
              <div
                ref={setRef}
                key={index}
                className={`slide-box basis-full shrink-0 grow-0 opacity-0`}
              >
                <div className="flex justify-center gap-4 p-5">
                  {group.map((project, index) => (
                    <div
                      key={project.id}
                      ref={setRef}
                      style={{ animationDelay: `${(index + 1) * 800}ms` }}
                      className="flex-1 max-w-sm min-w-0 shrink-0 relative flex flex-col justify-between items-start bg-slate-900/60 
                      backdrop-blur-md px-4 py-4 border-2 border-violet-500/20 border-t-0 rounded-xl shadow-[0_0_10px_rgba(139,92,246,.15)]
                      transition-transform duration-500 hover:scale-105"
                    >
                      <div
                        className="w-[95%] h-[2px] absolute overflow-hidden top-0 left-1 bg-gradient-to-r from-fuchsia-500 via-[#8b5cf6] to-transparent rounded-2xl z-50
                  shadow-[0_0_10px_rgba(220,100,255,.3)]"
                      ></div>
                      <article className="h-full flex flex-col">
                        <img
                          className="border-2 border-[#8b5cf6] border-b-0 shadow-[0_0_20px_rgba(139,92,246,.15)] rounded-xl"
                          alt=""
                          src={project.image}
                        />
                        <div className="flex flex-col gap-2 pt-2">
                          <h5 className="text-lg md:text-xl font-[550]">
                            {project.title}
                          </h5>
                          <p className="text-gray-100 text-sm font-[250] md:text-base leading-relaxed">
                            {project.description}
                          </p>
                          <div className="flex items-center gap-1">
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noreferrer"
                              className="flex justify-start items-center bg-emerald-950/50 text-xs md:text-sm px-2 md:px-6 py-2 border border-emerald-400/70 rounded-l-lg
                        shadow-[0_0_15px_rgba(16,185,129,.15)] transition-transform duration-500 shrink-0 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:scale-105 hover:-translate-y-2"
                            >
                              Live Demo
                              <FiExternalLink className="text-green-500 shrink-0" />
                            </a>
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer"
                              className="bg-slate-900/70 text-sm md:text-md text-end px-6 py-2 border border-white/15 rounded-r-lg transition-transform duration-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:scale-105"
                            >
                              Code
                            </a>
                          </div>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-row justify-center items-center gap-4 ">
          {groups.map((_, index) => (
            <button
              onClick={() => emblaApi?.scrollTo(index)}
              key={index}
              className={`${selectedIndex === index ? "text-violet-500 shadow-transparent shadow-[0_0_12px_rgba(168,85,247,0.6)]" : "text-white/10"}`}
            >
              ●
            </button>
          ))}
        </div>
      </section>
      <button
        ref={setRef}
        onClick={handleButtonClick}
        className="self-center bg-gradient-to-r from-[#362a36] via-[#523552] to-[#634568] border-2 border-[#716074] rounded-md mt-2 px-6 py-1
        bg-[length:200%_200%] bg-[position:0%_100%] hover:bg-[position:100%_0%] hover:shadow-[#716074] hover:shadow-md hover:scale-105 transition-all duration-500 section-reveal"
      >
        See All Projects
      </button>
    </section>
  );
});

export default ProjectsSection;
