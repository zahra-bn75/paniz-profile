import { forwardRef, useEffect, useRef, useState } from "react";
import { FaGraduationCap, FaLaptopCode, FaReact } from "react-icons/fa6";

const About = forwardRef<HTMLElement, {}>((props, ref) => {
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  let [show, setShow] = useState(false);

  const setRef = (element: HTMLElement | null) => {
    if (element && !itemsRef.current.includes(element)) {
      itemsRef.current.push(element);
    }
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
        if (entry.isIntersecting) entry.target.classList.add("active")
      });
    });

    itemsRef.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return ()=> observer.disconnect();
  }, []);

  return (
    <section
      data-section="About"
      ref={ref}
      className="flex flex-col gap-4 py-[15px] md:py-[40px]"
    >
      <h2
        ref={setRef}
        className="w-full flex items-center gap-4 md:gap-6 text-lg md:text-2xl font-[550] pb-2 section-reveal section-title-line"
      >
        <span>
          About{" "}
          <span className="bg-gradient-to-r from-pink-300 to-fuchsia-500 bg-clip-text text-transparent">
            Me
          </span>
        </span>
        <span
          className={`flex-1 h-[2px] bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-transparent shadow-[0_0_10px_rgba(220,100,255,.3)]
        origin-left duration-700 transition-transform ${show ? "scale-x-100" : "scale-x-0"}`}
        ></span>
      </h2>
      <section className="flex flex-col md:flex-row gap-6 md:gap-2 lg:gap-20 items-center">
        <p
          ref={setRef}
          className="text-gray-100 text-sm md:text-base leading-relaxed section-reveal "
        >
          I'm a Computer Engineering student focused on front-end development.
          <br />I have hands-on experience with HTML, CSS, JavaScript,{" "}
          <span className="text-[#ABE7B2]">React</span>,{" "}
          <span className="text-[#F875AA]">Redux</span>, Tailwind CSS, and{" "}
          <span className="text-[#89B4FA]">Next.js</span>.
          <br />I enjoy building clean and responsive user interfaces.
        </p>
        <section ref={setRef} className=" flex flex-col bg-[rgba(51,48,48,0.53)] backdrop-blur-md px-4 lg:px-6 py-2 lg:py-4 border-2 border-[#ffffff14] rounded-md shadow-[0_0_5px_rgba(220,100,255,.3)] section-reveal ">
          <div className="flex gap-1 items-center p-1 lg:p-2 border-b border-[#ffffff14]">
            <FaGraduationCap className=" text-xl text-[#C084FC]" />
            <span className="text-sm xl:text-base text-nowrap font-[400] text-gray-100">Student</span>
          </div>
          <div className="flex gap-1 items-center p-1 lg:p-2 border-b border-[#ffffff14]">
            <FaReact className="text-xl text-[#38BdF8]" />
            <span className="text-sm xl:text-base text-nowrap font-[400] text-gray-100">React Dev</span>
          </div>
          <div className="flex gap-1 items-center p-1 lg:p-2">
            <FaLaptopCode className="text-2xl text-[#A5B4FC]" />
            <span className="text-sm xl:text-base text-nowrap font-[400] text-gray-100">Front-End</span>
          </div>
        </section>
      </section>
    </section>
  );
});

export default About;
