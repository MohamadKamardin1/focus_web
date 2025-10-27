"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { getAllTours } from "../../lib/api";
import Link from "next/link";

export default function ToursSection() {
  const [tours, setTours] = useState([]);
  const scrollRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  useEffect(() => {
    getAllTours().then(setTours);
  }, []);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -500, behavior: "smooth" });
  };
  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 500, behavior: "smooth" });
  };

  const handleMouseDown = (e) => {
    if (!scrollRef.current) return;
    isDragging.current = true;
    scrollRef.current.classList.add("cursor-grabbing");
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftStart.current = scrollRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
    scrollRef.current?.classList.remove("cursor-grabbing");
  };

  return (
    <section
      className="relative w-full py-24 overflow-hidden bg-gradient-to-b from-[#fff7f1]/90 via-[#fffaf6]/95 to-[#fff8f2]"
      style={{
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0.9) 95%, rgba(0,0,0,0.8) 100%)",
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 60%, rgba(0,0,0,0.9) 95%, rgba(0,0,0,0.8) 100%)",
      }}
    >
      {/* Floating shimmer gradient overlay (moves slowly for life) */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-tr from-coral/10 via-transparent to-ocean/10 mix-blend-soft-light"
        animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ backgroundSize: "200% 200%" }}
      />

      {/* Light fabric texture for depth */}
      <div className="absolute inset-0 bg-[url('/images/texture1.jpg')] opacity-5 mix-blend-overlay" />

      {/* Section content */}
      <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="font-cinzel text-ocean text-5xl md:text-7xl mb-10"
        >
          <motion.span
            className="block text-coral font-dancing text-6xl md:text-8xl mb-2"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Free
          </motion.span>
          <span className="block font-light leading-tight text-gray-800">
            yourself from the confines of walls and daily schedules
          </span>
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-gray-700 text-lg md:text-xl font-light mb-16"
        >
          Discover the heart of Zanzibar through our handpicked tours — from
          spice-scented farms and moonlit dhow sails to the untouched shores of
          Mnemba.
        </motion.p>

        {/* Navigation Arrows */}
        <div className="flex justify-center items-center gap-10 mb-16">
          <button
            onClick={scrollLeft}
            className="w-12 h-12 rounded-full bg-white/60 backdrop-blur-sm border border-spice/30 flex items-center justify-center text-spice hover:bg-coral hover:text-white transition-all shadow-md hover:shadow-coral/40 hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div className="h-px w-32 bg-gradient-to-r from-transparent via-coral/40 to-transparent" />

          <button
            onClick={scrollRight}
            className="w-12 h-12 rounded-full bg-white/60 backdrop-blur-sm border border-spice/30 flex items-center justify-center text-spice hover:bg-coral hover:text-white transition-all shadow-md hover:shadow-coral/40 hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Tours horizontal scroll */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative w-full overflow-hidden px-6"
      >
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseUp}
          onMouseUp={handleMouseUp}
          className="flex overflow-x-auto scrollbar-hide gap-10 py-6 cursor-grab select-none"
        >
          {tours.map((tour) => (
            <motion.div
              key={tour.$id}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -6 }}
              className="flex-shrink-0 w-[340px] sm:w-[400px] md:w-[460px]"
            >
              <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-coral/30 transition-all duration-700 border border-sand/20">
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={
                      tour.image ||
                      "https://images.unsplash.com/photo-1593692900232-7b1e0c2c8a8e?auto=format&fit=crop&w=800&q=80"
                    }
                    alt={tour.title}
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-coral/90 text-xs px-3 py-1 rounded-full font-semibold text-white shadow-md">
                      {tour.duration}
                    </span>
                  </div>
                </div>

                <div className="p-6 text-left">
                  <h3 className="text-2xl font-cinzel text-ocean mb-3">
                    {tour.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base mb-5 line-clamp-3">
                    {tour.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-spice">
                      {tour.price || "From $85"}
                    </span>
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="text-coral font-medium hover:underline flex items-center gap-1"
                    >
                      Explore →
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
