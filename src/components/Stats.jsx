import React from 'react'
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

function Stats() {
  const stats = [
    { number: '10,000+', label: 'Estudiantes' },
    { number: '500+', label: 'Cursos' },
    { number: '95%', label: 'Satisfacción' },
    { number: '50+', label: 'Expertos' }
  ]

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="section" style={{ background: 'var(--primary-gradient)', color: 'white' }}>
      <div className="container">
        <div className="row g-4 text-center" ref={ref}>
          {stats.map((stat, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <motion.div
                className="stat-item fade-in"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
              >
                <motion.h3
                  className="display-4 fw-bold mb-2"
                  initial={{ y: 20 }}
                  animate={isInView ? { y: 0 } : { y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                >
                  {stat.number}
                </motion.h3>
                <motion.p
                  className="h5 mb-0"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.5 }}
                >
                  {stat.label}
                </motion.p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stats
