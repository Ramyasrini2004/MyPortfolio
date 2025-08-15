import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = "/Ramya_V_WebDeveloper_Resume.pdf"; // Ensure this is in public folder
    link.download = "Ramya_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div className="Navbar">
        <h1>
          My<span className="nav-port">Portfolio</span>
        </h1>

        {/* Hamburger Menu Icon */}
        <div
          className="menu-icon"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? "✖" : "☰"}
        </div>

        {/* Navigation Links */}
        <div className={`Navlinks ${isMenuOpen ? "active" : ""}`}>
          <li onClick={() => {navigate("/"); setIsMenuOpen(false);}}>Home</li>
          <li onClick={() => {navigate("/about"); setIsMenuOpen(false);}}>About</li>
          <li onClick={() => {navigate("/skills"); setIsMenuOpen(false);}}>Skills</li>
          <li onClick={() => {navigate("/projects"); setIsMenuOpen(false);}}>Projects</li>
          <li onClick={() => {navigate("/contact"); setIsMenuOpen(false);}}>Contact</li>
          <button onClick={handleDownload}>Download CV</button>
        </div>
      </div>
    </>
  );
}

export default Navbar;
