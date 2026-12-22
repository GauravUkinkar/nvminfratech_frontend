
import React, { useState } from "react";
import "./Header.scss";
import logo from "../../assets/logo-2.webp";

import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const currentPath = window.location.pathname;

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Project", path: "/project" },
    { name: "News", path: "/news" },
    { name: "Career", path: "/career" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-cont cont">

        {/* Logo */}
<Link to="/" className="logo">
  <img src={logo} alt="NVM Infratech Logo" />
</Link>

        {/* Desktop Navigation */}
        <nav className="navbar">
          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <a
                  href={link.path}
                  className={currentPath === link.path ? "active" : ""}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Toggle Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <FaBars />
        </button>

      </div>

      {/* Mobile Overlay */}
      <div
        className={`mobile-overlay ${menuOpen ? "show" : ""}`}
        onClick={closeMenu}
      ></div>

      {/* Mobile Side Drawer */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>

        <button
          className="close-menu"
          onClick={closeMenu}
          aria-label="Close menu"
        >
          <FaTimes />
        </button>

        <nav>
          <ul>
            {navLinks.map((link) => (
              <li key={link.path}>
                <a
                  href={link.path}
                  className={currentPath === link.path ? "active" : ""}
                  onClick={closeMenu}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </header>
  );
};

export default Header;
