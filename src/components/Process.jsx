import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerChildren } from "../motion/variants";

export default function Process() {
  const steps = [
    {
      title: "Discovery & Requirements",
      desc: "We clarify your business goals, target audience, and platform requirements before any design or development begins.",
    },
    {
      title: "Design & Architecture",
      desc: "I design a clean, conversion-focused interface and plan the platform structure for scalability and performance.",
    },
    {
      title: "Development & Integration",
      desc: "The platform is built using production-ready architecture, with features tailored to real estate workflows.",
    },
    {
      title: "Launch & Ongoing Support",
      desc: "After launch, I provide support, fixes, and improvements to ensure long-term reliability.",
    },
  ];

  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-container mx-auto px-6 space-y-16">
        {/* Header */}
        <motion.div
          className="max-w-2xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label mb-3">Process</p>
          <h2 className="text-3xl md:text-4xl font-semibold">
            <span className="text-primary">How I Work With</span>{" "}
            <span className="text-accent">Real Estate Clients</span>
          </h2>
          <p className="mt-4 text-muted">
            A structured, transparent process designed to deliver reliable
            results without unnecessary complexity.
          </p>
        </motion.div>

        {/* Steps */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              variants={fadeUp}
              className="bg-surface border border-accent/15 rounded-xl p-6 shadow-sm"
            >
              <span className="text-accent font-semibold text-sm tracking-widest">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
