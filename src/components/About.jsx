import React from 'react'
export default function About() {
  return (
    <section id="about" className="py-20 bg-neutral-50 border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h3 className="text-3xl font-bold">About Us</h3>
          <p className="mt-2 text-neutral-700">We turn drawings into durable realities.</p>
        </div>
        <div className="mt-8 grid lg:grid-cols-3 gap-8">
          <Card title="Design-Build" text="Single-point accountability from concept to handover for better outcomes." />
          <Card title="Safety First" text="Zero-compromise site safety with audits and certified supervisors." />
          <Card title="Transparent Budgeting" text="Milestone schedules, BOQ costing, and weekly progress reports." />
        </div>
      </div>
    </section>
  )
}
function Card({ title, text }) {
  return (
    <div className="rounded-2xl border bg-white p-6 hover:shadow-md transition">
      <h4 className="text-lg font-semibold">{title}</h4>
      <p className="mt-2 text-neutral-700 text-sm">{text}</p>
    </div>
  )
}
