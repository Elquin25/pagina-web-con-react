import React, { useState } from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

function Courses() {
  const [filter, setFilter] = useState('all')

  const cursos = [
    {
      id: 1,
      nombre: 'Introducción a React',
      descripcion: 'Aprende a crear interfaces modernas con React. Domina componentes, estado y props.',
      categoria: 'desarrollo',
      nivel: 'Principiante',
      duracion: '8 semanas',
      precio: 'Gratis',
      imagen: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop',
      instructor: 'María García'
    },
    {
      id: 2,
      nombre: 'Diseño UX/UI Avanzado',
      descripcion: 'Crea experiencias digitales centradas en el usuario con herramientas profesionales.',
      categoria: 'diseno',
      nivel: 'Intermedio',
      duracion: '12 semanas',
      precio: '$99',
      imagen: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop',
      instructor: 'Carlos López'
    },
    {
      id: 3,
      nombre: 'Marketing Digital Estratégico',
      descripcion: 'Domina estrategias de posicionamiento, SEO y redes sociales para tu negocio.',
      categoria: 'marketing',
      nivel: 'Avanzado',
      duracion: '10 semanas',
      precio: '$149',
      imagen: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      instructor: 'Ana Martínez'
    },
    {
      id: 4,
      nombre: 'Python para Data Science',
      descripcion: 'Analiza datos y crea modelos predictivos con Python y librerías especializadas.',
      categoria: 'desarrollo',
      nivel: 'Intermedio',
      duracion: '14 semanas',
      precio: '$199',
      imagen: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
      instructor: 'David Rodríguez'
    },
    {
      id: 5,
      nombre: 'Fotografía Digital Profesional',
      descripcion: 'Aprende composición, iluminación y edición para crear imágenes impactantes.',
      categoria: 'creativo',
      nivel: 'Principiante',
      duracion: '6 semanas',
      precio: '$79',
      imagen: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=250&fit=crop',
      instructor: 'Laura Sánchez'
    },
    {
      id: 6,
      nombre: 'Blockchain y Criptomonedas',
      descripcion: 'Entiende la tecnología blockchain y su aplicación en finanzas modernas.',
      categoria: 'tecnologia',
      nivel: 'Avanzado',
      duracion: '8 semanas',
      precio: '$129',
      imagen: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=250&fit=crop',
      instructor: 'Miguel Torres'
    }
  ]

  const categorias = [
    { value: 'all', label: 'Todos los cursos' },
    { value: 'desarrollo', label: 'Desarrollo' },
    { value: 'diseno', label: 'Diseño' },
    { value: 'marketing', label: 'Marketing' },
    { value: 'creativo', label: 'Creativo' },
    { value: 'tecnologia', label: 'Tecnología' }
  ]

  const filteredCursos = filter === 'all' ? cursos : cursos.filter(curso => curso.categoria === filter)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
      scale: 1.02,
      transition: { duration: 0.3 }
    }
  }

  return (
    <div className="section">
      <div className="container">
        <motion.div
          className="text-center mb-5 fade-in"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h1 className="display-5 fw-bold mb-3">Nuestros Cursos</h1>
          <p className="lead text-muted">Descubre nuestra amplia gama de cursos diseñados para impulsar tu carrera</p>
        </motion.div>

        {/* Filtros */}
        <motion.div
          className="d-flex justify-content-center mb-5 fade-in"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="btn-group flex-wrap" role="group">
            {categorias.map((cat, index) => (
              <motion.button
                key={cat.value}
                type="button"
                className={`btn ${filter === cat.value ? 'btn-primary' : 'btn-outline-primary'} me-2 mb-2`}
                onClick={() => setFilter(cat.value)}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Grid de cursos */}
        <motion.div
          className="row g-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {filteredCursos.map((curso, index) => (
            <div key={curso.id} className="col-lg-4 col-md-6">
              <motion.div
                className={`card h-100 ${index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}`}
                variants={cardVariants}
                whileHover="hover"
              >
                <div className="position-relative">
                  <motion.img
                    src={curso.imagen}
                    className="card-img-top"
                    alt={curso.nombre}
                    style={{ height: '200px', objectFit: 'cover' }}
                    initial={{ scale: 1.1 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                  <motion.div
                    className="position-absolute top-0 end-0 m-2"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.4, type: "spring" }}
                    viewport={{ once: true }}
                  >
                    <span className={`badge ${curso.nivel === 'Principiante' ? 'bg-success' : curso.nivel === 'Intermedio' ? 'bg-warning' : 'bg-danger'} text-white`}>
                      {curso.nivel}
                    </span>
                  </motion.div>
                </div>
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold">{curso.nombre}</h5>
                  <p className="card-text text-muted flex-grow-1">{curso.descripcion}</p>
                  <div className="mt-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <small className="text-muted">
                        <i className="fas fa-clock me-1"></i>{curso.duracion}
                      </small>
                      <small className="text-muted">
                        <i className="fas fa-user me-1"></i>{curso.instructor}
                      </small>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="h5 text-primary fw-bold mb-0">{curso.precio}</span>
                      <motion.button
                        className="btn btn-primary"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Inscribirse
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ))}
        </motion.div>

        {filteredCursos.length === 0 && (
          <motion.div
            className="text-center mt-5"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <h4 className="text-muted">No se encontraron cursos en esta categoría</h4>
            <motion.button
              className="btn btn-outline-primary mt-3"
              onClick={() => setFilter('all')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Ver todos los cursos
            </motion.button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Courses
