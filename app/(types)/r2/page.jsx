import React from "react";

const LISTINGS = [
  {
    id: 1,
    title: "3 BHK Luxury Flat",
    location: "Sevoke Road, Siliguri",
    price: "₹45L",
    specs: "1,420 sq.ft • Ready",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 2,
    title: "Corner Villa Plot",
    location: "Matigara, Siliguri",
    price: "₹68L",
    specs: "2,400 sq.ft • Clear Title",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 3,
    title: "Skyline Residence",
    location: "Uttorayon, Siliguri",
    price: "₹92L",
    specs: "3 BHK • Parking",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 4,
    title: "Garden Duplex",
    location: "Salugara, Siliguri",
    price: "₹74L",
    specs: "4 BHK • Terrace",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 5,
    title: "Parkview Apartment",
    location: "Hakim Para, Siliguri",
    price: "₹52L",
    specs: "2 BHK • Lift",
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 6,
    title: "Oakridge Enclave",
    location: "Champasari, Siliguri",
    price: "₹61L",
    specs: "3 BHK • Gated",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 7,
    title: "Riverfront Plot",
    location: "Mahananda Belt",
    price: "₹39L",
    specs: "1,800 sq.ft • Road Touch",
    img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=400&q=80",
  },
  {
    id: 8,
    title: "Crest Penthouse",
    location: "City Centre, Siliguri",
    price: "₹1.15Cr",
    specs: "4 BHK • Sky Deck",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=400&q=80",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#050a14] text-white px-5 py-10 max-w-2xl mx-auto">
      <style>{`
        .advercase {
          font-family: 'Impact', 'Arial Narrow', 'DIN Condensed', sans-serif;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .neon-blue {
          color: #1d6bff;
          text-shadow: 0 0 18px rgba(29, 107, 255, 0.75);
        }
        .cta-shadow {
          box-shadow: 0 8px 28px rgba(29, 107, 255, 0.45);
        }
      `}</style>

      {/* Hero: Only comfortable (3-4x) + home that feels secure (0.9-1.3x) */}
      <section className="space-y-2">
        <h1
          className="advercase font-black leading-[0.95]"
          style={{ fontSize: "clamp(2.5rem, 11vw, 4rem)" }}
        >
          <span className="block text-white/70 text-[0.45em]">ONLY</span>
          <span className="block neon-blue">COMFORTABLE</span>
        </h1>
        <p
          className="advercase text-white/90 leading-tight"
          style={{ fontSize: "clamp(0.95rem, 3.2vw, 1.3rem)" }}
        >
          home that feels secure
        </p>
      </section>

      {/* Deep neon blue divider line */}
      <div
        className="my-7 h-[3px] w-full bg-[#1d6bff]"
        style={{ boxShadow: "0 0 14px #1d6bff" }}
      />

      {/* 1.5x white button: (see listings) */}
      <a
        href="#listings"
        className="advercase cta-shadow inline-flex items-center justify-center bg-white text-[#050a14] font-black rounded-md px-6 py-3 mb-8"
        style={{
          fontSize: "1.5rem",
          textShadow: "0 2px 10px rgba(5, 10, 20, 0.25)",
        }}
      >
        see listings
      </a>

      {/* 8 listings: left-cropped 3:4 bottle-cap image + single plain text */}
      <section id="listings" className="divide-y divide-white/10">
        {LISTINGS.map((item) => (
          <article key={item.id} className="flex items-center gap-3 py-3">
            <div className="w-9 aspect-[3/4] shrink-0 overflow-hidden rounded-sm border border-[#1d6bff]/50 -ml-2">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover object-left"
              />
            </div>
            <p className="text-sm text-white leading-snug m-0">
              {item.title} — {item.location} — {item.price} — {item.specs}
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
