"use client";

import { motion } from "framer-motion";

export default function QuoteSection() {
  return (
    <section
      className="relative w-full flex items-center justify-center text-center py-32 md:py-48 px-6 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #fffaf6 0%, #fff7f1 40%, #ffe8dc 100%)",
      }}
    >
      {/* Soft moving shimmer gradient overlay */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-coral/10 via-white/30 to-ocean/10 mix-blend-soft-light"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        style={{ backgroundSize: "200% 200%" }}
      />

      {/* Light texture layer for organic warmth */}
      <div className="absolute inset-0 bg-[url('/images/texture1.jpg')] opacity-10 mix-blend-overlay" />

      {/* Floating soft sparkles */}
      <div className="absolute inset-0 overflow-hidden opacity-25">
        {[...Array(18)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute bg-white/80 rounded-full shadow-md"
            style={{
              width: Math.random() * 6 + 4,
              height: Math.random() * 6 + 4,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-10, 10],
              opacity: [0.4, 1, 0.4],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Main quote content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative max-w-5xl mx-auto z-10"
      >
        {/* Opening line */}
        <p className="text-[20px] md:text-3xl font-light leading-relaxed text-gray-700 tracking-wide">
          Leave behind your expectations, pack only your sense of wonder —
          <br className="hidden md:block" />
          escape to some of the last
        </p>

        {/* Central focus word */}
        <motion.h2
          className="text-7xl md:text-[10rem] font-[1000] italic font-love text-black bg-clip-text bg-gradient-to-r from-ocean via-coral to-ocean drop-shadow-[0_5px_15px_rgba(255,127,80,0.25)] my-10 leading-none"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, type: 'spring', delay: 0.3 }}
        >
          truly wild
        </motion.h2>

        {/* Closing line */}
        <p className="text-[20px] md:text-2xl font-light text-gray-700 leading-relaxed">
          corners of{" "}
          <motion.span
            className="text-coral font-semibold relative"
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            Zanzibar
            <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-coral to-ocean rounded-full" />
          </motion.span>
          .
        </p>
      </motion.div>

      {/* Subtle bottom glow to transition to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white/90 via-[#fff7f1]/80 to-transparent pointer-events-none" />
    </section>
  );
}
