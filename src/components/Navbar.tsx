import { useEffect, useState} from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useActiveSection } from "../Context/NavigationContext";

function Navbar() {
  const navItem = ["Home", "About", "Skills", "Projects", "Contact"];
  const navigate = useNavigate();
  let [isMenuOpen, setIsMenuOpen] = useState(false);
  let [isClosing, setIsClosing] = useState(false);
  const {activeItem, setActiveItem} = useActiveSection()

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
    setActiveItem(Section)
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
    <nav className="w-full bg-[#2B2A2A] fixed flex row justify-between items-center z-50 py-4 px-4 md:px-12 border-b border-b-[#ffffff14] shadow-md shadow-gray-800">
      <h2>
        <span className="text-xl font-[550]">Paniz.</span>
        <span className="text-sm">dev</span>
      </h2>
      {(isClosing || isMenuOpen) && (
        <ul className={`min-h-screen w-1/2 
        absolute top-[100%] left-0 z-20 pt-2 bg-[#242323] backdrop-blur-sm
        flex flex-col justify-start items-start border-t border-t-[#ffffff14] shadow-md shadow-gray-800 ${(!isMenuOpen || isClosing) ? 'menu-close' : 'menu-open'}`}
        >
          {navItem.map((element) => (
            <li
              className={`${(element === activeItem)? 'active' : ''} w-full gradient-underline gradient-highlight text-sm font-[400] px-4 py-2 border-b border-b-[#ffffff14]`}
              key={element}
              onClick={() => {handleItemClick(element)}}
            >
              {element}
            </li>
          ))}
        </ul>
      )}
      <ul className="max-md:hidden flex flex-row gap-2 items-center text-sm">
        {navItem.map((element) => (
          <li
            key={element}
            className={ `${(element === activeItem) ? 'active' : ''} gradient-underline gradient-highlight md:font-[450] px-4`}
            onClick={() => {goToSection(element)}}
          >
            {element}
          </li>
        ))}
      </ul>
      <button onClick={() => toggleMenu()} className="md:hidden bg-[rgba(51,48,48,0.53)] font-md px-2 py-2 border-2 border-[#ffffff14] rounded-md">
        {isMenuOpen || isClosing ? <FaTimes /> : <FaBars />}
      </button>
    </nav>
  );
}

export default Navbar;
