import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Header = () => {
  // const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setIsOpen(false); // close mobile menu if open
  };
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="w-full bg-white shadow-lg fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"  onClick={handleLogoClick}  className="text-3xl sm:text-4xl font-extrabold tracking-wider bg-gradient-to-r from-emerald-600 via-green-700 to-gray-900 bg-clip-text text-transparent transition-transform duration-300 hover:scale-105">
          Mirali Jivani
        </Link>
        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6">
          {["Home", "Skills", "Projects", "AboutMe"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              onClick={handleLogoClick}
              className="px-5 py-2 text-lg font-medium tracking-wide border border-gray-300 text-gray-800 rounded-full hover:bg-gradient-to-r from-emerald-100 via-green-100 to-gray-100 hover:shadow-md transition-all duration-300"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={toggleMenu} aria-label="Toggle Menu">
            {isOpen ? (
              <HiX className="text-3xl text-gray-800" />
            ) : (
              <HiMenuAlt3 className="text-3xl text-gray-800" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-6 pb-6 space-y-4">
          {["Home", "Skills", "Projects", "AboutMe"].map((item) => (
            <Link
              key={item}
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              onClick={handleLogoClick}
              className="block text-lg font-medium text-gray-800 border-b pb-2 hover:text-emerald-600 transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;