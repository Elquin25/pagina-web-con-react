import React from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import NavbarComp from './components/NavbarComp'
import Footer from './components/Footer'
import Home from './pages/Home'
import Courses from './pages/Courses'
import About from './pages/About'
import Contact from './pages/Contact'
import './App.css'

function App() {
  const location = useLocation()

  // Scroll to top when route changes
  React.useEffect(() => {
    window.scrollTo(0, 0)
  }, [location])

  return (
    <div className="app-container">
      <NavbarComp />
      <div className="navbar-spacer"></div>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cursos" element={<Courses />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
