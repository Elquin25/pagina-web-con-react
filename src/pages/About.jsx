import React from 'react'

function About() {
  const valores = [
    {
      icon: '🎯',
      titulo: 'Innovación',
      descripcion: 'Utilizamos las últimas tecnologías para crear experiencias de aprendizaje únicas.'
    },
    {
      icon: '🤝',
      titulo: 'Colaboración',
      descripcion: 'Fomentamos el trabajo en equipo y el aprendizaje comunitario.'
    },
    {
      icon: '📈',
      titulo: 'Excelencia',
      descripcion: 'Nos comprometemos con la más alta calidad en todos nuestros cursos.'
    },
    {
      icon: '🌍',
      titulo: 'Accesibilidad',
      descripcion: 'Hacemos la educación de calidad accesible para todos, sin importar su ubicación.'
    }
  ]

  const equipo = [
    {
      nombre: 'Dr. Ana García',
      rol: 'Directora Ejecutiva',
      especialidad: 'Educación Digital',
      imagen: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face'
    },
    {
      nombre: 'Carlos Mendoza',
      rol: 'Director de Tecnología',
      especialidad: 'Desarrollo Web',
      imagen: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face'
    },
    {
      nombre: 'Laura Torres',
      rol: 'Directora Pedagógica',
      especialidad: 'Diseño Instruccional',
      imagen: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face'
    },
    {
      nombre: 'Miguel Sánchez',
      rol: 'Director de Marketing',
      especialidad: 'Estrategia Digital',
      imagen: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face'
    }
  ]

  const logros = [
    { numero: '2020', descripcion: 'Fundación de Edumotion' },
    { numero: '50K+', descripcion: 'Estudiantes capacitados' },
    { numero: '200+', descripcion: 'Cursos disponibles' },
    { numero: '15', descripcion: 'Países con presencia' }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section" style={{ background: 'var(--secondary-gradient)' }}>
        <div className="hero-overlay">
          <h1 className="display-4 fw-bold mb-4">Sobre Edumotion</h1>
          <p className="lead mb-4">
            Transformando la educación digital con innovación, accesibilidad y excelencia.
          </p>
        </div>
      </section>

      {/* Nuestra Historia */}
      <section className="section">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 slide-in-left">
              <h2 className="display-5 fw-bold mb-4">Nuestra Historia</h2>
              <p className="lead mb-4">
                Edumotion nació en 2020 con la visión de democratizar el acceso a la educación de calidad
                en un mundo cada vez más digital.
              </p>
              <p className="mb-4">
                Somos una startup dedicada a facilitar el acceso a programas formativos innovadores en
                habilidades digitales, tecnologías emergentes y emprendimiento. Nuestra misión es brindar
                una experiencia educativa moderna, flexible y centrada en el usuario.
              </p>
              <p>
                Creemos que el aprendizaje no debería tener barreras. Por eso, combinamos metodologías
                pedagógicas avanzadas con tecnología de vanguardia para crear experiencias de aprendizaje
                que sean efectivas, atractivas y accesibles para todos.
              </p>
            </div>
            <div className="col-lg-6 slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop"
                alt="Equipo de Edumotion"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Nuestros Valores */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center mb-5 fade-in">
            <h2 className="display-5 fw-bold mb-3">Nuestros Valores</h2>
            <p className="lead text-muted">Los principios que guían todo lo que hacemos</p>
          </div>
          <div className="row g-4">
            {valores.map((valor, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className={`card h-100 text-center p-4 ${index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}`}>
                  <div className="valor-icon mb-3" style={{ fontSize: '3rem' }}>
                    {valor.icon}
                  </div>
                  <h5 className="card-title fw-bold">{valor.titulo}</h5>
                  <p className="card-text text-muted">{valor.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nuestro Equipo */}
      <section className="section">
        <div className="container">
          <div className="text-center mb-5 fade-in">
            <h2 className="display-5 fw-bold mb-3">Nuestro Equipo</h2>
            <p className="lead text-muted">Expertos apasionados por la educación</p>
          </div>
          <div className="row g-4">
            {equipo.map((miembro, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className={`card h-100 text-center ${index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}`}>
                  <img
                    src={miembro.imagen}
                    alt={miembro.nombre}
                    className="card-img-top rounded-circle mx-auto mt-3"
                    style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h5 className="card-title fw-bold">{miembro.nombre}</h5>
                    <p className="text-primary fw-semibold mb-1">{miembro.rol}</p>
                    <p className="text-muted small">{miembro.especialidad}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Logros */}
      <section className="section bg-light">
        <div className="container">
          <div className="text-center mb-5 fade-in">
            <h2 className="display-5 fw-bold mb-3">Nuestros Logros</h2>
            <p className="lead text-muted">Números que nos impulsan a seguir creciendo</p>
          </div>
          <div className="row g-4">
            {logros.map((logro, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className={`text-center ${index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}`}>
                  <h3 className="display-4 fw-bold text-primary mb-2">{logro.numero}</h3>
                  <p className="h5 text-muted">{logro.descripcion}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
