// src/components/TourDetailClient.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaCheckCircle, FaMapMarkerAlt } from "react-icons/fa";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

function FAQAccordion({ faqs }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg border border-sand/30">
      {faqs.map((faq, i) => (
        <div key={i} className="border-b border-sand/20 last:border-b-0">
          <button
            className="flex justify-between items-center w-full py-4 text-left font-semibold text-ocean hover:text-coral transition-colors"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
          >
            <span className="text-lg">{faq.q}</span>
            <motion.span
              animate={{ rotate: openIndex === i ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              {openIndex === i ? <FiChevronUp className="text-coral" /> : <FiChevronDown className="text-gray-500" />}
            </motion.span>
          </button>
          <AnimatePresence>
            {openIndex === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="text-gray-600 pl-2 pb-4 text-base"
              >
                {faq.a}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

export default function TourDetailClient({ tour }) {
  const [guests, setGuests] = useState(1);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  const slides = Array.isArray(tour.galleryImages) && tour.galleryImages.length
    ? tour.galleryImages.filter(Boolean)
    : [tour.image || "/fallback.jpg"];

  // Auto-advance slideshow (optional)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const faqs = [
    { q: "What is included in the tour?", a: tour.faqIncluded || "Transfers, boat, guide, snorkeling, seafood lunch as an option." },
    { q: "How long does the tour last?", a: tour.faqDuration || "Approx. 6 hours." },
    { q: "Can we go on the island?", a: tour.faqIsland || "Landing is usually not permitted, but you can swim/snorkel nearby." },
    { q: "What marine life can we see?", a: tour.faqMarine || "Dolphins, turtles, colorful fish, coral reefs." },
    { q: "Is snorkeling equipment provided?", a: "Yes, all equipment is provided on board." },
    { q: "Is the tour suitable for beginners?", a: "Yes, it's beginner friendly." },
    { q: "What happens if the weather is bad?", a: "If canceled due to weather, you can reschedule or get a refund." },
  ];

  // WhatsApp booking handler
  const handleWhatsAppBooking = () => {
    const message = `Hi Focus in Zanzibar! I'd like to book the "${tour.title}" tour for ${guests} person(s).`;
    const whatsappUrl = `https://wa.me/255774222066?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="bg-sand text-gray-900 font-sans leading-relaxed">
      {/* ===== HERO SLIDESHOW ===== */}
      <div className="relative w-full h-[500px] md:h-[700px] overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0"
          >
            <Image
              src={slides[currentSlide]}
              alt={tour.title || "Tour Image"}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-3 h-3 rounded-full transition-all ${
                i === currentSlide ? "bg-white" : "bg-white/50"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Hero Text */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl md:text-6xl font-cinzel text-white text-shadow font-bold mb-4 max-w-3xl"
          >
            {tour.title || "TOUR TITLE"}
          </motion.h1>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex items-center gap-2 text-white text-lg"
          >
            <FaMapMarkerAlt />
            <span>{tour.location || "Zanzibar, Tanzania"}</span>
          </motion.div>
        </div>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN: Gallery + Overview */}
          <div className="lg:col-span-2 space-y-10">
            {/* Gallery */}
            <section>
              <h2 className="text-2xl font-cinzel text-ocean mb-5">Gallery</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {slides.slice(0, 6).map((img, i) => (
                  <div key={i} className="relative h-48 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow">
                    <Image
                      src={img}
                      alt={`Gallery ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Overview */}
            <section>
              <h2 className="text-2xl font-cinzel text-ocean mb-5">Overview</h2>
              <ul className="mb-6 space-y-2">
                {tour.highlights?.split(',').map((h: string, i: number) => (
                  <li key={i} className="flex items-start gap-2">
                    <FaCheckCircle className="text-coral mt-1 flex-shrink-0" />
                    <span>{h.trim()}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-700 leading-relaxed">{tour.description}</p>

              {/* Map */}
              {tour.mapEmbed && (
                <div className="mt-8 rounded-2xl overflow-hidden border border-sand/30 shadow-md aspect-video">
                  <iframe
                    src={tour.mapEmbed}
                    className="w-full h-full"
                    allowFullScreen
                    loading="lazy"
                    title="Tour Location"
                  />
                </div>
              )}
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-2xl font-cinzel text-ocean mb-6">Everything You Need To Know</h2>
              <FAQAccordion faqs={faqs} />
            </section>
          </div>

          {/* RIGHT COLUMN: Booking Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="sticky top-24 rounded-2xl bg-white p-6 shadow-xl border border-sand/30"
            >
              {/* Price */}
              <div className="text-center mb-6">
                <p className="text-gray-600">From</p>
                <p className="text-4xl font-bold text-coral">
                  ${tour.price || "85"}<span className="text-lg font-normal text-gray-600">/person</span>
                </p>
              </div>

              {/* Guest Selector */}
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Number of Guests</label>
                <div className="flex items-center justify-between border border-gray-300 rounded-lg p-2">
                  <button
                    onClick={() => setGuests(Math.max(1, guests - 1))}
                    className="w-8 h-8 rounded-full bg-sand flex items-center justify-center hover:bg-spice/10"
                  >
                    −
                  </button>
                  <span className="text-lg font-semibold w-10 text-center">{guests}</span>
                  <button
                    onClick={() => setGuests(guests + 1)}
                    className="w-8 h-8 rounded-full bg-sand flex items-center justify-center hover:bg-spice/10"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between text-gray-700 mb-6 pb-4 border-b border-sand/30">
                <span>Total ({guests} {guests === 1 ? "person" : "people"})</span>
                <span className="font-bold text-lg">
                  ${(Number(tour.price || 85) * guests).toFixed(2)}
                </span>
              </div>

              {/* WhatsApp Button */}
              <button
                onClick={handleWhatsAppBooking}
                className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 text-lg transition transform hover:scale-[1.02] shadow-lg"
              >
                <FaWhatsapp size={24} />
                Book via WhatsApp
              </button>

              <p className="text-center text-sm text-gray-500 mt-3">
                Instant reply • No hidden fees • Free cancellation
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 items-center gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-cinzel text-ocean mb-6">Why Focus in Zanzibar?</h2>
              <p className="text-gray-700 mb-6 leading-relaxed">
                With us, you’re not just booking a tour — you’re gaining a trusted local friend in Zanzibar, ready to share its soul with you.
              </p>
              <ul className="space-y-4">
                {[
                  "Top-rated local tour operator",
                  "Personalized service & flexible scheduling",
                  "Expert Zanzibari guides with deep cultural knowledge",
                  "Sustainable & community-focused experiences",
                  "24/7 support during your stay"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <FaCheckCircle className="text-coral mt-1 flex-shrink-0" />
                    <span className="text-gray-800">{item}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-6 bg-coral hover:bg-coral/90 text-white px-6 py-3 rounded-lg font-medium transition">
                Read Customer Stories
              </button>
            </div>
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src={tour.whyUsImg || slides[0] || "/fallback.jpg"}
                alt="Happy travelers in Zanzibar"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== FLOATING WHATSAPP BUTTON (Mobile) ===== */}
      <a
        href="https://wa.me/255774222066"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 md:hidden bg-green-500 text-white p-4 rounded-full shadow-lg z-50"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp size={28} />
      </a>
    </div>
  );
}