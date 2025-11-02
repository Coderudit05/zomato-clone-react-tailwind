import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-30 px-6 py-4 flex items-center justify-between transition-colors duration-300 ${
        scrolled ? "bg-pink-100/80 shadow-md backdrop-blur" : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-center cursor-pointer">
        <span
          className={`text-3xl font-extrabold tracking-tight py-1 px-1 ${
            scrolled ? "text-gray-800" : "text-red-600 font-poppins"
          }`}
          style={{ letterSpacing: "0.5px" }}
        >
          zomato
        </span>
      </div>
      <button
        className="md:hidden flex flex-col justify-center items-center w-10 h-10"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label="Toggle menu"
      >
        <span
          className={`block h-0.5 w-6 mb-1 transition-all duration-300 ${
            menuOpen
              ? "rotate-45 translate-y-2 bg-red-500"
              : scrolled
              ? "bg-gray-800"
              : "bg-white"
          }`}
        />
        <span
          className={`block h-0.5 w-6 mb-1 transition-all duration-300 ${
            menuOpen ? "opacity-0" : scrolled ? "bg-gray-800" : "bg-white"
          }`}
        />
        <span
          className={`block h-0.5 w-6 transition-all duration-300 ${
            menuOpen
              ? "-rotate-45 -translate-y-2 bg-red-500"
              : scrolled
              ? "bg-gray-800"
              : "bg-white"
          }`}
        />
      </button>
      {/* Desktop Menu */}
      <ul
        className={`hidden md:flex space-x-6 ${
          scrolled ? "text-gray-800" : "text-white"
        }`}
      >
        <li>
          <Link to={'/'} className="hover:text-red-500 transition-colors">Home</Link>
        </li>
        <li>
          <Link to={'/restaurants'} className="hover:text-red-500 transition-colors">
            Restaurants
          </Link>
        </li>
        <li>
          <Link to={'/cart'} className="hover:text-red-500 transition-colors">Cart</Link>
        </li>
        <li>
          <Link to={'/login'} className="hover:text-red-500 transition-colors">Login</Link>
        </li>
      </ul>

      {/* Mobile Menu */}
      {/* Ye mobile menu hai matlab ke jab screen choti ho to ye dikhega */}
      {menuOpen && (
        <ul className="absolute top-full left-0 w-full bg-pink-100/95 shadow-lg flex flex-col items-center py-4 space-y-4 md:hidden transition-all duration-300">
          <li>
            <Link
              to={'/'}
              className="text-gray-800 hover:text-red-500 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to={'/restaurants'}
              className="text-gray-800 hover:text-red-500 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Restaurants
            </Link>
          </li>
          <li>
            <Link
              to={'/cart'}
              className="text-gray-800 hover:text-red-500 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Cart
            </Link>
          </li>
          <li>
            <Link
              to={'/login'}
              className="text-gray-800 hover:text-red-500 transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
