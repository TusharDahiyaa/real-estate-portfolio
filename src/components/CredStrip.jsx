import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerChildren } from "../motion/variants";

export default function CredStrip() {
  const points = [
    "End-to-end design and development",
    "Production-ready architecture",
    "Built specifically for real estate businesses",
    "Scalable for brokers, developers, and agencies",
  ];

  return (
    <section className="bg-surface py-12 border-y border-border">
      <div className="max-w-container mx-auto px-6">
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {points.map((point) => (
            <motion.div
              key={point}
              className="text-sm text-muted font-medium border-b-2 border-b-slate-400 p-2 self-end"
              variants={fadeUp}
            >
              {point}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
