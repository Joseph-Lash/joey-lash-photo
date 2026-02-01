import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="logo">Joey Lash</div>

      {/* Desktop links */}
      <div className="nav-links desktop">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/gallery">Gallery</NavLink>
        <NavLink to="/store">Print Store</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      {/* Mobile hamburger */}
      <button
        className="hamburger"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        ☰
      </button>

      {/* Mobile menu */}
      {open && (
        <div className="mobile-menu">
          <NavLink onClick={() => setOpen(false)} to="/">Home</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/about">About</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/gallery">Gallery</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/store">Print Store</NavLink>
          <NavLink onClick={() => setOpen(false)} to="/contact">Contact</NavLink>
        </div>
      )}
    </nav>
  );
}
