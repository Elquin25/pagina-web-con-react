import React, { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'

function NavbarComp() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <nav className={`navbar navbar-expand-lg navbar-light fixed-top ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/" onClick={closeMenu}>
          <div className="logo-icon me-2" style={{
            width: '40px',
            height: '40px',
            background: 'var(--primary-gradient)',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            color: 'white'
          }}>
            E
          </div>
          Edumotion
        </Link>

        <button
          className="navbar-toggler border-0"
          type="button"
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navMenu">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" onClick={closeMenu}>
                <i className="fas fa-home me-1"></i>
                Inicio
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/cursos" onClick={closeMenu}>
                <i className="fas fa-graduation-cap me-1"></i>
                Cursos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/about" onClick={closeMenu}>
                <i className="fas fa-info-circle me-1"></i>
                Acerca
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contact" onClick={closeMenu}>
                <i className="fas fa-envelope me-1"></i>
                Contacto
              </NavLink>
            </li>
          </ul>

          {/* Botón de acción principal */}
          <div className="d-flex ms-lg-3 mt-3 mt-lg-0">
            <Link to="/cursos" className="btn btn-primary" onClick={closeMenu}>
              <i className="fas fa-play me-1"></i>
              Comenzar
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavbarComp
