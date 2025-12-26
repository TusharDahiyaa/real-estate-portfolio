import React, { useState } from "react";
import { motion } from "framer-motion";
import { fadeUp, scaleFade } from "../motion/variants";
import toast from "react-hot-toast";

const ENDPOINT = import.meta.env.VITE_GOOGLE_URL;

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "Broker",
    location: "",
    project: "",
    company: "", // honeypot
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [openType, setOpenType] = useState(false);

  const BUSINESS_TYPES = ["Broker", "Developer", "Agency"];

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;

    setLoading(true);

    try {
      const body = new URLSearchParams(form).toString();

      await fetch(ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
      });

      toast.success("Message sent successfully");
      setSuccess(true);

      setForm({
        name: "",
        email: "",
        phone: "",
        businessType: "Broker",
        location: "",
        project: "",
      });
    } catch (err) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="py-28 bg-gradient-to-tr from-accent/15 via-accent/5 to-transparent"
    >
      <div className="max-w-container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* LEFT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="section-label mb-3">Get in Touch</p>
            <h2 className="text-3xl md:text-4xl font-semibold">
              Have a Real Estate Project in Mind?
            </h2>
            <p className="mt-4 text-muted max-w-md">
              Share a few details and I’ll get back to you with next steps. No
              spam. No pressure.
            </p>
          </motion.div>

          {/* FORM */}
          <motion.div
            className="bg-surface border border-accent/15 rounded-xl p-8 shadow-sm"
            variants={scaleFade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {success ? (
              <div className="text-center space-y-4 py-10">
                <div className="text-accent text-3xl">✓</div>
                <h3 className="text-xl font-semibold">Message sent</h3>
                <p className="text-muted">
                  Thanks for reaching out. I’ll personally review your request
                  and respond shortly.
                </p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="space-y-6 rounded-lg bg-accent/5 p-5 border border-accent/10">
                  {" "}
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-muted mb-2">
                      Name *
                    </label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      className="input-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-muted mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      className="input-base"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-muted mb-2">
                      Phone <span className="text-xs">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      className="input-base"
                    />
                  </div>
                  <div className="relative">
                    <label className="block text-xs uppercase tracking-wide text-muted mb-2">
                      Business Type *
                    </label>

                    <button
                      type="button"
                      onClick={() => setOpenType((v) => !v)}
                      className="input-base flex items-center justify-between"
                    >
                      <span>{form.businessType}</span>
                      <span className="text-muted">▾</span>
                    </button>

                    {openType && (
                      <div className="absolute z-20 mt-2 w-full rounded-lg border border-accent/20 bg-white shadow-lg overflow-hidden">
                        {BUSINESS_TYPES.map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => {
                              setForm({ ...form, businessType: type });
                              setOpenType(false);
                            }}
                            className={`w-full text-left px-4 py-2 text-sm transition ${
                              form.businessType === type
                                ? "bg-accent text-white"
                                : "hover:bg-accent/10"
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-muted mb-2">
                      Location *
                    </label>
                    <input
                      name="location"
                      value={form.location}
                      onChange={handleChange}
                      className="input-base"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wide text-muted mb-2">
                      Tell me about your project
                    </label>
                    <textarea
                      name="project"
                      rows="4"
                      value={form.project}
                      onChange={handleChange}
                      className="input-base"
                    />
                  </div>
                  {/* Honeypot field (hidden) */}
                  <input
                    type="text"
                    name="company"
                    value={form.company || ""}
                    onChange={handleChange}
                    className="hidden"
                    tabIndex="-1"
                    autoComplete="off"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-gradient-to-r from-accent to-accent-hover py-3.5 text-white font-semibold tracking-wide transition hover:opacity-95 disabled:opacity-60"
                  >
                    {loading ? "Sending..." : "Request a Consultation"}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
