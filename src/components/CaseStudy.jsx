import React from "react";
import { motion } from "framer-motion";
import {
  fadeUp,
  scaleFade,
  staggerChildren,
  hoverLift,
} from "../motion/variants";
import skylineListings from "../assets/skyline-listings.png";

export default function CaseStudy() {
  return (
    <section
      id="case-study"
      className="py-28 bg-gradient-to-b from-white via-accent/5 to-white"
    >
      <div className="max-w-container mx-auto px-6 space-y-16">
        {/* SECTION HEADER */}
        <motion.div
          className="max-w-2xl"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="section-label mb-3">Case Study</p>
          <h2 className="text-3xl md:text-4xl font-semibold">
            <span className="text-primary">Skyline Realty</span>{" "}
            <span className="text-accent">Platform</span>
          </h2>
          <p className="mt-4 text-muted">
            A production-ready real estate platform built to help brokers
            showcase listings, manage agents, and capture qualified leads.
          </p>
        </motion.div>

        {/* WIDE VISUAL BLOCK */}
        <motion.div
          className="relative w-full md:w-[85%] mx-auto rounded-xl overflow-hidden shadow-sm bg-white border border-accent/15 p-3"
          variants={scaleFade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
        >
          {/* image wrapper */}
          <div className="relative rounded-lg overflow-hidden">
            {/* soft light overlay to neutralize dark UI */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/20 pointer-events-none z-10" />

            <motion.img
              src={skylineListings}
              alt="Skyline Realty listings platform"
              className="w-full object-cover rounded-lg"
              variants={fadeUp}
            />
          </div>
        </motion.div>

        {/* PROBLEM & SOLUTION */}
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            className="bg-surface border border-accent/15 rounded-xl p-8 shadow-sm"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-4">The Problem</h3>
            <p className="text-muted leading-relaxed">
              Most brokers rely on WhatsApp messages, PDFs, or outdated websites
              that fail to present properties professionally or capture inbound
              leads effectively.
            </p>
          </motion.div>

          <motion.div
            className="bg-surface border border-accent/15 rounded-xl p-8 shadow-sm"
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <h3 className="text-xl font-semibold mb-4">The Solution</h3>
            <p className="text-muted leading-relaxed">
              A modern, scalable real estate platform designed for listings,
              agents, and lead capture, with a clean interface that builds trust
              and improves conversions.
            </p>
          </motion.div>
        </div>

        {/* FEATURES GRID */}
        <div className="bg-accent/5 p-6 rounded-xl">
          <h3 className="text-2xl font-semibold mb-8">Key Platform Features</h3>

          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {[
              "Property listings with filters",
              "Individual property detail pages",
              "Agent-managed listings",
              "User accounts",
              "Wishlist and recently viewed properties",
              "Lead capture forms",
              "Admin control panel",
            ].map((feature) => (
              <motion.div
                key={feature}
                className="bg-surface border border-accent/15 shadow-sm rounded-lg p-6 text-muted transition text-sm"
                variants={fadeUp}
                whileHover={hoverLift.hover}
              >
                {feature}
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA + TECH */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 pt-8 border-t border-border">
          <div className="text-sm text-muted">
            Tech stack: React, Node.js, MongoDB, secure authentication,
            production deployment
          </div>

          <div className="flex gap-4">
            <a
              href="https://skylinerealestate.vercel.app"
              rel="noopener noreferrer"
              target="_blank"
              className="bg-accent text-white px-5 py-3 rounded-md font-medium hover:bg-accent-hover transition"
            >
              View Live Demo
            </a>

            <a
              href="#contact"
              className="border border-accent/15 px-5 py-3 shadow-sm rounded-md font-medium hover:border-accent transition"
            >
              Discuss a Similar Project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
