import React, { useEffect, useRef, useState } from "react";
import { FiExternalLink } from "react-icons/fi";

function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "Project one",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
      category: "React",
      technologies: ["React", "TypeScript", "Tailwind CSS"],
    },
    {
      id: 2,
      title: "Project two",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
      category: "React",
      technologies: ["React", "JavaScript", "CSS"],
    },
    {
      id: 3,
      title: "Project Three",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
      category: "Next.js",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      id: 4,
      title: "Project four",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
      category: "JavaScript",
      technologies: ["JavaScript", "CSS"],
    },
    {
      id: 5,
      title: "Project five",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
      category: "Next.js",
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    },
    {
      id: 6,
      title: "Project six",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
      category: "React",
      technologies: ["React", "JavaScript", "CSS"],
    },
  ];

  const itemsRef = useRef<(HTMLElement|null)[]>([])

  const [selectedFilter, setSelectedFilter] = useState("All");
  const filters = ["All", "React", "JavaScript", "Next.js"];
  const filteredProjects =
    selectedFilter === "All"
      ? projects
      : projects.filter((p) => p.category === selectedFilter);

  const getTechnologyColor = (color: string) => {
    switch (color) {
      case "React":
        return "bg-sky-500/15 text-sky-400 border-sky-500/30";
      case "Next.js":
        return "bg-white/10 text-white border-white/20";
      case "JavaScript":
        return "bg-yellow-500/15 text-yellow-300 border-yellow-300";
      case "TypeScript":
        return "bg-blue-600/15 text-blue-400 border-blue-600/30";
      case "Tailwind CSS":
        return "bg-cyan-500/15 text-cyan-400 border-cyan-500/30";
      case "CSS":
        return "bg-blue-500/15 text-blue-300 border-blue-500/30";
      case "HTML":
        return "bg-orange-500/15 text-orange-400 border-orange-500/30";
      case "Git":
        return "bg-orange-600/15 text-orange-400 border-orange-600/30";
      case "Bootstrap":
        return "bg-violet-600/15 text-violet-300 border-violet-600/30";
      default:
        return "bg-gray-700 text-gray-200 border-gray-600";
    }
  };
  const setRef=(element:HTMLElement | null)=>{
    if(!itemsRef.current.includes(element) && element){
      itemsRef.current.push(element)
    }
  }

  useEffect(()=>{
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add('active')
        }
      });
    })

    itemsRef.current.forEach((item,index) => {
      setTimeout(() => {
        if(item) observer.observe(item)
      }, index*400);
    });
  },[])

  return (
    <section className="w-full flex flex-col justify-center items-center">
      <div className="w-full flex flex-col gap-4 justify-center items-center px-[5px] md:px-[95px] pt-[85px] md:pt-[105px] pb-[25px] border-b border-[#ffffff14]">
        <h1 ref={setRef} className="text-3xl md:text-4xl lg:text-5xl font-[650] section-reveal">
          <span className="text-[#ABE7B2]">My</span> Projects
        </h1>
        <p ref={setRef} className="text-center text-gray-100 text-sm md:text-base leading-relaxed section-reveal">
          A collection of projects showcasing my frontend development skills
        </p>
        <div ref={setRef} className="flex md:hidden flex-col gap-2 justify-cneter text-sm items-center mt-4 section-reveal">
          <button
            onClick={() => setSelectedFilter("All")}
            className={`w-full bg-[rgba(54,54,70,0.51)] px-8 py-1 border-2 border-[#ffffff14] rounded-md
          hover:bg-[rgba(70,70,95,0.65)] hover:border-[#ffffff30] hover:shadow-[rgba(0,0,0,0.35)] hover:shadow-md hover:scale-105
          ${selectedFilter === "All" ? "bg-gradient-to-tr from-[#0c5745] via-[#367e5f] to-[#73EC8B] border border-solid border-[#00FF9C]" : ""} transition-all duration-500`}
          >
            All
          </button>
          <div className="flex flex-row gap-2">
            {filters.slice(1).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`bg-[rgba(54,54,70,0.51)] px-2 py-1 border-2 border-[#ffffff14] rounded-md
          hover:bg-[rgba(70,70,95,0.65)] hover:border-[#ffffff30] hover:shadow-[rgba(0,0,0,0.35)] hover:shadow-md hover:scale-105 transition-all duration-500
          ${selectedFilter === filter ? "bg-gradient-to-tr from-[#0c5745] via-[#367e5f] to-[#73EC8B] border border-solid border-[#00FF9C]" : ""}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div ref={setRef} className="hidden md:flex flex-row justify-cneter text-md items-center mt-2 section-reveal">
          {filters.map((filter, index) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`bg-[rgba(54,54,70,0.51)] px-6 py-2 border-2 border-[#ffffff14]
              ${index === 0 ? "rounded-l-lg" : index === filters.length - 1 ? "rounded-r-lg" : ""}
              ${selectedFilter === filter ? "bg-gradient-to-tr from-[#0c5745] via-[#367e5f] to-[#73EC8B] border border-solid border-[#00FF9C]" : ""}
          hover:bg-[rgba(70,70,95,0.65)] hover:border-[#ffffff30] hover:shadow-[rgba(0,0,0,0.35)] hover:shadow-md hover:scale-105 transition-all duration-500`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-[40px] px-[15px] md:px-[100px]">
        {filteredProjects.map((project) => (
          <div
            ref={setRef}
            key={project.id}
            className="flex-1 max-w-sm min-w-0 shrink-0 relative flex flex-col justify-between items-start bg-slate-900/60 
                              backdrop-blur-md px-4 py-4 border-2 border-violet-500/20 border-t-0 rounded-xl shadow-[0_0_10px_rgba(139,92,246,.15)]
                              transition-transform duration-500 hover:scale-105 section-reveal"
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
              <div className="h-full flex flex-col justify-between pt-2">
                <div className="flex flex-col gap-2">
                  <h5 className="text-lg md:text-xl font-[550]">
                    {project.title}
                  </h5>
                  <p className="text-gray-100 text-sm font-[250] md:text-base leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="flex flex-col gap-3 mt-6">
                  <div className="flex flex-wrap justify-start gap-1 items-start">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className={`text-sm p-2 border rounded-md ${getTechnologyColor(technology)}`}
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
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
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsPage;
