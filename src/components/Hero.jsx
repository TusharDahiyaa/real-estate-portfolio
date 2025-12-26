import React from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  scaleFade,
  staggerChildren,
  hoverLift,
} from "../motion/variants";
import skylineProperty from "../assets/skyline-details-page.png";
import skylineListings from "../assets/skyline-listings.png";

export default function Hero() {
  return (
    <section className="bg-hero-bg text-white min-h-[100vh] flex items-center">
      <div className="max-w-container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT: TEXT */}
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.p
            className="uppercase tracking-widest text-xs text-hero-muted mb-4"
            variants={fadeUp}
          >
            Real Estate Website Specialist
          </motion.p>

          <motion.h1
            className="text-4xl md:text-6xl font-bold leading-tight"
            variants={fadeUp}
          >
            High-Conversion Real Estate Websites
            <br />
            <span className="text-accent-light">
              for Brokers and Property Businesses
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 text-lg text-hero-muted max-w-xl"
            variants={fadeUp}
          >
            I design and build production-ready real estate platforms that help
            brokers showcase properties, capture leads, and scale online.
          </motion.p>

          <motion.div className="mt-10 flex gap-4" variants={fadeUp}>
            <motion.a
              href="https://skylinerealestate.vercel.app"
              rel="noopener noreferrer"
              target="_blank"
              className="btn-primary-hero px-7 py-3.5"
              whileHover={{
                boxShadow: "0 14px 36px rgba(37,99,235,0.18)",
                y: -2,
              }}
            >
              View Live Demo
            </motion.a>

            <motion.a
              href="#contact"
              className="btn-secondary-hero opacity-90"
              whileHover={{
                borderColor: "rgba(37,99,235,0.95)",
                backgroundColor: "rgba(255,255,255,0.04)",
              }}
            >
              Discuss Your Project
            </motion.a>
          </motion.div>
        </motion.div>

        {/* RIGHT: VISUAL BLOCK */}
        <div className="hidden md:block">
          <motion.div
            className="relative"
            variants={scaleFade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {/* soft ambient glow */}
            <div className="absolute inset-0 bg-blue-500/5 blur-2xl rounded-3xl" />

            {/* secondary (listings) – background */}
            <motion.img
              src={skylineListings}
              alt="Skyline Realty listings page"
              className="absolute -top-12 -left-12 w-[70%] rounded-xl shadow-lg border border-white/10 opacity-90"
              variants={fadeUp}
            />

            {/* primary (property detail) – foreground */}
            <motion.img
              src={skylineProperty}
              alt="Skyline Realty property detail page"
              className="relative z-10 rounded-xl shadow-2xl border border-white/10"
              variants={fadeUp}
            />
            <motion.p className="mt-4 text-xs text-hero-muted">
              Live production platform · Skyline Realty
            </motion.p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
