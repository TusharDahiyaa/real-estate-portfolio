import React from "react";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-20">
      <div className="max-w-container mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          {/* LEFT */}
          <div className="text-sm text-muted">
            © {new Date().getFullYear()} Tushar Dahiya. All rights reserved.
          </div>

          {/* RIGHT */}
          <div className="flex gap-6 text-sm">
            <a
              href="https://www.linkedin.com/in/tushardahiya"
              className="text-muted hover:text-primary transition"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/TusharDahiyaa"
              className="text-muted hover:text-primary transition"
            >
              GitHub
            </a>
            <a
              href="#contact"
              className="text-muted hover:text-primary transition"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
