import { forwardRef, useEffect, useRef, useState } from "react";
import { FaRegEnvelope } from "react-icons/fa";
import { FaRegMessage } from "react-icons/fa6";
import useContactForm from "../hooks/useContactForm";

const Contact = forwardRef<HTMLElement, {}>((props, ref) => {
  const [show, setShow] = useState(false);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);

  const {
    formData,
    errors,
    isSubmitted,
    handleChange,
    handleSubmit,
  } = useContactForm();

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

        if (
          entry.isIntersecting &&
          entry.target.classList.contains("section-reveal")
        ) {
          entry.target.classList.add("active");
        }
      });
    });

    itemsRef.current.forEach((item, index) => {
      setTimeout(() => {
        if (item) observer.observe(item);
      }, index * 400);
    });

    return observer.disconnect()
  }, []);

  return (
    <section
      data-section="Contact"
      className="flex flex-col gap-4 px-[15px] md:px-[100px] py-[25px] border-t border-[#ffffff14]"
      ref={ref}
    >
      <h2
        ref={setRef}
        className="w-full flex items-center gap-4 md:gap-6 text-lg md:text-2xl font-[550] pb-2 section-reveal section-title-line"
      >
        <span>
          Get In
          <span className="bg-gradient-to-r from-pink-300 to-fuchsia-500 bg-clip-text text-transparent">
            {" "}
            Touch
          </span>
        </span>
        <span
          className={`flex-1 h-[2px] bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-transparent shadow-[0_0_10px_rgba(220,100,255,.3)]
        origin-left duration-700 transition-transform ${show ? "scale-x-100" : "scale-x-0"}`}
        ></span>
      </h2>
      <p
        ref={setRef}
        className="text-sm text-gray-100 md:text-base leading-relaxed mb-2 section-reveal"
      >
        I'm always open to new opportunities and collaborations.
        <br />
        Feel free to reach out!
      </p>
      <form
        ref={setRef}
        onSubmit={handleSubmit}
        className="w-full flex flex-col gap-2 backdrop-blur-md px-6 py-6  border-2 border-violet-500/20
       border-t-0 rounded-xl shadow-[0_0_10px_rgba(139,92,246,.15)] section-reveal"
      >
        <div
          className="w-[95%] h-[2px] absolute overflow-hidden top-0 left-1 bg-gradient-to-r from-fuchsia-500 via-[#8b5cf6] to-transparent rounded-2xl z-50
                  shadow-[0_0_10px_rgba(220,100,255,.3)]"
        ></div>
        <div className="relative w-full">
          <input
            id="email"
            name="email"
            onChange={handleChange}
            value={formData.email ?? ""}
            autoComplete="email"
            className={`w-full bg-[rgba(51,48,48,0.53)] px-4 py-1 rounded-md border-2 border-[#ffffff14] transition-all duration-300 placeholder:text-sm md:placeholder:text-base
            ${(errors.email && isSubmitted) ? " focus:outline-none border-red-500 shadow-[0_0_5px_rgba(239,68,68,.25)]" : " focus:outline-none focus:border-violet-500/20 focus:shadow-[0_0_5px_rgba(139,92,246,.15)]"}`}
            type="email"
            placeholder="Email"
          />
          <FaRegEnvelope
            className={`text-purple-400 text-base md:text-xl absolute top-3 md:top-2 left-14 md:left-16 ${formData.email ? "hidden" : "block"}`}
          />
          <p className={`text-sm text-red-500 duration-500 transition-opacity ${(errors.email && isSubmitted) ? "opacity-100" : "opacity-0"}`}>{errors.email}</p>
        </div>
        <div className="w-full flex flex-col gap-2 md:gap-4 md:flex-row">
          <div className="w-full md:w-3/4 relative">
            <textarea
              id="message"
              name="message"
              onChange={handleChange}
              value={formData.message ?? ""}
              maxLength={500}
              className={`w-full bg-[rgba(51,48,48,0.53)] px-4 py-1 rounded-md border-2 border-[#ffffff14] transition-all duration-300 placeholder:text-sm md:placeholder:text-base
            ${(errors.message && isSubmitted) ? " focus:outline-none border-red-500 shadow-[0_0_5px_rgba(239,68,68,.25)]" : " focus:outline-none focus:border-violet-500/20 focus:shadow-[0_0_5px_rgba(139,92,246,.15)]"}`}
              placeholder="Message"
            />
            <FaRegMessage
              className={`text-purple-400 absolute top-2.5 md:top-2.5 left-20 md:left-24 text-base md:text-xl ${formData.message ? "hidden" : "block"}`}
            />
            <p className={`text-sm text-red-500 duration-500 transition-opacity ${(errors.message && isSubmitted) ? "opacity-100" : "opacity-0"}`}>{errors.message}</p>
          </div>
          <button
            className="h-10 md:h-16 md:flex-1 text-sm md:text-base
 bg-gradient-to-tr from-[#0c5745] via-[#367e5f] to-[#73EC8B] rounded-md px-4 border border-solid 
            border-[#00FF9C] hover:bg-[position:100%_0%] hover:shadow-[#367e5f] hover:shadow-md hover:scale-105 transition-all duration-500"
            type="submit"
          >
            Send Message
          </button>
        </div>
      </form>
    </section>
  );
});

export default Contact;
