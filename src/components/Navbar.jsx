import { useState } from "react";
import { links } from "../data/links";

const menuItems = [
  { name: "About", href: "#personal" },
  { name: "Skills", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-green-500 p-4 fixed top-0 left-0 z-50 w-full shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-white text-2xl font-bold">
          <a href="#personal">Heights</a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-2">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-white hover:bg-green-700 px-4 py-2 rounded"
            >
              {item.name}
            </a>
          ))}
          <a
            href={links.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-green-700 font-semibold hover:bg-green-50 px-4 py-2 rounded"
          >
            View CV
          </a>
        </div>

        {/* Hamburger */}
        <div className="md:hidden">
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="text-white"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div id="mobile-menu" className="md:hidden mt-2">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block text-white px-4 py-2"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <a
            href={links.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-white font-semibold px-4 py-2"
            onClick={() => setIsOpen(false)}
          >
            View CV
          </a>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
