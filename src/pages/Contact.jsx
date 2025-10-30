import React, { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    telefono: '',
    asunto: '',
    mensaje: ''
  })
  const [enviado, setEnviado] = useState(false)
  const [errores, setErrores] = useState({})

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value })
    // Limpiar error cuando el usuario empiece a escribir
    if (errores[e.target.name]) {
      setErrores({ ...errores, [e.target.name]: '' })
    }
  }

  const validarFormulario = () => {
    const nuevosErrores = {}
    if (!form.nombre.trim()) nuevosErrores.nombre = 'El nombre es requerido'
    if (!form.email.trim()) nuevosErrores.email = 'El email es requerido'
    else if (!/\S+@\S+\.\S+/.test(form.email)) nuevosErrores.email = 'Email inválido'
    if (!form.mensaje.trim()) nuevosErrores.mensaje = 'El mensaje es requerido'
    return nuevosErrores
  }

  const handleSubmit = e => {
    e.preventDefault()
    const nuevosErrores = validarFormulario()
    if (Object.keys(nuevosErrores).length === 0) {
      setEnviado(true)
      // Aquí iría la lógica para enviar el formulario
    } else {
      setErrores(nuevosErrores)
    }
  }

  const infoContacto = [
    {
      icon: '📧',
      titulo: 'Email',
      detalle: 'info@edumotion.com',
      descripcion: 'Respuesta en 24 horas'
    },
    {
      icon: '📞',
      titulo: 'Teléfono',
      detalle: '+1 (555) 123-4567',
      descripcion: 'Lun-Vie 9AM-6PM'
    },
    {
      icon: '📍',
      titulo: 'Oficina',
      detalle: 'Calle Innovación 123',
      descripcion: 'Madrid, España'
    },
    {
      icon: '💬',
      titulo: 'Chat en Vivo',
      detalle: 'Disponible 24/7',
      descripcion: 'Soporte instantáneo'
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section" style={{ background: 'var(--accent-gradient)' }}>
        <div className="hero-overlay">
          <h1 className="display-4 fw-bold mb-4">Contáctanos</h1>
          <p className="lead mb-4">
            ¿Tienes preguntas? Estamos aquí para ayudarte.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="row g-5">
            {/* Información de Contacto */}
            <div className="col-lg-4 slide-in-left">
              <h2 className="display-6 fw-bold mb-4">Hablemos</h2>
              <p className="text-muted mb-4">
                Estamos comprometidos en proporcionarte la mejor experiencia educativa.
                No dudes en contactarnos para cualquier consulta.
              </p>

              <div className="mb-4">
                {infoContacto.map((info, index) => (
                  <div key={index} className="d-flex align-items-start mb-3">
                    <div className="me-3" style={{ fontSize: '1.5rem' }}>
                      {info.icon}
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">{info.titulo}</h6>
                      <p className="mb-0 text-primary">{info.detalle}</p>
                      <small className="text-muted">{info.descripcion}</small>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mapa embebido */}
              <div className="mt-4">
                <h6 className="fw-bold mb-3">Encuéntranos</h6>
                <div style={{ borderRadius: '15px', overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.552!2d-3.7038!3d40.4168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd422997800a3c81%3A0xc436dec1618c2269!2sMadrid%2C%20Spain!5e0!3m2!1sen!2s!4v1703123456789!5m2!1sen!2s"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Ubicación de Edumotion"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Formulario de Contacto */}
            <div className="col-lg-8 slide-in-right">
              <div className="card p-4 shadow">
                <h3 className="card-title fw-bold mb-4">Envíanos un mensaje</h3>

                {!enviado ? (
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Nombre *</label>
                        <input
                          type="text"
                          className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                          name="nombre"
                          value={form.nombre}
                          onChange={handleChange}
                          placeholder="Tu nombre completo"
                        />
                        {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Email *</label>
                        <input
                          type="email"
                          className={`form-control ${errores.email ? 'is-invalid' : ''}`}
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="tu@email.com"
                        />
                        {errores.email && <div className="invalid-feedback">{errores.email}</div>}
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Teléfono</label>
                        <input
                          type="tel"
                          className="form-control"
                          name="telefono"
                          value={form.telefono}
                          onChange={handleChange}
                          placeholder="+34 600 000 000"
                        />
                      </div>

                      <div className="col-md-6">
                        <label className="form-label fw-semibold">Asunto</label>
                        <select
                          className="form-select"
                          name="asunto"
                          value={form.asunto}
                          onChange={handleChange}
                        >
                          <option value="">Selecciona un asunto</option>
                          <option value="informacion">Información general</option>
                          <option value="soporte">Soporte técnico</option>
                          <option value="ventas">Ventas y precios</option>
                          <option value="certificaciones">Certificaciones</option>
                          <option value="otros">Otros</option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label className="form-label fw-semibold">Mensaje *</label>
                        <textarea
                          className={`form-control ${errores.mensaje ? 'is-invalid' : ''}`}
                          rows="5"
                          name="mensaje"
                          value={form.mensaje}
                          onChange={handleChange}
                          placeholder="Cuéntanos cómo podemos ayudarte..."
                        ></textarea>
                        {errores.mensaje && <div className="invalid-feedback">{errores.mensaje}</div>}
                      </div>
                    </div>

                    <div className="mt-4">
                  <button type="submit" className="btn btn-primary btn-lg px-4">
                        <i className="fas fa-paper-plane me-2"></i>
                        Enviar Mensaje
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="text-center py-5">
                    <div className="mb-4" style={{ fontSize: '4rem' }}>✅</div>
                    <h4 className="text-success fw-bold mb-3">¡Mensaje enviado!</h4>
                    <p className="text-muted mb-4">
                      Gracias por contactarte con Edumotion. Hemos recibido tu mensaje y te responderemos
                      lo antes posible, generalmente dentro de 24 horas.
                    </p>
                    <button
                      className="btn btn-outline-primary"
                      onClick={() => {
                        setEnviado(false)
                        setForm({ nombre: '', email: '', telefono: '', asunto: '', mensaje: '' })
                      }}
                    >
                      Enviar otro mensaje
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
