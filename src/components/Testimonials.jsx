import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

function Testimonials() {
  const testimonials = [
    {
      name: 'Elquin Leguizamon',
      role: 'Desarrollador Web',
      content: 'Edumotion transformó mi carrera. Los cursos son increíblemente prácticos y los instructores son expertos reales.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Andres Arias',
      role: 'Emprendedor',
      content: 'La flexibilidad de los cursos me permitió aprender mientras trabajaba. ¡Altamente recomendado!',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Ingrid Rodriguez',
      role: 'Diseñadora UX',
      content: 'Los proyectos prácticos y el enfoque visual hicieron que aprender fuera divertido y efectivo.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    {
      name: 'Viviana Niño',
      role: 'Estudiante',
      content: 'La experiencia de aprendizaje es única. Los cursos están diseñados para el mundo real y me han preparado perfectamente.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.2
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
      y: -5,
      scale: 1.02,
      transition: { duration: 0.3 }
    }
  }

  return (
    <section className="section bg-light">
      <div className="container">
        <motion.div
          className="text-center mb-5 fade-in"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="display-5 fw-bold mb-3">Lo que dicen nuestros estudiantes</h2>
          <p className="lead text-muted">Historias reales de transformación profesional</p>
        </motion.div>
        <motion.div
          className="row g-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {testimonials.map((testimonial, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <motion.div
                className={`card h-100 p-4 ${index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}`}
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.div
                  className="d-flex align-items-center mb-3"
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  <motion.img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="rounded-circle me-3"
                    style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: 0.3, duration: 0.4, type: "spring" }}
                    viewport={{ once: true }}
                  />
                  <div>
                    <h6 className="mb-0 fw-bold">{testimonial.name}</h6>
                    <small className="text-muted">{testimonial.role}</small>
                  </div>
                </motion.div>
                <motion.p
                  className="card-text"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  viewport={{ once: true }}
                >
                  "{testimonial.content}"
                </motion.p>
                <motion.div
                  className="text-warning"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.5, duration: 0.4, type: "spring" }}
                  viewport={{ once: true }}
                >
                  {'★'.repeat(5)}
                </motion.div>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
