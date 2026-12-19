export const VAULT_CONTACT = {
  brandPrefix: 'KD',
  brandSuffix: 'serves',
  whatsappNumber: '919XXXXXXXXX', // Placeholder — replace before client handoff
};

export const VAULT_HERO_COPY = {
  eyebrow: 'REAL ESTATE WEB VAULT',
  shockWords: ['NO SITE.', 'TINY BRAND.'],
  lines: [
    'Buyers size up your credibility in seconds—long before they ask for a site visit.',
    'A broker website should feel like an established office, not a forwarded PDF.',
    'Pick a tier, stack only the pages and extras you need, and ship fast.',
  ],
  primaryCta: 'Browse Demos',
  secondaryCta: 'Open Price Card',
};

export const EXTRA_PAGE_RATE = 2000;

export const VAULT_TEMPLATES = [
  {
    id: 'r1',
    code: 'R1',
    name: 'Local Broker Site',
    basePrice: 10000,
    basePages: 4,
    status: 'live',
    demoHref: '/r1',
    motivation: 'Satisfies trust & proof: makes independent dealers look established in front of families.',
    audienceImpact: 'Turns scattered locality referrals into one shareable link with direct WhatsApp leads.',
    previewVariant: 'broker-grid',
  },
  {
    id: 'r2',
    code: 'R2',
    name: 'Project Launch',
    basePrice: 14000,
    basePages: 3,
    status: 'soon',
    demoHref: null,
    motivation: 'Satisfies urgency & focus: frames a single builder project like a flagship release.',
    audienceImpact: 'Keeps buyers on floor plans, amenities, and site-visit booking instead of portals.',
    previewVariant: 'launch-hero',
  },
  {
    id: 'r3',
    code: 'R3',
    name: 'Property Portal',
    basePrice: 18000,
    basePages: 5,
    status: 'soon',
    demoHref: null,
    motivation: 'Satisfies control & scale: gives multi-area agencies a searchable catalog.',
    audienceImpact: 'Lets clients filter by BHK, budget, and zone before calling your desk.',
    previewVariant: 'portal-filters',
  },
  {
    id: '3d',
    code: '3D',
    name: '3D Showcase',
    basePrice: 22000,
    basePages: 4,
    status: 'soon',
    demoHref: null,
    motivation: 'Satisfies status & differentiation: positions luxury inventory above standard listings.',
    audienceImpact: 'Creates a memorable walkthrough experience for NRI and high-ticket buyers.',
    previewVariant: 'tour-frame',
  },
];

export const LANGUAGE_OPTIONS = [
  { id: 'lang-hi', label: 'Hindi Copy Pack', price: 1500 },
  { id: 'lang-bn', label: 'Bengali Copy Pack', price: 1500 },
  { id: 'lang-en-hi', label: 'Bilingual EN + HI', price: 2500 },
  { id: 'lang-en-bn', label: 'Bilingual EN + BN', price: 2500 },
];

export const EXTRA_SERVICES = [
  { id: 'srv-seo', label: 'SEO Setup', price: 2500 },
  { id: 'srv-aeo', label: 'AEO Readiness', price: 2000 },
  { id: 'srv-geo', label: 'GEO Indexing', price: 2000 },
  { id: 'srv-ux', label: 'UX Audit', price: 1500 },
  { id: 'srv-logo', label: 'Logo Polish', price: 1500 },
];

export const EDITORIAL_BLOCKS = {
  heading: 'Why build a real site instead of patching bio links?',
  paragraphs: [
    'Local brokers lose high-intent buyers when their proof lives in screenshots and expiring chats. A clean Next.js route gives every listing permanent authority.',
    'KDserves keeps pricing predictable—base tier, +₹2,000 per extra page, and optional language or search add-ons—with zero agency fluff.',
  ],
  faq: [
    {
      q: 'Why do route refactors sometimes hit 404?',
      a: 'Moving pages into route groups requires matching folder names and internal links; Vault cards only expose verified paths.',
    },
    {
      q: 'Can I add extra pages and services to R1?',
      a: 'Yes. R1 starts at ₹10,000, each extra page adds ₹2,000, and toggleable add-ons update your WhatsApp quote live.',
    },
  ],
  closingCta: 'Configure & Book on WhatsApp',
};
