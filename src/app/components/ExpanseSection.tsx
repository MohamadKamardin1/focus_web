"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Dynamically import react-slick to avoid SSR issues
const Slider = dynamic(() => import("react-slick"), { ssr: false });

export default function ExpanseSection() {
  const totalSlides = 22;
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    const imgList = Array.from({ length: totalSlides }, (_, i) => `/images/slides/slide${i + 1}.jpeg`);
    setImages(imgList);
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 1000,
    fade: true,
    arrows: false,
    pauseOnHover: false,
  };

  return (
    <section className="relative min-h-screen bg-white flex flex-row">
      {/* LEFT: Slideshow */}
      <div className="basis-1/3 min-h-screen overflow-hidden relative">
        <div className="absolute inset-0 border-8 border-white shadow-xl z-10 pointer-events-none rounded-sm" />
        {images.length > 0 && (
          <Slider {...settings} className="h-full w-full">
            {images.map((src, index) => (
              <div key={index} className="relative h-full w-full min-h-[600px]">
                <Image
                  src={src}
                  alt={`Slide ${index + 1}`}
                  fill
                  sizes="(max-width: 868px) 100vw, 33vw"
                  className="object-cover object-center rounded-sm"
                  priority={index === 0}
                />
              </div>
            ))}
          </Slider>
        )}
      </div>

      {/* RIGHT: Text */}
      <div className="basis-2/3 min-h-screen flex items-center justify-center text-center px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl text-gray-800 font-serif leading-relaxed">
            Stretch your arms towards a{" "}
            <span className="block text-5xl md:text-9xl font-love text-amber-900 leading-snug mt-2 mb-2">
              breathtaking expanse
            </span>
            <span className="block font-signature text-2xl md:text-3xl text-gray-800 font-serif">
              of untamed beauty
            </span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
