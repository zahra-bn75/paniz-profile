import { forwardRef } from "react";

const About = forwardRef<HTMLElement, {}>((props, ref) => {
  return (
    <section data-section='About' ref={ref} className="flex flex-col gap-4 py-[40px] border-b border-[#ffffff14]">
      <h2 className="text-2xl font-[550] pb-2 border-b border-[#ffffff14]">About Me</h2>
      <p className="">
        I'm a Computer Engineering student focused on front-end development.
        <br/>
        I have hands-on experience with HTML, CSS, JavaScript, React, Redux, Tailwind CSS, and Next.js.
        I enjoy building clean and responsive user interfaces.
      </p>
      
    </section>
  );
});

export default About;
