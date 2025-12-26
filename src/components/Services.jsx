import React from "react";
import { motion } from "framer-motion";
import { fadeUp, staggerChildren, hoverLift } from "../motion/variants";

export default function Services() {
  const services = [
    {
      title: "Real Estate Landing Pages",
      desc: "High-conversion pages designed to capture qualified buyer and investor leads.",
    },
    {
      title: "Property Listing Platforms",
      desc: "Custom platforms to showcase listings with filters, detail pages, and lead forms.",
    },
    {
      title: "Agent Dashboards",
      desc: "Dedicated dashboards for agents to manage properties and inquiries efficiently.",
    },
    {
      title: "Admin Panels",
      desc: "Centralized admin control for managing users, agents, and listings.",
    },
    {
      title: "Lead Capture Systems",
      desc: "Integrated forms and workflows to convert visitors into real leads.",
    },
    {
      title: "Ongoing Maintenance & Support",
      desc: "Reliable updates, monitoring, and improvements after launch.",
    },
  ];

  return (
    <section
      id="services"
      className="py-28 bg-gradient-to-br from-accent/10 via-transparent to-accent/5"
    >
      <div className="max-w-container mx-auto px-6 space-y-16">
        {/* SECTION HEADER */}
        <div className="max-w-2xl">
          <p className="section-label mb-3">Services</p>
          <h2 className="text-3xl md:text-4xl font-semibold">
            <span className="text-primary">Built for </span>
            <span className="text-accent">Real Estate Growth</span>
          </h2>

          <p className="mt-4 text-muted">
            Focused, production-ready solutions designed specifically for
            brokers, developers, and agencies.
          </p>
        </div>

        {/* SERVICES GRID */}
        <motion.div
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              className="bg-gradient-to-b from-blue-50 to-blue-200/50 border border-accent/10 rounded-xl p-8 shadow-sm"
              variants={fadeUp}
              whileHover={hoverLift.hover}
            >
              <h3 className="text-lg font-semibold mb-3">
                {service.title}
                <div className="h-[2px] w-12 bg-transparent group-hover:bg-accent transition mt-3" />
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
