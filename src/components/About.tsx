import { forwardRef } from "react";
import { SiCss3, SiGit, SiHtml5, SiJavascript, SiReact } from "react-icons/si";

const About = forwardRef<HTMLElement, {}>((props, ref) => {
  return (
    <section ref={ref} className="flex flex-col gap-4 py-[55px] border-b border-[#ffffff14]">
      <h2 className="text-2xl font-[550] pb-2 border-b border-[#ffffff14]">About Me</h2>
      <p className="pb-6 border-b border-[#ffffff14]">
        I'm a Computer Engineering student focused on front-end development.
        <br/>
        I have hands-on experience with HTML, CSS, JavaScript, React, Redux, Tailwind CSS, and Next.js.
        I enjoy building clean and responsive user interfaces.
      </p>
      
    </section>
  );
});

export default About;
