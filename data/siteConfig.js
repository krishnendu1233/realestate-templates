export const siteConfig = {
  brandName: "Skyline Realty",
  city: "Siliguri",
  whatsappNumber: "919876543210", // Country code + number, no '+'
  phoneDisplay: "+91 98765 43210",
  reraNumber: "WBRERA/P/DAR/2024/001234",
  brokerName: "Rajesh Verma",
  brokerPhoto: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80",
  aboutText:
    "With over 5 years of ground experience, we help families find verified, dispute-free 2 & 3 BHK homes with transparent pricing and end-to-end home loan assistance.",
  serviceAreas: ["Sevoke Road", "Matigara", "Salugara", "Pradhan Nagar"],
  stats: [
    { label: "Years Experience", value: "5+" },
    { label: "Families Shifted", value: "120+" },
    { label: "RERA Registered", value: "100% Verified" },
  ],
  properties: [
    {
      id: 1,
      title: "Greenview Residency",
      location: "Sevoke Road, Siliguri",
      price: "₹65 Lakhs onwards",
      size: "3 BHK • 1,450 sq.ft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      featured: true,
    },
    {
      id: 2,
      title: "Palm Heights",
      location: "Matigara, Siliguri",
      price: "₹48 Lakhs onwards",
      size: "2 BHK • 1,080 sq.ft",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
      featured: true,
    },
    {
      id: 3,
      title: "Royal Crest Apartments",
      location: "Salugara, Siliguri",
      price: "₹72 Lakhs onwards",
      size: "3 BHK • 1,620 sq.ft",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      featured: true,
    },
    {
      id: 4,
      title: "Urban Nest Suites",
      location: "Pradhan Nagar, Siliguri",
      price: "₹52 Lakhs onwards",
      size: "2 BHK • 1,150 sq.ft",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      featured: false,
    },
  ],
  reviews: [
    {
      name: "Amit & Priya Sharma",
      text: "Smooth site visits and zero hidden charges. Got our 3 BHK possession on time.",
    },
    {
      name: "Sandeep Agarwal",
      text: "Very transparent with RERA papers and bank loan paperwork. Highly recommended.",
    },
  ],
};

export const getWhatsAppLink = (message) =>
  `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
  