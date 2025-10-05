import React from 'react'
const items = [
  { title: 'Skyline Residences', tag: 'Residential', img: '/images/project1.jpg' },
  { title: 'Apex Corporate Park', tag: 'Commercial', img: '/images/project2.jpg' },
  { title: 'GreenLine Villas', tag: 'Residential', img: '/images/project3.jpg' },
  { title: 'Metro Crown Mall', tag: 'Retail', img: '/images/project4.jpg' },
  { title: 'Nova Tech Campus', tag: 'Industrial', img: '/images/project5.jpg' },
  { title: 'Riverview Towers', tag: 'High-Rise', img: '/images/project6.jpg' },
]
export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-neutral-50 border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h3 className="text-3xl font-bold">Projects</h3>
          <p className="mt-2 text-neutral-700">A snapshot of our recent work.</p>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p, i) => <ProjectCard key={i} {...p} />)}
        </div>
      </div>
    </section>
  )
}
function ProjectCard({ title, tag, img }) {
  return (
    <div className="rounded-2xl overflow-hidden border bg-white group">
      <div className="aspect-[4/3] overflow-hidden">
        <img src={img} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition" />
      </div>
      <div className="p-4">
        <div className="text-xs uppercase tracking-wider text-brand-700 font-semibold">{tag}</div>
        <h5 className="mt-1 font-semibold">{title}</h5>
      </div>
    </div>
  )
}
