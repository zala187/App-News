import React, { useState } from "react";
import "./Navbar.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import logo from "../../assets/news_logo.png";

const Navbar = ({ setCategory }) => {
  const [open, setOpen] = useState(false);

  // GSAP Animation for navbar items
  useGSAP(() => {
    // Animate logo
    gsap.from("#img", {
      x: -50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    // Animate desktop menu items
    gsap.from("nav ul.desktop-menu li", {
      y: -20,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out",
      delay: 0.3,
    });
  }, []); // Run once on mount

  // Animate mobile menu when it opens
  useGSAP(() => {
    if (open) {
      gsap.from(".mobile-menu li", {
        x: -30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
      });
    }
  }, [open]); // Run when menu opens

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-8xl mx-auto px-4 py-2 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-600">
          <img src={logo} alt="News Logo" id="img" />
        </div>

        {/* Desktop Menu */}
        <ul className="desktop-menu hidden md:flex gap-6 font-medium text-gray-700">
          <li className="active">
            <a className="hover:text-blue-600 cursor-pointer" onClick={() => setCategory("business")}>
              Business
            </a>
          </li>
          <li>
            <a className="hover:text-blue-600 cursor-pointer" onClick={() => setCategory("entertainment")}>
              Entertainment
            </a>
          </li>
          <li>
            <a className="hover:text-blue-600 cursor-pointer" onClick={() => setCategory("general")}>
              General
            </a>
          </li>
          <li>
            <a className="hover:text-blue-600 cursor-pointer" onClick={() => setCategory("health")}>
              Health
            </a>
          </li>
          <li>
            <a className="hover:text-blue-600 cursor-pointer" onClick={() => setCategory("science")}>
              Science
            </a>
          </li>
          <li>
            <a className="hover:text-blue-600 cursor-pointer" onClick={() => setCategory("sports")}>
              Sports
            </a>
          </li>
          <li>
            <a className="hover:text-blue-600 cursor-pointer" onClick={() => setCategory("technology")}>
              Technology
            </a>
          </li>
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white shadow-md transition-all duration-300 overflow-hidden ${
          open ? "max-h-96" : "max-h-0"
        }`}
      >
        <ul className="mobile-menu flex flex-col p-4 gap-4 font-medium text-gray-700">
          <li>
            <a 
              className="hover:text-blue-600 cursor-pointer block" 
              onClick={() => { setCategory("Business"); setOpen(false); }}
            >
              Business
            </a>
          </li>
          <li>
            <a 
              className="hover:text-blue-600 cursor-pointer block" 
              onClick={() => { setCategory("Entertainment"); setOpen(false); }}
            >
              Entertainment
            </a>
          </li>
          <li>
            <a 
              className="hover:text-blue-600 cursor-pointer block" 
              onClick={() => { setCategory("General"); setOpen(false); }}
            >
              General
            </a>
          </li>
          <li>
            <a 
              className="hover:text-blue-600 cursor-pointer block" 
              onClick={() => { setCategory("Health"); setOpen(false); }}
            >
              Health
            </a>
          </li>
          <li>
            <a 
              className="hover:text-blue-600 cursor-pointer block" 
              onClick={() => { setCategory("Science"); setOpen(false); }}
            >
              Science
            </a>
          </li>
          <li>
            <a 
              className="hover:text-blue-600 cursor-pointer block" 
              onClick={() => { setCategory("Sports"); setOpen(false); }}
            >
              Sports
            </a>
          </li>
          <li>
            <a 
              className="hover:text-blue-600 cursor-pointer block" 
              onClick={() => { setCategory("Technology"); setOpen(false); }}
            >
              Technology
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;