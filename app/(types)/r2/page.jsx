const listings = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=120&h=160&q=85",
    details: "2 BED · 2 BATH · ₹42L · PRADHAN NAGAR, SILIGURI",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=120&h=160&q=85",
    details: "3 BED · 2 BATH · ₹58L · SEVOKE ROAD, SILIGURI",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=120&h=160&q=85",
    details: "2 BED · 1 BATH · ₹35L · HAKIM PARA, SILIGURI",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=120&h=160&q=85",
    details: "3 BED · 3 BATH · ₹72L · MATIGARA, SILIGURI",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=120&h=160&q=85",
    details: "2 BED · 2 BATH · ₹46L · SALUGARA, SILIGURI",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=120&h=160&q=85",
    details: "4 BED · 3 BATH · ₹89L · DAGAPUR, SILIGURI",
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1600573472591-ee6b68d0c0?auto=format&fit=crop&w=120&h=160&q=85",
    details: "2 BED · 2 BATH · ₹39L · DON BOSCO ROAD, SILIGURI",
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=120&h=160&q=85",
    details: "3 BED · 2 BATH · ₹64L · EASTERN BYPASS, SILIGURI",
  },
];

export default function HomePage() {
  return (
    <main className="comfort-page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=DM+Sans:wght@400;500;600;700;800&display=swap');

        :root {
          --comfort-blue: #075bff;
          --comfort-bg: #080a0f;
          --comfort-white: #f7f8fc;
        }

        * { box-sizing: border-box; }

        .comfort-page {
          min-height: 100vh;
          padding: clamp(30px, 6vw, 76px) clamp(20px, 7vw, 100px) 64px;
          background: var(--comfort-bg);
          color: var(--comfort-white);
          font-family: 'DM Sans', Arial, sans-serif;
        }

        .comfort-shell {
          width: min(100%, 1040px);
          margin: 0 auto;
        }

        .comfort-hero { margin-bottom: 54px; }

        .comfort-title {
          max-width: 900px;
          margin: 0;
          font-family: 'Barlow Condensed', Impact, sans-serif;
          font-size: clamp(4.4rem, 12vw, 9.5rem);
          font-weight: 900;
          line-height: .78;
          letter-spacing: -.045em;
          text-transform: uppercase;
        }

        .comfort-title span {
          display: block;
          color: var(--comfort-blue);
          text-shadow: 0 0 28px rgba(7, 91, 255, .28);
        }

        .comfort-subtitle {
          margin: 22px 0 0 3px;
          font-size: clamp(.9rem, 1.6vw, 1.15rem);
          line-height: 1.25;
          font-weight: 700;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: rgba(247, 248, 252, .86);
        }

        .comfort-action-line {
          display: flex;
          align-items: center;
          gap: 18px;
          margin: 34px 0 0;
        }

        .comfort-rule {
          width: clamp(54px, 12vw, 150px);
          height: 3px;
          flex: 0 0 auto;
          background: var(--comfort-blue);
          box-shadow: 0 0 15px rgba(7, 91, 255, .6);
        }

        .comfort-button {
          display: inline-flex;
          min-height: 54px;
          align-items: center;
          justify-content: center;
          padding: 0 25px;
          border: 0;
          border-radius: 2px;
          background: #fff;
          color: #080a0f;
          font-family: 'Barlow Condensed', Impact, sans-serif;
          font-size: 1.5rem;
          font-weight: 900;
          letter-spacing: .055em;
          line-height: 1;
          text-decoration: none;
          text-transform: uppercase;
          box-shadow: 0 5px 0 rgba(7, 91, 255, .9), 0 12px 28px rgba(0, 0, 0, .28);
          transition: transform .18s ease, box-shadow .18s ease;
        }

        .comfort-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 7px 0 rgba(7, 91, 255, .9), 0 15px 30px rgba(0, 0, 0, .34);
        }

        .comfort-listings {
          display: grid;
          grid-template-columns: 1fr 1fr;
          column-gap: clamp(24px, 6vw, 78px);
          row-gap: 13px;
          scroll-margin-top: 24px;
        }

        .comfort-listing {
          display: flex;
          min-width: 0;
          align-items: center;
          gap: 12px;
          padding: 8px 0;
          border-bottom: 1px solid rgba(255, 255, 255, .13);
        }

        .comfort-listing img {
          display: block;
          width: 38px;
          height: 51px;
          flex: 0 0 38px;
          object-fit: cover;
          object-position: center;
          border-radius: 1px;
          opacity: .9;
        }

        .comfort-listing p {
          min-width: 0;
          margin: 0;
          color: rgba(255, 255, 255, .94);
          font-size: clamp(.63rem, .9vw, .76rem);
          font-weight: 600;
          line-height: 1.55;
          letter-spacing: .045em;
          text-transform: uppercase;
        }

        @media (max-width: 640px) {
          .comfort-page { padding: 42px 20px 52px; }
          .comfort-hero { margin-bottom: 42px; }
          .comfort-title { font-size: clamp(4rem, 17vw, 6.4rem); }
          .comfort-subtitle { margin-top: 18px; }
          .comfort-action-line { gap: 12px; margin-top: 30px; }
          .comfort-rule { width: 42px; }
          .comfort-button { min-height: 48px; padding: 0 18px; font-size: 1.35rem; }
          .comfort-listings { grid-template-columns: 1fr; row-gap: 8px; }
          .comfort-listing { gap: 11px; }
          .comfort-listing img { width: 38px; height: 51px; flex-basis: 38px; }
          .comfort-listing p { font-size: .69rem; }
        }

        @media (prefers-reduced-motion: reduce) {
          .comfort-button { transition: none; }
        }
      `}</style>

      <div className="comfort-shell">
        <header className="comfort-hero">
          <h1 className="comfort-title">
            Only
            <span>Comfortable.</span>
          </h1>
          <p className="comfort-subtitle">Home that feels secure</p>

          <div className="comfort-action-line">
            <span className="comfort-rule" aria-hidden="true" />
            <a className="comfort-button" href="#listings">
              See listings
            </a>
          </div>
        </header>

        <section
          className="comfort-listings"
          id="listings"
          aria-label="Available property listings"
        >
          {listings.map((listing) => (
            <article className="comfort-listing" key={listing.id}>
              <img src={listing.image} alt="" loading="lazy" />
              <p>{listing.details}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
