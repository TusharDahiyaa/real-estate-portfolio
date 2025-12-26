import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerChildren } from "../motion/variants";

export default function CredibilityDetails() {
  const details = [
    {
      label: "Client Type",
      value: "Brokers, Developers, Real Estate Agencies",
    },
    {
      label: "Project Scope",
      value: "Custom real estate websites and platforms",
    },
    {
      label: "Availability",
      value: "Limited projects at a time for quality delivery",
    },
    {
      label: "Post-Launch Support",
      value: "Ongoing support and maintenance available",
    },
    {
      label: "Working Style",
      value: "Direct communication, no middle layers",
    },
    {
      label: "Timezone",
      value: "IST (flexible for international clients)",
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-container mx-auto px-6 space-y-12">
        {/* Header */}
        <motion.div
          className="max-w-2xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label mb-3">Working Details</p>
          <h2 className="text-3xl md:text-4xl font-semibold">
            What to Expect When Working With Me
          </h2>
          <p className="mt-4 text-muted">
            Clear expectations, direct communication, and a focus on long-term
            reliability rather than quick fixes.
          </p>
        </motion.div>

        {/* Details Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {details.map((item) => (
            <motion.div
              key={item.label}
              variants={fadeUp}
              className="bg-white border border-accent/15 rounded-xl p-6 shadow-sm"
            >
              <p className="text-sm text-muted uppercase tracking-wide">
                {item.label}
              </p>
              <p className="mt-2 font-medium">{item.value}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
