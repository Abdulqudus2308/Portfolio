import "./Navbar.css";
import { useState } from "react";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="navbar-logo">Abdul<span>qudus</span></div>
            <ul className={`navbar-links ${menuOpen ? "navbar-links__open" : ""}`}>
                <li><a href= "#about" onClick={() => setMenuOpen(false)} >About</a></li>
                <li><a href= "#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
                <li><a href= "#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
                <li><a href= "#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>

            <button className="navbar-hamburger" onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle-menu" 
            >
                <span></span>
                <span></span>
                <span></span>
            </button>
        </nav>
    )
}
export default Navbar;