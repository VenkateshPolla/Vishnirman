import React from 'react'
export default function Footer() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const links = ['home','about','services','projects','testimonials','contact']
  return (
    <footer className="border-top">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center justify-center w-9 h-9 rounded-xl border border-brand-600 bg-brand-50 text-brand-800 font-black tracking-tight">
              <span className="-mt-0.5">VN</span>
            </div>
            <span className="font-semibold">VISHNIRMAN</span>
          </div>
          <p className="mt-3 text-sm text-neutral-600 max-w-md">
            EPC and Design-Build partner for residential, commercial, and industrial projects.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            {links.map(id => (
              <li key={id}>
                <button onClick={() => scrollTo(id)} className="hover:underline capitalize">{id}</button>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Get in Touch</h4>
          <ul className="mt-3 space-y-2 text-sm text-neutral-700">
            <li>Email: info@vishnirman.co</li>
            <li>Phone: (+1) 555-0123</li>
            <li>Address: 123 Builder Ave, Columbus, OH</li>
          </ul>
        </div>
      </div>
      <div className="border-t py-6 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} VISHNIRMAN • All rights reserved.
      </div>
    </footer>
  )
}
