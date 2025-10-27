// src/components/Header.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["Tours", "Places", "Gallery", "About", "Contact"];

  return (
    <>
      {/* Top Contact Bar */}
      <AnimatePresence>
        {!scrolled && (
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-gradient-to-r from-emerald-100 via-cyan-100 to-white text-gray-700 text-sm py-2 px-4 hidden md:block"
          >
            <div className="container mx-auto flex justify-end space-x-6">
              <span>📱 +255 774 222 066</span>
              <span>✉️ hello@focusinzanzibar.com</span>
              <a
                href="https://wa.me/255774222066"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-emerald-700 hover:text-cyan-600 transition"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Header */}
      <motion.header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 backdrop-blur-md ${
          scrolled
            ? "bg-white/90 shadow-md border-b border-emerald-100 py-2"
            : "bg-gradient-to-r from-emerald-50/60 via-cyan-50/60 to-white/60 py-3"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <Link
            href="/"
            className="flex flex-col text-center md:text-left group"
          >
            <span className="text-2xl md:text-3xl font-bold text-emerald-700 tracking-tight font-signature group-hover:text-cyan-600 transition-all">
              Focus in Zanzibar
            </span>
            <span className="text-xs text-gray-500 mt-0.5 tracking-wide italic">
              Authentic Cultural Experiences
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Link
                  href={`/${item.toLowerCase()}`}
                  className={`text-gray-700 font-medium tracking-wide transition-colors ${
                    scrolled
                      ? "hover:text-emerald-700"
                      : "hover:text-cyan-600"
                  }`}
                >
                  {item}
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* CTA Button */}
          <a
            href="https://wa.me/255774222066"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-block bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold py-2 px-5 rounded-full shadow-lg transition-all transform hover:scale-105"
          >
            Book Now
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-emerald-700 z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  mobileMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white/90 backdrop-blur-md border-t border-emerald-100"
            >
              <div className="container mx-auto px-4 py-6 flex flex-col space-y-5">
                {["Home", ...navItems].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <Link
                      href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                      className="text-emerald-700 text-xl font-medium py-2 block hover:text-cyan-600 transition"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </Link>
                  </motion.div>
                ))}
                <a
                  href="https://wa.me/255774222066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 text-white text-center py-3 rounded-full font-semibold shadow hover:bg-emerald-700 transition-all"
                >
                  Book via WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap");
        .font-signature {
          font-family: "Dancing Script", cursive;
        }
      `}</style>
    </>
  );
}
