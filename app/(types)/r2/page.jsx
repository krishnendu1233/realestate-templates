
import React from "react";
import "./Home.css";

const listings = [
  {
    name: "A quiet place to call home",
    location: "Darjeeling, West Bengal",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200"
  },
  {
    name: "Modern living, naturally",
    location: "Siliguri, West Bengal",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=200"
  },
  {
    name: "Space to breathe",
    location: "Gangtok, Sikkim",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=200"
  },
  {
    name: "A home with character",
    location: "Kalimpong, West Bengal",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=200"
  },
  {
    name: "Simple and comfortable",
    location: "Matigara, Siliguri",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=200"
  },
  {
    name: "Room for a better life",
    location: "Sevoke Road, Siliguri",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=200"
  },
  {
    name: "A little more peaceful",
    location: "Mirik, West Bengal",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=200"
  },
  {
    name: "Your next beginning",
    location: "Pradhan Nagar, Siliguri",
    image: "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=200"
  }
];

export default function Home() {
  return (
    <main className="home-page">

      <section className="hero">
        <h1>
          Only{" "}
          <span className="highlight">comfortable.</span>
        </h1>

        <p className="subtitle">
          Home that feels secure.
        </p>
      </section>

      <section className="listings-section">

        <div className="blue-line" />

        <a href="#listings" className="listing-button">
          SEE LISTINGS <span>↗</span>
        </a>

        <div className="listings" id="listings">
          {listings.map((item, index) => (
            <article className="listing" key={index}>
              <img
                src={item.image}
                alt={item.name}
              />

              <p>
                {item.name} — {item.location}
              </p>
            </article>
          ))}
        </div>

      </section>
    </main>
  );
}
