import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navItem = ["Home", "About", "Skills", "Projects", "Contact"];
  const navigate = useNavigate();
  let [isMenuOpen, setIsMenuOpen] = useState(false);
  let [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width:768px)");

    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        setIsMenuOpen(false);
      }
    };

    if (mediaQuery.matches) {
      setIsMenuOpen(false);
    }

    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const goToSection = (Section: string) => {
    navigate("/", { state: { scrollTo: Section } });
  };

  const toggleMenu = () => {
    if (isMenuOpen) {
      setIsClosing(true);

      setTimeout(() => {
        setIsClosing(false);
        setIsMenuOpen(false);
      }, 300);
    } else {
      setIsMenuOpen(true);
    }
  };

  const handleItemClick = (section: string) => {
    goToSection(section);
    if (isMenuOpen) toggleMenu();
  };

  return (
    <nav className="w-full fixed flex row justify-between items-center py-4 px-12 border-b border-b-[#ffffff14]">
      <h2>
        <span className="text-lg">Paniz.</span>
        <span className="text-sm">dev</span>
      </h2>
      {(isClosing || isMenuOpen) && (
        <ul className="min-h-screen w-1/2 absolute top-full left-0 z-50 pt-2 bg-[#242323] backdrop-blur-sm flex flex-col justify-start items-start border-t border-t-[#ffffff14">
          {navItem.map((element) => (
            <li
              className="w-full px-4 py-2 border-b border-b-[#ffffff14]"
              key={element}
              onClick={() => handleItemClick(element)}
            >
              {element}
            </li>
          ))}
        </ul>
      )}
      <ul className="max-md:hidden flex flex-row gap-8 items-center text-sm">
        {navItem.map((element) => (
          <li key={element} className="" onClick={() => goToSection(element)}>
            {element}
          </li>
        ))}
      </ul>
      <button onClick={() => toggleMenu()} className="md:hidden">
        {isMenuOpen || isClosing ? <FaTimes /> : <FaBars />}
      </button>
    </nav>
  );
}

export default Navbar;
