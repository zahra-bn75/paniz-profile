import { forwardRef} from "react";
import { FaGraduationCap, FaLaptopCode, FaReact } from "react-icons/fa6";
import useScrollReveal from "../hooks/useScrollReveal";
import SectionTitle from "./SectionTitle";

const About = forwardRef<HTMLElement, {}>((_, ref) => {
  const {show, setRef} = useScrollReveal()


  return (
    <section
      data-section="About"
      ref={ref}
      className="flex flex-col gap-4 py-[15px] md:py-[40px]"
    >
      <SectionTitle title="About" highlightedText="Me" show={show} setRef={setRef}/>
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
