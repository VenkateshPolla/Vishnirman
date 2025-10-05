import React, { useState } from 'react'
export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true) }
  return (
    <section id="contact" className="py-20 bg-neutral-50 border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h3 className="text-3xl font-bold">Contact</h3>
          <p className="mt-2 text-neutral-700">Let's discuss your project.</p>
        </div>
        <div className="mt-10 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-4">
            <Line label="Phone" value="(+1) 555-0123" />
            <Line label="Email" value="info@vishnirman.co" />
            <Line label="Office" value="123 Builder Ave, Columbus, OH" />
            <p className="text-sm text-neutral-600">Mon-Fri: 9:00 AM - 6:00 PM, Sat: 10:00 AM - 2:00 PM</p>
          </div>
          <div className="lg:col-span-2">
            {!submitted ? (
              <form name="quote" data-netlify="true" onSubmit={onSubmit} className="rounded-2xl border bg-white p-6 grid gap-4">
                <input type="hidden" name="form-name" value="quote" />
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Full Name" required><input name="name" required className="input" placeholder="John Doe" /></Field>
                  <Field label="Email" required><input name="email" type="email" required className="input" placeholder="john@company.com" /></Field>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Phone" required><input name="phone" required className="input" placeholder="(+1) 555-0123" /></Field>
                  <Field label="Service of Interest">
                    <select name="service" className="input">
                      <option value="">Select...</option>
                      <option>Civil Construction</option>
                      <option>Interior Fit-Outs</option>
                      <option>Renovations</option>
                      <option>MEP Works</option>
                      <option>Project Management</option>
                      <option>Design & Approvals</option>
                    </select>
                  </Field>
                </div>
                <Field label="Project Brief"><textarea name="message" rows="4" className="input" placeholder="Site location, scope, built-up area, timeline..."></textarea></Field>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-neutral-500">By submitting, you agree to be contacted about your inquiry.</p>
                  <button type="submit" className="inline-flex items-center rounded-xl bg-brand-600 text-white px-5 py-2.5 font-medium hover:bg-brand-700">Submit</button>
                </div>
              </form>
            ) : (
              <div className="rounded-2xl border bg-white p-6">
                <h4 className="text-lg font-semibold">Thanks! Your request has been noted.</h4>
                <p className="mt-2 text-sm text-neutral-700">Our team will reach out within 24-48 hours.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
function Line({ label, value }) {
  return (
    <div className="text-sm">
      <div className="text-neutral-500">{label}</div>
      <div className="font-medium">{value}</div>
    </div>
  )
}
function Field({ label, required, children }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium">
        {label} {required && <span className="text-red-600">*</span>}
      </span>
      {children}
    </label>
  )
}
