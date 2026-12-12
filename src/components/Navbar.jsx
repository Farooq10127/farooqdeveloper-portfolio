
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="container navbar-container">

        <a href="#home" className="navbar-brand" onClick={closeMenu}>
          FarooQ<span>Developer</span>
        </a>

        <div className="navbar-mobile-actions">
          <ThemeToggle />

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#social" onClick={closeMenu}>Social</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <div className="navbar-actions">
          <ThemeToggle />

          <a
            href="#contact"
            className="navbar-btn"
            onClick={closeMenu}
          >
            Let's Talk
          </a>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
