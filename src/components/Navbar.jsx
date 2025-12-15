import React, { useState, useEffect } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: "Home", to: "#home" },
    { label: "Skills", to: "#skills" },
    { label: "Projects", to: "#projects" },
    { label: "Contact", to: "#contact" },
  ];

  // Add scroll effect for navbar
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      setScrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (open && !event.target.closest('nav')) {
        setOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [open]);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? "bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-xl border-b border-gray-200 dark:border-cyan-400/20 py-3 shadow-sm dark:shadow-none" 
        : "bg-transparent backdrop-blur-sm py-5"
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo with hover effect */}
        <a 
          href="#home" 
          className="group flex items-center space-x-2"
        >
          <div className="w-2 h-2 bg-cyan-600 dark:bg-cyan-400 rounded-full group-hover:scale-125 transition-transform duration-300"></div>
          <h1 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors duration-300">
            MyPortfolio
          </h1>
        </a>

        {/* Desktop menu with active state indicator */}
        <ul className="hidden md:flex items-center space-x-8 text-gray-600 dark:text-gray-300">
          {navItems.map((item, index) => (
            <li key={item.label} className="relative group">
              <a
                href={item.to}
                className="px-3 py-2 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-200 font-medium flex items-center space-x-1"
              >
                <span className="text-cyan-600/0 dark:text-cyan-400/0 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-all duration-300 text-lg">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span>{item.label}</span>
              </a>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-600 dark:bg-cyan-400 group-hover:w-full transition-all duration-300"></div>
            </li>
          ))}
          
          {/* Resume/CV button */}
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 border border-cyan-600 dark:border-cyan-400 text-cyan-600 dark:text-cyan-400 rounded-lg hover:bg-cyan-600 dark:hover:bg-cyan-400/10 hover:text-white dark:hover:text-cyan-300 transition-all duration-300 font-medium hover:shadow-lg hover:shadow-cyan-600/20 dark:hover:shadow-cyan-400/20"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Enhanced mobile menu icon */}
        <div
          className="md:hidden flex flex-col space-y-1.5 w-6 cursor-pointer group"
          onClick={() => setOpen(!open)}
        >
          <span className={`block h-0.5 bg-cyan-600 dark:bg-cyan-400 transition-all duration-300 ${
            open ? 'rotate-45 translate-y-2' : ''
          }`}></span>
          <span className={`block h-0.5 bg-cyan-600 dark:bg-cyan-400 transition-all duration-300 ${
            open ? 'opacity-0' : 'opacity-100'
          }`}></span>
          <span className={`block h-0.5 bg-cyan-600 dark:bg-cyan-400 transition-all duration-300 ${
            open ? '-rotate-45 -translate-y-2' : ''
          }`}></span>
        </div>
      </div>

      {/* Enhanced mobile dropdown with animation */}
      <div className={`md:hidden bg-white dark:bg-[#0a0a0a] border-t border-gray-200 dark:border-cyan-400/20 transition-all duration-300 ${
        open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
      }`}>
        <ul className="flex flex-col p-6 space-y-6 text-gray-600 dark:text-gray-300">
          {navItems.map((item, index) => (
            <li key={item.label}>
              <a
                href={item.to}
                className="flex items-center space-x-3 py-3 hover:text-cyan-600 dark:hover:text-cyan-400 transition-all duration-200 border-b border-gray-100 dark:border-gray-800 hover:border-cyan-600/30 dark:hover:border-cyan-400/30"
                onClick={() => setOpen(false)}
              >
                <span className="text-cyan-600 dark:text-cyan-400 font-mono text-sm">
                  {String(index + 1).padStart(2, '0')}.
                </span>
                <span className="text-lg font-medium">{item.label}</span>
              </a>
            </li>
          ))}
          
          {/* Mobile Resume button */}
          <li className="pt-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center px-6 py-3 border border-cyan-600 dark:border-cyan-400 text-cyan-600 dark:text-cyan-400 rounded-lg hover:bg-cyan-600 dark:hover:bg-cyan-400/10 hover:text-white dark:hover:text-cyan-300 transition-all duration-300 font-medium"
              onClick={() => setOpen(false)}
            >
              Download Resume
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}