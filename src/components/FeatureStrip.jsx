import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerChildren } from "../motion/variants";

export default function FeatureStrip() {
  const features = [
    "Advanced Property Search & Filters",
    "Lead Capture & Inquiry Management",
    "Custom Agent & Admin Dashboards",
    "Wishlist & Recently Viewed Properties",
    "SEO-Ready Architecture",
    "Scalable for Multi-Agent Use",
  ];

  return (
    <section
      id="capabilities"
      className="py-24 bg-gradient-to-r from-accent/10 via-accent/5 to-transparent"
    >
      <div className="max-w-container mx-auto px-6 space-y-12">
        {/* Header */}
        <motion.div
          className="max-w-2xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label mb-3">Platform Capabilities</p>
          <h2 className="text-3xl md:text-4xl font-semibold">
            Built for Real-World Real Estate Use
          </h2>
          <p className="mt-4 text-muted">
            The platform is designed to handle real listings, real agents, and
            real buyer inquiries, not just static pages.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature}
              variants={fadeUp}
              className="flex items-start gap-4"
            >
              <span className="mt-2 h-0.5 w-4 bg-accent" />
              <p className="text-muted text-sm leading-relaxed">{feature}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
