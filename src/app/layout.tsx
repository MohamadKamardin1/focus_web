// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter, Cinzel } from "next/font/google";
import './globals.css'
import Header from "./components/Header";
import WhatsAppButton from "./components/WhatsAppButton";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel" });

export const metadata: Metadata = {
  title: "Focus in Zanzibar | Authentic Cultural Tours",
  description: "Experience the soul of Zanzibar with locally-led cultural tours, spice farms, dhow cruises, and Stone Town walks.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${cinzel.variable} font-sans bg-sand`}>
        <Header />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}