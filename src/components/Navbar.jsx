import React, { useRef } from "react";
import assets from "../assets/assets";

const Navbar = ({ theme, settheme }) => {

  const buttonRef = useRef(null);

  // Magnetic Effect
  const handleMouseMove = (e) => {
    const btn = buttonRef.current;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
  };

  const handleMouseLeave = () => {
    buttonRef.current.style.transform = `translate(0px, 0px)`;
  };

  return (
    <div className="flex justify-between items-center px-6 sm:px-12 lg:px-24 xl:px-40 py-5 
    sticky top-0 z-50 backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 
    border-b border-gray-200 dark:border-gray-800 relative overflow-hidden">

      

      {/* Logo */}
      <img
        src={theme === "dark" ? assets.logo_dark : assets.logo}
        className="w-32 cursor-pointer"
        alt="logo"
      />

      {/* Nav Links */}
      <div className="hidden md:flex items-center gap-10 text-gray-700 dark:text-white font-medium relative">

        {["Home", "Services", "Our Work", "Contact Us"].map((item, i) => (
          <a
            key={i}
            href="#"
            className="relative group cursor-pointer"
          >
            {item}

            {/* Underline Animation */}
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] 
            bg-purple-500 transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}

      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Moon Toggle using your asset */}
        <button
          onClick={() =>
            settheme(theme === "dark" ? "light" : "dark")
          }
          className="w-11 h-11 flex items-center justify-center rounded-full 
          border border-gray-300 dark:border-gray-600 
          hover:bg-gray-100 dark:hover:bg-gray-800 
          transition-all duration-300"
        >
          <img src={assets.moon_icon} className="w-5" alt="moon" />
        </button>

        {/* Connect Button */}
        <button
          ref={buttonRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative px-7 py-2.5 rounded-full font-medium text-white 
          bg-gradient-to-r from-purple-600 to-indigo-600 
          shadow-xl transition-all duration-300 overflow-hidden"
        >
          Connect →

          {/* Ripple Effect */}
          <span className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-20 transition duration-300 rounded-full"></span>
        </button>

      </div>
    </div>
  );
};

export default Navbar;