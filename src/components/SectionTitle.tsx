type SectionTitlProps = {
    title: string;
    highlightedText: string;
    show:boolean;
    setRef : (el: HTMLElement | null) => void;
}

const SectionTitle = ({title, highlightedText, show, setRef}: SectionTitlProps)=>{
    return (
        <h2
        ref={setRef}
        className="w-full flex items-center gap-4 md:gap-6 text-lg md:text-2xl font-[550] pb-2 section-reveal section-title-line"
      >
        <span>
          {title}{" "}
          <span className="bg-gradient-to-r from-pink-300 to-fuchsia-500 bg-clip-text text-transparent">
            {highlightedText}
          </span>
        </span>
        <span
          className={`flex-1 h-[2px] bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-transparent shadow-[0_0_10px_rgba(220,100,255,.3)]
        origin-left duration-700 transition-transform ${show ? "scale-x-100" : "scale-x-0"}`}
        ></span>
      </h2>
    )
}

export default SectionTitle;