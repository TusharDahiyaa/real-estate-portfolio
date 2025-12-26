import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <motion.header
        className={`fixed top-0 w-full transition-colors duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur border-b border-border z-40"
            : "bg-transparent z-50"
        }`}
      >
        <a
          className={`max-w-container mx-auto px-6 h-16 flex items-center justify-between ${
            scrolled ? "" : "text-white"
          }`}
        >
          {/* Brand */}
          <a href="#" className="flex flex-col leading-tight">
            <span className="font-semibold text-sm">Tushar Dahiya</span>
            <span className="text-xs text-muted hidden md:block">
              Real Estate Website Specialist
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            <a href="#case-study" className="hover:text-accent transition">
              Case Study
            </a>
            <a href="#capabilities" className="hover:text-accent transition">
              Features
            </a>
            <a href="#process" className="hover:text-accent transition">
              How I Work
            </a>
            <a href="#services" className="hover:text-accent transition">
              Services
            </a>
            <a href="#pricing" className="hover:text-accent transition">
              Pricing
            </a>
            <a href="#contact" className="hover:text-accent transition">
              Contact
            </a>

            <a
              href="#contact"
              className="ml-4 bg-accent text-white px-5 py-2 rounded-md font-medium hover:bg-accent-hover transition"
            >
              Request Demo
            </a>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(true)}
            className="md:hidden flex flex-col gap-1.5"
            aria-label="Open menu"
          >
            <span className="w-6 h-0.5 bg-current" />
            <span className="w-6 h-0.5 bg-current" />
            <span className="w-6 h-0.5 bg-current" />
          </button>
        </a>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.aside
              className="absolute right-2 top-16 h-[90%] w-[60%] max-w-sm bg-white p-8 flex flex-col justify-between z-50"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onClick={() => setOpen(false)}
            >
              {/* Links */}
              <div className="flex flex-col space-y-6 text-lg font-medium">
                <a href="#case-study" onClick={() => setOpen(false)}>
                  Case Study
                </a>
                <a href="#process" onClick={() => setOpen(false)}>
                  How I Work
                </a>
                <a href="#services" onClick={() => setOpen(false)}>
                  Services
                </a>
                <a href="#pricing" onClick={() => setOpen(false)}>
                  Pricing
                </a>
                <a href="#contact" onClick={() => setOpen(false)}>
                  Contact
                </a>
              </div>

              {/* CTA */}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-10 bg-accent text-white py-3 rounded-md text-center font-medium"
              >
                Request Demo
              </a>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
