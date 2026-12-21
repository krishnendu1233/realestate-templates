import React from "react";

const LISTINGS = [
  {
    id: 1,
    location: "Rajarhat Newtown, Calcutta",
    meta: "Local Area + Extra Green Plot",
    price: "1.30 cr",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    location: "New Town Action Area II, Kolkata",
    meta: "3 BHK Corner + Covered Parking",
    price: "98 L",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    location: "Salt Lake Sector V, Kolkata",
    meta: "East Facing + Lift + Security",
    price: "1.15 cr",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    location: "EM Bypass, Kolkata",
    meta: "Sky Deck + Club Access",
    price: "1.65 cr",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    location: "Ballygunge, Kolkata",
    meta: "Heritage Street + Wide Road",
    price: "2.40 cr",
    img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    location: "Alipore, Kolkata",
    meta: "Gated Compound + Private Lawn",
    price: "3.10 cr",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    location: "Gariahat, Kolkata",
    meta: "Ready Possession + Metro Close",
    price: "84 L",
    img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    location: "Behala Chowrasta, Kolkata",
    meta: "Plot + Clear Deed",
    price: "56 L",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-12 flex justify-center">
      <style>{`
        .editorial-serif {
          font-family: 'Georgia', 'Times New Roman', serif;
          letter-spacing: -0.03em;
        }
      `}</style>

      <div className="w-full max-w-[420px]">
        {/* Headline + Highlight Block */}
        <section className="pt-8">
          <h1 className="editorial-serif text-[44px] leading-[1.02] font-bold flex items-baseline flex-wrap gap-1.5">
            <span>Only</span>
            <span className="bg-[#00f0ff] text-black px-2 py-0.5 inline-block">
              Comfort.
            </span>
          </h1>
          <p className="editorial-serif text-[16px] leading-[1.25] text-white/95 mt-2 max-w-[260px]">
            Find secure, comfortable house for your family.
          </p>
        </section>

        {/* Cyan rule + overlapping white Contact pill */}
        <div className="relative flex items-center mt-10 mb-8">
          <div className="h-[6px] bg-[#00f0ff] flex-1" />
          <a
            href="#contact"
            className="-ml-3 bg-white text-black font-bold text-[20px] px-6 py-2.5 rounded-full shadow-[0_6px_20px_rgba(0,0,0,0.65)]"
          >
            Contact
          </a>
        </div>

        {/* Stacked 3:4 photo + plain white text rows */}
        <section className="space-y-6">
          {LISTINGS.map((item) => (
            <article key={item.id} className="flex items-start gap-4">
              <div className="w-[108px] aspect-[3/4] shrink-0 overflow-hidden rounded-xl bg-neutral-900">
                <img
                  src={item.img}
                  alt={item.location}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="pt-1 space-y-1">
                <p className="editorial-serif text-[15px] font-bold leading-snug text-white m-0">
                  {item.location}
                </p>
                <p className="editorial-serif text-[14px] leading-snug text-white/90 m-0">
                  {item.meta}
                </p>
                <p className="editorial-serif text-[15px] font-bold leading-snug text-white m-0">
                  {item.price}
                </p>

                <a
                  id={item.id === 1 ? "contact" : undefined}
                  href="#contact"
                  className="mt-3 inline-flex items-center gap-1 bg-[#00f0ff] text-black font-semibold text-[13px] px-4 py-1.5 rounded-full"
                >
                  Book Now &gt;
                </a>
              </div>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
