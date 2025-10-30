import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion'

function HeroSection() {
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

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: 0.8
      }
    },
    hover: {
      scale: 1.05,
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.95 }
  }

  return (
    <section className="hero-section">
      <motion.div
        className="hero-overlay"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          className="display-4 fw-bold mb-4"
          variants={itemVariants}
        >
          Bienvenido a Edumotion
        </motion.h1>
        <motion.p
          className="lead mb-4"
          variants={itemVariants}
        >
          Formación digital, flexible y visualmente atractiva para el futuro del aprendizaje.
        </motion.p>
        <motion.div
          className="d-flex justify-content-center gap-3 flex-wrap"
          variants={itemVariants}
        >
          <motion.a
            href="/cursos"
            className="btn btn-primary btn-lg pulse"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Ver Cursos
          </motion.a>
          <motion.a
            href="/about"
            className="btn btn-outline-primary btn-lg"
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
          >
            Conoce Más
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
