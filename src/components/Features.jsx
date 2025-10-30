import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

function Features() {
  const features = [
    {
      icon: '🚀',
      title: 'Aprendizaje Acelerado',
      description: 'Cursos diseñados para maximizar tu tiempo de estudio con metodologías probadas.'
    },
    {
      icon: '🎯',
      title: 'Enfoque Personalizado',
      description: 'Adapta tu aprendizaje a tus necesidades con rutas personalizadas y flexibles.'
    },
    {
      icon: '🌟',
      title: 'Certificación Reconocida',
      description: 'Obtén certificados avalados por expertos en la industria educativa.'
    },
    {
      icon: '💡',
      title: 'Innovación Constante',
      description: 'Mantente al día con las últimas tendencias y tecnologías emergentes.'
    }
  ]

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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    },
    hover: {
      y: -10,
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
          <h2 className="display-5 fw-bold mb-3">¿Por qué elegir Edumotion?</h2>
          <p className="lead text-muted">Descubre las ventajas que nos hacen únicos en el mundo educativo</p>
        </motion.div>
        <motion.div
          className="row g-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <motion.div
                className={`card h-100 text-center p-4 ${index % 2 === 0 ? 'slide-in-left' : 'slide-in-right'}`}
                variants={cardVariants}
                whileHover="hover"
              >
                <motion.div
                  className="feature-icon mb-3"
                  style={{ fontSize: '3rem' }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5, type: "spring" }}
                  viewport={{ once: true }}
                >
                  {feature.icon}
                </motion.div>
                <h5 className="card-title fw-bold">{feature.title}</h5>
                <p className="card-text text-muted">{feature.description}</p>
              </motion.div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Features
