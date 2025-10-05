import React from 'react'
export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h3 className="text-3xl font-bold">What Clients Say</h3>
          <p className="mt-2 text-neutral-700">Real feedback from real handovers.</p>
        </div>
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          <Card quote="Delivered ahead of schedule and within budget. Excellent workmanship." author="Priya K., COO" />
          <Card quote="Professional team with crisp communication and quality finish." author="Rahul S., Director" />
        </div>
      </div>
    </section>
  )
}
function Card({ quote, author }) {
  return (
    <div className="rounded-2xl border bg-white p-6">
      <p className="text-neutral-800 italic">"{quote}"</p>
      <p className="mt-4 text-sm font-semibold">{author}</p>
    </div>
  )
}
