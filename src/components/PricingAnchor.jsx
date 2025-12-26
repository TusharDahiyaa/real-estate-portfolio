import React from "react";
import { motion } from "framer-motion";
import { fadeUp } from "../motion/variants";

export default function PricingAnchor() {
  return (
    <section id="pricing" className="bg-surface py-32 border-y border-border">
      <div className="max-w-container mx-auto px-6 text-center space-y-10">
        {/* Section label */}
        <motion.p
          className="section-label"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          Pricing
        </motion.p>

        {/* Main pricing statement */}
        <motion.h3
          className="text-3xl md:text-4xl font-semibold leading-snug max-w-4xl mx-auto"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="py-1">
            Real estate website projects typically start from{" "}
          </span>
          <span className="text-accent border-b-2 border-accent pb-1">
            ₹50,000
          </span>
          .
          <br className="hidden md:block" />
          <div className="mt-6">
            Final pricing depends on features, integrations, and scale.
          </div>
        </motion.h3>

        {/* Supporting context */}
        <motion.p
          className="text-muted max-w-2xl mx-auto text-lg"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          Each project is scoped individually to ensure the platform fits your
          business goals rather than forcing you into a fixed package.
        </motion.p>
      </div>
    </section>
  );
}
