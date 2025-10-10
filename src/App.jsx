import React from 'react'
import Intro from './components/Intro.jsx'
import Navbar from './components/Navbar.jsx'
import Materials from './components/Materials.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import Testimonials from './components/Testimonials.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen font-sans bg-white text-neutral-900">
      <Intro />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Materials />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
