import { Calendar, ArrowRight, Sparkles, Scissors, Star } from "lucide-react";
import Image from "next/image";

const showcaseImages = [
  "/images/hero.jpg",
  "/images/gallery-2.jpg",
  "/images/gallery-3.jpg",
  "/images/gallery-4.jpg",
];

const packages = [
  {
    title: "Signature Groom",
    price: "$45",
    detail: "Precision cut, scalp massage, styling finish.",
  },
  {
    title: "The De'LUXE Barber Ritual",
    price: "$80",
    detail: "Cut, royal shave, hot towel, beard line-up.",
  },
  {
    title: "Event Finish",
    price: "$120",
    detail: "Consultation, style design, premium product set.",
  },
];

export default function Home() {
  return (
    <main className="page-shell soft-grain flex flex-col min-h-screen">
      <section className="relative pt-32 pb-24 bg-gradient-to-b from-barber-black via-barber-dark/40 to-transparent">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="fade-up text-barber-gold uppercase tracking-[0.3em] text-xs mb-4">
              Luxury Grooming Studio
            </p>
            <h1 className="fade-up delay-1 text-4xl md:text-6xl font-playfair text-white leading-tight text-glow">
              Make Every Detail
              <span className="block text-barber-muted italic">
                Impossibly Sharp
              </span>
            </h1>
            <p className="fade-up delay-2 text-barber-muted mt-6 text-lg max-w-xl">
              Inspired by couture bridal artistry, reimagined for modern
              grooming. Premium services, impeccable finishes, and a refined
              experience.
            </p>
            <div className="fade-up delay-3 mt-8 flex flex-wrap gap-4">
              <button className="shimmer-button button-glow bg-barber-gold text-barber-black px-7 py-3 uppercase tracking-widest text-xs font-bold hover:bg-barber-goldHover transition-colors">
                Book Appointment
              </button>
              <button className="shimmer-button button-glow border border-white/20 text-white px-7 py-3 uppercase tracking-widest text-xs hover:border-barber-gold hover:text-barber-gold transition-colors">
                View Services
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="absolute -top-10 -left-40 w-28 h-28 rounded-full border border-barber-gold/30 float-slow gradient-orb pulse-glow" />
            <div className="absolute -bottom-8 right-2 w-36 h-36 rounded-full border border-white/10 float-slow delay-1 gradient-orb pulse-glow" />
            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden border border-white/10 rotate-in stagger-1">
                <Image
                  src="/images/Luxury grooming.jpg"
                  alt="Luxury grooming"
                  fill
                  className="object-cover image-zoom"
                  priority
                />
              </div>
              <div className="relative h-40 md:h-56 rounded-2xl overflow-hidden border border-white/10 mt-10 scale-in stagger-2">
                <Image
                  src="/images/Premium styling.jpg"
                  alt="Premium styling"
                  fill
                  className="object-cover image-zoom"
                />
              </div>
              <div className="relative h-44 md:h-60 rounded-2xl overflow-hidden border border-white/10 -mt-6 bounce-in stagger-3">
                <Image
                  src="/images/Tailored experience.jpg"
                  alt="Tailored experience"
                  fill
                  className="object-cover image-zoom"
                />
              </div>
              <div className="relative h-72 md:h-80 rounded-2xl overflow-hidden border border-white/10 rotate-in stagger-4">
                <Image
                  src="/images/Signature finish.jpg"
                  alt="Signature finish"
                  fill
                  className="object-cover image-zoom" 
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-transparent border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            "Personalized styling consults",
            "Premium grooming rituals",
            "Event-ready finishing",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 text-sm text-barber-muted"
            >
              <Sparkles className="w-4 h-4 text-barber-gold" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="py-24 bg-gradient-to-b from-transparent via-barber-dark/20 to-transparent">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="text-barber-gold uppercase tracking-[0.2em] text-xs">
              Services
            </p>
            <h2 className="text-3xl md:text-4xl font-playfair text-white mt-4 text-glow blur-fade">
              Precision-led grooming for every occasion.
            </h2>
            <p className="text-barber-muted mt-6">
              Our curated menu blends classic barbering with editorial styling.
              Expect a tailored routine and a confident finish.
            </p>
            <button className="mt-8 inline-flex items-center gap-2 text-barber-gold uppercase tracking-widest text-xs border-b border-barber-gold pb-1">
              Explore Menu <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "The Signature Cut",
                copy: "Clean geometry, detailed fades, and a refined silhouette.",
                icon: Scissors,
              },
              {
                title: "Royal Beard Sculpt",
                copy: "Sculpted lines, hot towel refresh, and balm finish.",
                icon: Sparkles,
              },
              {
                title: "Event Styling",
                copy: "High-touch styling for weddings, launches, and galas.",
                icon: Star,
              },
              {
                title: "Luxury Ritual",
                copy: "Full service with scalp therapy and premium products.",
                icon: Calendar,
              },
            ].map(({ title, copy, icon: Icon }) => (
              <div
                key={title}
                className="card-pop bg-barber-dark/80 border border-white/5 p-6 rounded-xl hover:border-barber-gold/40 transition-colors"
              >
                <Icon className="w-8 h-8 text-barber-gold mb-4 icon-pop" />
                <h3 className="text-lg font-playfair text-white mb-2">
                  {title}
                </h3>
                <p className="text-barber-muted text-sm leading-relaxed">
                  {copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-transparent via-barber-dark/10 to-transparent">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 relative">
            <div className="relative h-[420px] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src="/images/hero.jpg"
                alt="Studio interior"
                fill
                className="object-cover image-zoom"
              />
            </div>
            <div className="absolute -bottom-8 -right-6 bg-barber-black px-6 py-4 border border-barber-gold/40 rounded-xl shadow-xl">
              <p className="text-barber-gold text-xs uppercase tracking-[0.25em]">
                Since 2014
              </p>
              <p className="text-white font-playfair text-2xl">De'LUXE Barber</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-barber-gold uppercase tracking-[0.2em] text-xs">
              About
            </p>
            <h2 className="text-3xl md:text-4xl font-playfair text-white mt-4 text-glow blur-fade">
              A calm, couture-inspired grooming retreat.
            </h2>
            <p className="text-barber-muted mt-6 max-w-2xl">
              Every appointment is designed like a styling session. We balance
              timeless craft with editorial detail, ensuring you leave
              camera-ready.
            </p>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              {[
                { label: "Personalized", value: "1:1 Consults" },
                { label: "Luxury", value: "Premium Rituals" },
                { label: "Precision", value: "Detail Finish" },
              ].map((stat) => (
                <div key={stat.label} className="card-pop glow-border border border-white/10 p-4 rounded-lg scale-in">
                  <p className="text-white font-playfair text-lg">
                    {stat.value}
                  </p>
                  <p className="text-barber-muted text-xs uppercase tracking-widest mt-2">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="packages" className="py-24 bg-gradient-to-b from-transparent via-barber-dark/15 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-barber-gold uppercase tracking-[0.2em] text-xs">
                Packages
              </p>
              <h2 className="text-3xl md:text-4xl font-playfair text-white mt-4 text-glow blur-fade">
                Curated experiences for elevated moments.
              </h2>
            </div>
            <button className="text-barber-gold uppercase tracking-widest text-xs border-b border-barber-gold pb-1">
              Full Pricing
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pack, idx) => (
              <div
                key={pack.title}
                className={`card-pop glow-border bg-barber-dark/80 border border-white/5 p-8 rounded-2xl hover:border-barber-gold/50 transition-colors scale-in stagger-${idx + 1}`}
              >
                <p className="text-barber-gold text-xs uppercase tracking-widest">
                  {pack.title}
                </p>
                <p className="text-white font-playfair text-3xl mt-4">
                  {pack.price}
                </p>
                <p className="text-barber-muted text-sm mt-4">{pack.detail}</p>
                <button className="mt-6 inline-flex items-center gap-2 text-white text-xs uppercase tracking-widest border-b border-white/20 pb-1 hover:text-barber-gold hover:border-barber-gold transition-colors">
                  Reserve <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-24 bg-gradient-to-b from-transparent via-barber-dark/20 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-barber-gold uppercase tracking-[0.2em] text-xs">
                Portfolio
              </p>
              <h2 className="text-3xl md:text-4xl font-playfair text-white mt-4 text-glow blur-fade">
                A glimpse of our editorial-level finishes.
              </h2>
            </div>
            <button className="text-barber-gold uppercase tracking-widest text-xs border-b border-barber-gold pb-1">
              View Gallery
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {showcaseImages.map((src, index) => (
              <div
                key={src}
                className={`relative h-64 rounded-2xl overflow-hidden border border-white/10 card-pop glow-border blur-fade stagger-${index + 1} ${
                  index % 2 === 0 ? "md:h-72" : "md:h-80"
                }`}
              >
                <Image
                  src={src}
                  alt="Gallery"
                  fill
                  className="object-cover image-zoom"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-transparent via-barber-dark/10 to-transparent">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              quote:
                "Impeccable detailing. The calmest studio experience I have had.",
            },
            {
              quote: "Every finish was camera-ready. The team nails the brief.",
            },
            {
              quote:
                "Luxury service from start to finish. Exactly the vibe I wanted.",
            },
          ].map((item) => (
            <div
              key={item.quote}
              className="card-pop bg-barber-dark/70 border border-white/10 p-6 rounded-xl"
            >
              <p className="text-barber-muted text-sm leading-relaxed">
                “{item.quote}”
              </p>
              <p className="text-white text-xs uppercase tracking-widest mt-4">
                Client Review
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="book" className="py-20 bg-gradient-to-b from-transparent via-barber-dark/15 to-barber-black">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-barber-gold uppercase tracking-[0.2em] text-xs">
              Book Now
            </p>
            <h2 className="text-3xl md:text-4xl font-playfair text-white mt-4 text-glow blur-fade">
              Reserve your chair and elevate the ritual.
            </h2>
            <p className="text-barber-muted mt-6 max-w-lg">
              Share your preferred date, service, and stylist. Our concierge
              team will confirm your appointment within 24 hours.
            </p>
          </div>
          <div className="bg-barber-black/80 border border-white/10 p-6 rounded-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                className="bg-transparent border border-white/10 p-3 text-sm text-white focus:border-barber-gold outline-none"
                placeholder="Full name"
              />
              <input
                className="bg-transparent border border-white/10 p-3 text-sm text-white focus:border-barber-gold outline-none"
                placeholder="Phone"
              />
              <input
                className="bg-transparent border border-white/10 p-3 text-sm text-white focus:border-barber-gold outline-none"
                placeholder="Preferred date"
              />
              <input
                className="bg-transparent border border-white/10 p-3 text-sm text-white focus:border-barber-gold outline-none"
                placeholder="Service"
              />
            </div>
            <button className="shimmer-button mt-6 w-full bg-barber-gold text-barber-black py-3 uppercase tracking-widest text-xs font-bold hover:bg-barber-goldHover transition-colors">
              Submit Request
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
