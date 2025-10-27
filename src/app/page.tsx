// src/app/page.tsx
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import QuoteSection from "./components/QuoteSection";
import ExpenseSection from './components/ExpanseSection'
import ToursSection from './components/ToursSection'
export default function Home() {
  return (
    <>
      <Hero />
      <ToursSection />
      <QuoteSection />
      <ExpenseSection />
      <Footer />
    </>
  );
}