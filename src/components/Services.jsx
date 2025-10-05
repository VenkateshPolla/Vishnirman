import React from 'react'
const items = [
  { title: 'Civil Construction', text: 'Foundations, RCC, steel structures, and superstructure execution.' },
  { title: 'Interior Fit-Outs', text: 'Turnkey interiors for offices, retail, and premium residences.' },
  { title: 'Renovations', text: 'Phased refurbishments with minimal downtime for occupants.' },
  { title: 'MEP Works', text: 'HVAC, electrical, plumbing and fire systems.' },
  { title: 'Project Management', text: 'Scheduling, vendor management, QA/QC, and reporting.' },
  { title: 'Design and Approvals', text: 'Architectural, structural, and statutory approvals support.' },
]
export default function Services() {
  return (
    <section id="services" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h3 className="text-3xl font-bold">Services</h3>
          <p className="mt-2 text-neutral-700">End-to-end capabilities for any scale.</p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(s => <ServiceCard key={s.title} {...s} />)}
        </div>
      </div>
    </section>
  )
}
function ServiceCard({ title, text }) {
  return (
    <div className="rounded-2xl border bg-white p-6 group hover:shadow-md transition">
      <div className="w-10 h-10 rounded-lg bg-brand-100 border border-brand-200 flex items-center justify-center">
        <span className="text-brand-700">⚒️</span>
      </div>
      <h4 className="mt-4 text-lg font-semibold">{title}</h4>
      <p className="mt-2 text-neutral-700 text-sm">{text}</p>
    </div>
  )
}
