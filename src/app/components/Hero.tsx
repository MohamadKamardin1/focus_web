"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const images = [
  "/images/slides/slide1.jpeg",
  "/images/slides/slide2.jpeg",
  "/images/slides/slide3.jpeg",
  "/images/slides/slide4.jpeg",
  "/images/slides/slide5.jpeg",
  "/images/slides/slide6.jpeg",
  "/images/slides/slide7.jpeg",
  "/images/slides/slide8.jpeg",
  "/images/slides/slide9.jpeg",
  "/images/slides/slide10.jpeg",
  "/images/slides/slide11.jpeg",
  "/images/slides/slide12.jpeg",
  "/images/slides/slide13.jpeg",
  "/images/slides/slide14.jpeg",
  "/images/slides/slide15.jpeg",
  "/images/slides/slide16.jpeg",
  "/images/slides/slide17.jpeg",
  "/images/slides/slide18.jpeg",
  "/images/slides/slide19.jpeg",
  "/images/slides/slide20.jpeg",
  "/images/slides/slide21.jpeg",
  "/images/slides/slide22.jpeg",
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 1500); // pause before next
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-100 via-cyan-100 to-white py-10 md:py-20">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center z-10">
        {/* Left Column — Scrolling TikTok-style images */}
        <div className="flex justify-center">
          <div className="relative h-[70vh] w-[320px] md:w-[400px] overflow-hidden rounded-[2rem] bg-white shadow-2xl border border-gray-200">
            <AnimatePresence initial={false}>
              {images.map((src, i) => {
                const isActive = i === active;
                return (
                  <motion.div
                    key={i}
                    className="absolute top-0 left-0 w-full h-full"
                    initial={{ y: "100%", scale: 0.9, opacity: 0 }}
                    animate={
                      isActive
                        ? { y: 0, scale: 1, opacity: 1 }
                        : { y: "-100%", scale: 0.9, opacity: 0 }
                    }
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                  >
                    <Image
                      src={src}
                      alt={`Zanzibar view ${i}`}
                      fill
                      className="object-cover rounded-[2rem]"
                      priority={isActive}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column — Text section with vibrant styles */}
        <div className="text-center md:text-left space-y-4 md:space-y-6">
          <h1 className="text-5xl md:text-6xl font-extrabold text-emerald-700 leading-tight">
            <span className="block text-cyan-600 text-[3.5rem] md:text-[5rem] font-signature drop-shadow-sm">
              Zanzibar
            </span>
            <span className="block text-gray-800 text-3xl md:text-4xl italic font-light">
              Awaits
            </span>
            <span className="block text-emerald-500 text-[3rem] md:text-[4.5rem]">
              Your Soul
            </span>
          </h1>

          <motion.p
            className="text-gray-700 text-lg md:text-xl font-medium max-w-md leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Immerse yourself in the rhythm of the Indian Ocean.  
            Discover beaches, culture, and sunsets that feel like a dream. 🌴
          </motion.p>

          <motion.div
            className="flex justify-center md:justify-start gap-4 pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <button className="px-6 py-3 bg-emerald-600 text-white rounded-full shadow-lg hover:bg-emerald-700 transition-all">
              Explore Now
            </button>
            <button className="px-6 py-3 bg-cyan-100 text-emerald-700 rounded-full shadow hover:bg-cyan-200 transition-all">
              Contact Us
            </button>
          </motion.div>
        </div>
      </div>

      {/* Decorative soft gradient overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap");
        .font-signature {
          font-family: "Dancing Script", cursive;
        }
      `}</style>
    </section>
  );
}
