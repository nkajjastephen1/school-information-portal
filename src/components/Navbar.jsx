import { useState } from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">School Information and Resource Portal</Link>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          ☰
        </button>
        <nav className={open ? 'open' : ''}>
          <Link to="/" onClick={() => setOpen(false)}>Home</Link>
          <Link to="/announcements" onClick={() => setOpen(false)}>Announcements</Link>
          <Link to="/resources" onClick={() => setOpen(false)}>Resources</Link>
          <Link to="/about" onClick={() => setOpen(false)}>About</Link>
          <Link to="/contact" onClick={() => setOpen(false)}>Contact</Link>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
