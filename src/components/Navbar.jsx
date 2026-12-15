import { useState } from "react";
import { Link } from "react-router-dom";
import { links } from "../data/links";

// Links start with "/" so they also work from a case-study page.
const menuItems = [
  { name: "About", href: "/#about" },
  { name: "Work", href: "/#work" },
  { name: "Journey", href: "/#journey" },
  { name: "Background", href: "/#background" },
  { name: "Contact", href: "/#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full border-b border-gray-200 bg-white/90 backdrop-blur">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/#personal" className="font-semibold tracking-tight text-gray-900">
          Daniel Okoh Yeboah
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="rounded-md px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
            >
              {item.name}
            </Link>
          ))}
          <a
            href={links.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-md bg-gray-900 px-3 py-2 text-sm font-semibold text-white hover:bg-gray-700"
          >
            CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden -mr-2 rounded-md p-2 text-gray-900 hover:bg-gray-100"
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

      {isOpen && (
        <div id="mobile-menu" className="md:hidden border-t border-gray-200 bg-white px-6 py-3">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.href}
              className="block py-2 text-gray-800"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={links.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="block py-2 font-semibold text-gray-900"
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
