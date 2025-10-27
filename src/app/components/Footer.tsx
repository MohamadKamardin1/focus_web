// src/components/Footer.tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-ocean text-sand py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-cinzel font-bold mb-4">Focus in Zanzibar</h3>
            <p className="mb-4">
              Authentic cultural experiences led by local Zanzibari guides.
            </p>
            <p>📍 Stone Town, Zanzibar</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Explore</h4>
            <ul className="space-y-2">
              {["Tours", "Places", "Gallery", "About"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase()}`} className="hover:text-coral transition">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-bold mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Privacy Policy", "Terms of Service"].map((item) => (
                <li key={item}>
                  <Link href={`/${item.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-coral transition">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-bold mb-4">Contact</h4>
            <p className="mb-2">📱 +255 774 222 066</p>
            <p className="mb-2">✉️ hello@focusinzanzibar.com</p>
            <a
              href="https://wa.me/255774222066"
              className="inline-block mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        <div className="border-t border-sand/30 mt-10 pt-6 text-center">
          <p>&copy; {new Date().getFullYear()} Focus in Zanzibar. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}