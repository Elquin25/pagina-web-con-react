import React, { useState } from 'react'

function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 3000)
    }
  }

  const socialLinks = [
    { icon: 'fab fa-twitter', url: '#', label: 'Twitter' },
    { icon: 'fab fa-linkedin-in', url: '#', label: 'LinkedIn' },
    { icon: 'fab fa-youtube', url: '#', label: 'YouTube' },
    { icon: 'fab fa-instagram', url: '#', label: 'Instagram' },
    { icon: 'fab fa-facebook-f', url: '#', label: 'Facebook' }
  ]

  const footerLinks = {
    cursos: [
      { text: 'Desarrollo Web', url: '/cursos?categoria=desarrollo' },
      { text: 'Diseño UX/UI', url: '/cursos?categoria=diseno' },
      { text: 'Marketing Digital', url: '/cursos?categoria=marketing' },
      { text: 'Data Science', url: '/cursos?categoria=desarrollo' }
    ],
    empresa: [
      { text: 'Sobre nosotros', url: '/about' },
      { text: 'Carreras', url: '/careers' },
      { text: 'Prensa', url: '/press' },
      { text: 'Blog', url: '/blog' }
    ],
    soporte: [
      { text: 'Centro de ayuda', url: '/help' },
      { text: 'Contacto', url: '/contact' },
      { text: 'Política de privacidad', url: '/privacy' },
      { text: 'Términos de servicio', url: '/terms' }
    ]
  }

  return (
    <footer>
      {/* Newsletter Section */}
      <div className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h3 className="fw-bold mb-3">Mantente actualizado</h3>
              <p className="text-muted mb-0">
                Suscríbete a nuestro newsletter y recibe las últimas noticias sobre cursos,
                ofertas especiales y consejos de aprendizaje.
              </p>
            </div>
            <div className="col-lg-6 mt-4 mt-lg-0">
              {!subscribed ? (
                <form onSubmit={handleNewsletterSubmit} className="d-flex gap-2">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Tu email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary">
                    <i className="fas fa-paper-plane me-1"></i>
                    Suscribir
                  </button>
                </form>
              ) : (
                <div className="alert alert-success mb-0 py-2">
                  <i className="fas fa-check-circle me-2"></i>
                  ¡Gracias por suscribirte!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* Company Info */}
            <div className="col-lg-4 col-md-6">
              <div className="d-flex align-items-center mb-3">
                <div className="logo-icon me-3" style={{
                  width: '50px',
                  height: '50px',
                  background: 'var(--primary-gradient)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: 'white'
                }}>
                  E
                </div>
                <div>
                  <h5 className="fw-bold mb-0">Edumotion</h5>
                  <small className="text-muted">Educación del futuro</small>
                </div>
              </div>
              <p className="text-muted mb-3">
                Transformamos la educación digital con innovación, accesibilidad y excelencia.
                Únete a miles de estudiantes que ya están aprendiendo con nosotros.
              </p>
              <div className="d-flex gap-2">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className="btn btn-outline-light btn-sm rounded-circle"
                    aria-label={social.label}
                  >
                    <i className={social.icon}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Cursos */}
            <div className="col-lg-2 col-md-6">
              <h6 className="fw-bold mb-3">Cursos</h6>
              <ul className="list-unstyled">
                {footerLinks.cursos.map((link, index) => (
                  <li key={index} className="mb-2">
                    <a href={link.url} className="text-muted text-decoration-none">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Empresa */}
            <div className="col-lg-2 col-md-6">
              <h6 className="fw-bold mb-3">Empresa</h6>
              <ul className="list-unstyled">
                {footerLinks.empresa.map((link, index) => (
                  <li key={index} className="mb-2">
                    <a href={link.url} className="text-muted text-decoration-none">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Soporte */}
            <div className="col-lg-2 col-md-6">
              <h6 className="fw-bold mb-3">Soporte</h6>
              <ul className="list-unstyled">
                {footerLinks.soporte.map((link, index) => (
                  <li key={index} className="mb-2">
                    <a href={link.url} className="text-muted text-decoration-none">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-top py-3">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <p className="mb-0 text-muted small">
                &copy; {new Date().getFullYear()} Edumotion. Todos los derechos reservados.
              </p>
            </div>
            <div className="col-md-6 text-md-end mt-2 mt-md-0">
              <small className="text-muted">
                Hecho con <i className="fas fa-heart text-danger"></i> para la educación
              </small>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
