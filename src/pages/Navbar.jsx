
import { useState } from "react";
import {
  Menu,
  X,
  Search,
  ChevronDown,
  ArrowUpRight
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <Link to="/" className="navbar-logo" onClick={closeMenu}>
        <h1>Var<label>80</label><span>™</span></h1>
        <p>GROWTH OS</p>
      </Link>

      {/* NAVIGATION LINKS */}
      <div className={`navbar-links ${menuOpen ? "show-menu" : ""}`}>

        <Link to="/stages" onClick={closeMenu}>
          Stages
        </Link>

        <Link to="/use-cases" onClick={closeMenu}>
          Use Cases
        </Link>

        <Link to="/products" onClick={closeMenu}>
          Products 
        </Link>

        <Link to="/resources" onClick={closeMenu}>
          Resources
        </Link>

        <Link to="/about" onClick={closeMenu}>
          About Us
        </Link>

        <Link to="/contact" onClick={closeMenu}>
          Contact
        </Link>

      </div>

      {/* RIGHT SIDE */}
      <div className="navbar-actions">

        <button className="search-btn" aria-label="Search">
          <Search size={20} />
        </button>

        <Link
          to="/contact"
          className="get-started"
          onClick={closeMenu}
        >
          Get Started <ArrowUpRight size={17} />
        </Link>

      </div>

      {/* MOBILE MENU BUTTON */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X size={26} /> : <Menu size={26} />}
      </button>

    </nav>
  );
}
