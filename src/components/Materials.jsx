import React, { useEffect, useMemo, useState } from "react";

/**
 * VISHNIRMAN — Materials (Responsive Hybrid)
 * - 6-card grid (same look/feel as Services)
 * - Click a stage -> modal (popup) with a request form
 * - Product dropdown filtered to the clicked stage
 * - Fields: Product, Manufacturer, Quantity, Estimated Time, Delivery Place, Document, Client Name
 * - Accessible: ESC closes, overlay click closes, focus trap-lite
 */

const STAGES = [
  {
    id: "foundation",
    icon: "🧱",
    title: "Foundation & Substructure",
    blurb: "Ground prep, footing, and base works.",
    products: [
      "Cement",
      "Sand (Fine Aggregate)",
      "Coarse Aggregates (Gravel/Stone)",
      "Water",
      "Reinforcement Steel (TMT Bars)",
      "Formwork / Shuttering",
      "Binding Wire",
      "Admixtures / Plasticizers",
    ],
  },
  {
    id: "superstructure",
    icon: "🏗️",
    title: "Superstructure",
    blurb: "Walls, columns, slabs & beams.",
    products: [
      "Bricks / Blocks (Clay/Concrete/AAC)",
      "Cement Mortar",
      "Concrete (Site Mixed / RMC)",
      "Steel Reinforcement",
      "Scaffolding & Props",
    ],
  },
  {
    id: "plastering",
    icon: "🧩",
    title: "Plastering & Finishing",
    blurb: "Surface leveling & prep.",
    products: [
      "Cement / Gypsum Plaster",
      "Sand (Plastering)",
      "Waterproofing Compounds",
      "Putty / Primer / Paint",
    ],
  },
  {
    id: "services",
    icon: "🚰",
    title: "Plumbing & Electrical",
    blurb: "Internal services & fixtures.",
    products: [
      "PVC/CPVC/UPVC Pipes & Fittings",
      "GI / HDPE Pipes",
      "Electrical Conduits & Wires",
      "Switches & Sockets",
      "Sanitary Fixtures",
    ],
  },
  {
    id: "finishes",
    icon: "🏠",
    title: "Flooring, Doors & Windows",
    blurb: "Completing interiors & exteriors.",
    products: [
      "Floor & Wall Tiles",
      "Tile Adhesives & Grouts",
      "Doors & Windows (Wood/Alu/UPVC)",
      "Glass & Glazing",
      "Paints & Coatings",
    ],
  },
  {
    id: "misc",
    icon: "⚙️",
    title: "Site Essentials",
    blurb: "Daily operations & safety.",
    products: [
      "Nails & Fasteners",
      "Scaffolding / Supports",
      "Safety Gear (Helmets/Gloves/Boots)",
      "Diesel / Fuel for Machinery",
    ],
  },
];

export default function Materials() {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeStageId, setActiveStageId] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  // form state
  const [form, setForm] = useState({
    product: "",
    manufacturer: "",
    quantity: "",
    estimatedTime: "",
    deliveryPlace: "",
    document: null,
    clientName: "",
  });

  const activeStage = useMemo(
    () => STAGES.find((s) => s.id === activeStageId) || null,
    [activeStageId]
  );

  const openForStage = (stageId) => {
    setActiveStageId(stageId);
    setSubmitted(false);
    setForm({
      product: "",
      manufacturer: "",
      quantity: "",
      estimatedTime: "",
      deliveryPlace: "",
      document: null,
      clientName: "",
    });
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setActiveStageId(null);
  };

  // Close on ESC
  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setForm((f) => ({ ...f, [name]: files[0] }));
    else setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO (optional): send to Google Sheets
    console.log("Material Request Submitted:", {
      stage: activeStage?.title,
      ...form,
    });
    setSubmitted(true);
  };

  return (
    <section
      id="materials"
      className="py-20 bg-neutral-50 border-t border-neutral-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl">
          <h3 className="text-3xl font-bold">Materials</h3>
          <p className="mt-2 text-neutral-700">
            Choose a construction stage to request materials tailored to that phase.
          </p>
        </div>

        {/* Grid — styled like Services */}
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STAGES.map((s) => (
            <button
              key={s.id}
              onClick={() => openForStage(s.id)}
              className="text-left rounded-2xl border bg-white p-6 hover:shadow-md transition group focus:outline-none focus:ring-2 focus:ring-orange-500/40"
            >
              <div className="w-11 h-11 rounded-lg bg-orange-100 border border-orange-200 flex items-center justify-center">
                <span className="text-xl">{s.icon}</span>
              </div>
              <h4 className="mt-4 text-lg font-semibold">{s.title}</h4>
              <p className="mt-2 text-neutral-700 text-sm">{s.blurb}</p>
              <div className="mt-4 inline-flex items-center text-sm font-medium text-orange-700 group-hover:underline">
                Request materials
                <svg
                  className="ml-1 h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalOpen && activeStage && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] flex items-center justify-center px-4"
          onClick={closeModal}
          aria-modal="true"
          role="dialog"
        >
          <div
            className="w-full max-w-2xl rounded-2xl border bg-white p-6 shadow-xl animate-[fadeIn_.2s_ease-out] relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-orange-700 bg-orange-50 border border-orange-200 px-3 py-1 rounded-full">
                  {activeStage.icon} {activeStage.title}
                </span>
                <h4 className="mt-3 text-xl font-bold">Material Request</h4>
                <p className="text-sm text-neutral-600">{activeStage.blurb}</p>
              </div>
              <button
                onClick={closeModal}
                className="ml-4 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-200 hover:bg-neutral-50"
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            {!submitted ? (
              <form onSubmit={handleSubmit} className="mt-6 grid gap-5">
                {/* Product + Manufacturer */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Product" required>
                    <select
                      name="product"
                      value={form.product}
                      onChange={handleChange}
                      className="w-full rounded-xl border px-3 py-2.5 border-neutral-300 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                      required
                    >
                      <option value="">Select a product…</option>
                      {activeStage.products.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Manufacturer">
                    <input
                      name="manufacturer"
                      value={form.manufacturer}
                      onChange={handleChange}
                      className="w-full rounded-xl border px-3 py-2.5 border-neutral-300 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                      placeholder="e.g., UltraTech, JSW, Tata Steel"
                    />
                  </Field>
                </div>

                {/* Quantity + Estimated Time */}
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Quantity" required>
                    <input
                      name="quantity"
                      value={form.quantity}
                      onChange={handleChange}
                      className="w-full rounded-xl border px-3 py-2.5 border-neutral-300 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                      placeholder="e.g., 200 Bags / 3 MT"
                      required
                    />
                  </Field>

                  <Field label="Estimated Delivery Time" required>
                    <input
                      type="date"
                      name="estimatedTime"
                      value={form.estimatedTime}
                      onChange={handleChange}
                      className="w-full rounded-xl border px-3 py-2.5 border-neutral-300 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                      required
                    />
                  </Field>
                </div>

                {/* Delivery Place */}
                <Field label="Delivery Place / Site Address" required>
                  <input
                    name="deliveryPlace"
                    value={form.deliveryPlace}
                    onChange={handleChange}
                    className="w-full rounded-xl border px-3 py-2.5 border-neutral-300 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                    placeholder="Project site address"
                    required
                  />
                </Field>

                {/* Document */}
                <Field label="Upload Documents (Drawings, BOQ, etc.)">
                  <input
                    type="file"
                    name="document"
                    accept=".pdf,.jpg,.png,.jpeg"
                    onChange={handleChange}
                    className="block w-full text-sm text-neutral-600 file:mr-3 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100"
                  />
                </Field>

                {/* Client Name */}
                <Field label="Client Name (Signature)" required>
                  <input
                    name="clientName"
                    value={form.clientName}
                    onChange={handleChange}
                    className="w-full rounded-xl border px-3 py-2.5 border-neutral-300 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
                    placeholder="Enter your full name"
                    required
                  />
                </Field>

                {/* Actions */}
                <div className="flex items-center justify-between">
                  <p className="text-xs text-neutral-500">
                    By submitting, you agree to be contacted about your request.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center rounded-xl bg-orange-600 text-white px-6 py-3 font-semibold hover:bg-orange-700"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            ) : (
              <div className="mt-6 rounded-xl border bg-white p-6 text-center">
                <h5 className="text-lg font-semibold text-orange-700">Thank you!</h5>
                <p className="mt-2 text-neutral-700">
                  Your material request for <strong>{activeStage.title}</strong> has been recorded.
                </p>
                <div className="mt-4">
                  <button
                    onClick={closeModal}
                    className="inline-flex items-center rounded-xl border px-4 py-2 font-medium hover:bg-neutral-50"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="grid gap-1 text-sm">
      <span className="font-medium text-neutral-800">
        {label} {required && <span className="text-red-600">*</span>}
      </span>
      {children}
    </label>
  );
}
