import { useState } from "react";
import image from "../assets/image.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <img src={image} alt="logo" />

      {/* Hamburger button - only visible on mobile */}
      <button
        className="hamburger"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Add "open" class when hamburger is clicked */}
      <ul className={isOpen ? "open" : ""}>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact us</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;