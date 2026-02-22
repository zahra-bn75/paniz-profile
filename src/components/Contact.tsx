import { forwardRef } from "react";

const Contact = forwardRef<HTMLElement, {}>((props, ref) => {
  return (
    <section data-section='Contact' className="flex flex-col gap-2 px-[100px] py-[25px] border-t border-[#ffffff14]" ref={ref}>
      <h2  className="text-2xl font-[550]">Get In Touch</h2>
      <form className="w-full flex flex-col gap-2">
        <input className="w-3/4 bg-[rgba(51,48,48,0.53)] border-2 border-[#ffffff14] px-4 py-1 rounded-md" type="email" placeholder="Email" />
        <div className="w-3/4 flex gap-4">
            <textarea  className="w-3/4 bg-[rgba(51,48,48,0.53)] border-2 border-[#ffffff14] px-4 py-1 rounded-md" placeholder="Message"/>
            <button className="w-1/4 bg-gradient-to-tr from-[#0c5745] via-[#367e5f] to-[#73EC8B] rounded-md px-4 border border-solid border-[#00FF9C]" type="submit">Send Message</button>
        </div>
      </form>
    </section>
  );
});

export default Contact;
