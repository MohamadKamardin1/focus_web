"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "@heroicons/react/24/outline";

const images = [
  "/images/slide1.jpg",
  "/images/slide2.jpg",
  "/images/slide3.jpg",
  "/images/slide4.jpg",
  "/images/slide5.jpg",
  "/images/slide6.jpeg",
];

export default function GallerySection() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () =>
    setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  // Optional: auto-slide every 6s
  useEffect(() => {
    const timer = setInterval(() => nextSlide(), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full py-24 bg-white overflow-hidden">
      <div className="w-full grid grid-cols-1 md:grid-cols-[1fr_2fr] items-center gap-6">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 5, ease: "easeOut" }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="px-10 text-3xs md:text-2xs font-glitch text-gray-900">
            Discover <span className="italic font-light">Untouched Zanzibar</span>
          </h2>
          <p className="px-10 text-gray-600 leading-relaxed font-love text-3xl">
            Our curated journeys take you deep into the heart of Tanzania’s
            wildest and most unspoiled corners. From the coral shores of Zanzibar
            to the ancient baobabs of Ruaha, every moment unfolds naturally —
            untamed and unforgettable.
          </p>
          <div className="px-10">
            <button className="font-script mt-6 px-7 py-4 bg-gray-900 text-white uppercase tracking-wide rounded-full text-sm hover:bg-gray-700 transition">
              Explore More
            </button>
          </div>
          
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="relative w-full h-[500px] md:h-[600px] overflow-hidden  shadow-lg"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={images[current]}
              src={images[current]}
              alt={`Slide ${current + 1}`}
              className="absolute w-full h-full object-cover"
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1 }}
            />
          </AnimatePresence>

          <button 
          onClick={prevSlide}
          className="absolute top-1/2 left-4 -translate-y-1/2 text-4xl font-glitch text-green-400 hover:text-pink-500 transition"
          >
            ⮜
          </button>
          <button 
          onClick={nextSlide}
          className="absolute top-1/2 right-4 -translate-y-1/2 text-4xl font-glitch text-green-400 hover:text-pink-500 transition"
          >
            ⮞
          </button>
          {/* <button
            onClick={nextSlide}
            className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/70 hover:bg-white rounded-full p-2 shadow-md transition"
          >
            <ChevronRightIcon className="w-6 h-6 text-gray-700" />
          </button> */}
        </motion.div>
      </div>
    </section>
  );
}
