import React, { useState, useEffect } from 'react'
const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'materials', label: 'Materials' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0.01 })
    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    return () => obs.disconnect()
  }, [])
  const scrollTo = (id) => {
    setOpen(false)
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth' })
  }
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <a href="#home" className="flex items-center space-x-2">
  <img
    src="/images/hero.jpg"
    alt="Vishnirman Logo"
    className="h-12 w-auto"
  />
</a>

          <div className="hidden sm:block">
            <h1 className="text-lg font-semibold tracking-tight">VISHNIRMAN</h1>
            <p className="text-xs text-neutral-500 -mt-1">Design · Build · Deliver</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-1">
          {sections.map(s => (
            <button key={s.id} onClick={() => scrollTo(s.id)} className={`px-3 py-2 rounded-full text-sm transition hover:bg-neutral-100 ${active === s.id ? 'text-brand-700 font-semibold' : 'text-neutral-700'}`}>
              {s.label}
            </button>
          ))}
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact') }} className="ml-2 inline-flex items-center rounded-full border border-brand-600 px-4 py-2 text-sm font-medium text-brand-800 hover:bg-brand-50">
            Get a Quote
          </a>
        </nav>
        <button onClick={() => setOpen(v => !v)} className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-neutral-300" aria-label="Toggle menu">
          <span className="sr-only">Menu</span>
          <div className="relative w-5 h-5">
            <span className={`absolute left-0 right-0 h-0.5 bg-neutral-800 transition-transform ${open ? 'top-2.5 rotate-45' : 'top-1'}`} />
            <span className={`absolute left-0 right-0 h-0.5 bg-neutral-800 transition-opacity top-2.5 ${open ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`absolute left-0 right-0 h-0.5 bg-neutral-800 transition-transform ${open ? 'top-2.5 -rotate-45' : 'top-4'}`} />
          </div>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-neutral-200 bg-white">
          <div className="px-4 py-3 grid gap-1">
            {sections.map(s => (
              <button key={s.id} onClick={() => scrollTo(s.id)} className={`w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-100 ${active === s.id ? 'text-brand-700 font-semibold' : 'text-neutral-700'}`}>
                {s.label}
              </button>
            ))}
            <button onClick={() => scrollTo('contact')} className="mt-2 inline-flex items-center justify-center rounded-lg border border-brand-600 px-4 py-2 text-sm font-medium text-brand-800 hover:bg-brand-50">
              Get a Quote
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
