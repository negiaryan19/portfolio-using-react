import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="logo">ARYAN NEGI</div>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <li onClick={() => scrollTo('skills')}>Skills</li>
        <li onClick={() => scrollTo('projects')}>Projects</li>
        <li onClick={() => scrollTo('contact')}>Contact</li>
      </ul>
    </nav>
  )
}

export default Navbar