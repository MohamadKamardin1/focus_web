"use client";

import { motion } from "framer-motion";

export default function BioSection() {
  return (
    <section
      className="relative w-full min-h-[70vh] flex items-center justify-center text-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/zanzibar.png')", // ✅ Replace with your texture
      }}
    >
      {/* Overlay for subtle wash effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(255,255,255,0.3)] to-[rgba(255,255,255,1)]" />



      {/* Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative max-w-2xl px-6 py-24"
      >
        <p className="text-[17px] md:text-4xl leading-relaxed text-gray-800 font-script">
          Tanzania is one of the last few havens for discerning explorers who long
          for the freedom of true wild. Legendary Expeditions protects large tracts
          of wilderness in Tanzania, opening rare portions for
        </p>

        <h3 className="mt-6 text-3xl md:text-4xl text-red-900 italic font-signature">
          unscripted adventures
        </h3>
      </motion.div>
    </section>
  );
}
