import { useState } from "react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="flex justify-between items-center px-6 py-4 w-full max-w-[1200px] mx-auto text-white relative">
      {/* Logo */}
      <h1 className="text-[#2C38FF] text-2xl font-extrabold">LOGO</h1>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-10">
        <ul className="flex gap-10 items-center">
          <li><a href="#home" className="hover:text-[#2C38FF] font-semibold transition">Home</a></li>
          <li><a href="#features" className="hover:text-[#2C38FF] font-semibold transition">Features</a></li>
          <li><a href="#screenshot" className="hover:text-[#2C38FF] font-semibold transition">Screenshot</a></li>
          <li><a href="#pricing" className="hover:text-[#2C38FF] font-semibold transition">Pricing</a></li>
        </ul>
      </nav>

      {/* Download Button (desktop only) */}
      <a
        href="#Download"
        className="hidden md:block border bg-white text-[#2C38FF] font-semibold py-3 px-8 rounded-[20px] shadow-lg hover:bg-[#2C38FF] hover:text-white transition"
      >
        Download
      </a>

      {/* Hamburger Button (mobile) */}
      <button
        className="md:hidden text-white focus:outline-none z-50"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? (
          // Close (X)
          <svg xmlns="http://www.w3.org/2000/svg" className=  "text-white w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          // Hamburger
          <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full bg-[#223458] text-white py-6 shadow-lg z-40 md:hidden transition-all duration-300">
          <ul className="flex flex-col items-center gap-6 text-lg font-medium">
            <li><a href="#home" className="hover:text-[#2C38FF]" onClick={() => setMenuOpen(false)}>Home</a></li>
            <li><a href="#features" className="hover:text-[#2C38FF]" onClick={() => setMenuOpen(false)}>Features</a></li>
            <li><a href="#screenshot" className="hover:text-[#2C38FF]" onClick={() => setMenuOpen(false)}>Screenshot</a></li>
            <li><a href="#pricing" className="hover:text-[#2C38FF]" onClick={() => setMenuOpen(false)}>Pricing</a></li>
            <li>
              <a
                href="#Download"
                className="border bg-white text-[#2C38FF] font-semibold py-2 px-8 rounded-[20px] shadow-lg hover:bg-[#2C38FF] hover:text-white transition"
                onClick={() => setMenuOpen(false)}
              >
                Download
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
