import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import Image from "next/image";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "The Gentry | Premium Barber Shop",
  description: "Modern styling for the modern man.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${playfair.variable} bg-barber-black text-barber-white antialiased`}
      >
        {/* Navigation */}
        <nav className="fixed w-full z-50 bg-barber-black/80 backdrop-blur-md border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <Image
                src="/images/logo.jpg"
                alt="De'LUXE Barber Logo"
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
              <span className="text-xl font-bold font-playfair text-barber-gold tracking-wider hidden sm:inline">
                De'LUXE Barber
              </span>
            </Link>

            <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest font-medium">
              <Link
                href="#services"
                className="hover:text-barber-gold transition-colors"
              >
                Services
              </Link>
              <Link
                href="#gallery"
                className="hover:text-barber-gold transition-colors"
              >
                Portfolio
              </Link>
              <Link
                href="#consultation"
                className="hover:text-barber-gold transition-colors"
              >
                Style Guide
              </Link>
            </div>

            <Link
              href="#book"
              className="bg-barber-gold text-barber-black px-6 py-2 rounded-sm font-bold uppercase text-xs hover:bg-barber-goldHover transition-colors"
            >
              Book Now
            </Link>
          </div>
        </nav>

        {children}

        {/* Footer */}
        <footer className="bg-barber-dark py-16 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 text-sm text-barber-muted">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/images/logo.jpg"
                  alt="De'LUXE Barber Logo"
                  width={50}
                  height={50}
                  className="rounded-full object-cover"
                />
                <h3 className="text-barber-gold font-playfair text-xl">
                  De'LUXE Barber
                </h3>
              </div>
              <p>
                Redefining masculine luxury. Precision cuts, classic shaves, and
                modern styling.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase mb-4">Contact</h4>
              <p>123 High Level Road</p>
              <p>Colombo 04, Sri Lanka</p>
              <p className="mt-2">+94 77 123 4567</p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase mb-4">Hours</h4>
              <p>Mon - Sat: 10am - 8pm</p>
              <p>Sun: 10am - 5pm</p>
            </div>
            <div>
              <h4 className="text-white font-bold uppercase mb-4">Social</h4>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-barber-gold">
                  Instagram
                </a>
                <a href="#" className="hover:text-barber-gold">
                  Facebook
                </a>
              </div>
            </div>
          </div>
          <div className="text-center mt-12 pt-8 border-t border-white/5 text-xs">
            © 2026 THE De'LUXE Barber. All Rights Reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}
