import { EXTRA_PAGE_RATE, VAULT_CONTACT } from '@/data/vaultCatalog';

export function formatINR(amount) {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

export function getTemplateById(templates, id) {
  return templates.find((item) => item.id === id) || templates[0];
}

export function calculateQuoteTotal({
  basePrice = 10000,
  extraPages = 0,
  selectedServiceIds = [],
  selectedLanguageIds = [],
  servicesCatalog = [],
  languagesCatalog = [],
}) {
  const safePages = Math.max(0, Number(extraPages) || 0);
  const pagesTotal = safePages * EXTRA_PAGE_RATE;

  const selectedServices = servicesCatalog.filter((s) => selectedServiceIds.includes(s.id));
  const selectedLanguages = languagesCatalog.filter((l) => selectedLanguageIds.includes(l.id));

  const servicesTotal = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const languagesTotal = selectedLanguages.reduce((sum, l) => sum + l.price, 0);

  return {
    basePrice,
    extraPages: safePages,
    pagesTotal,
    servicesTotal,
    languagesTotal,
    addonsTotal: servicesTotal + languagesTotal,
    total: basePrice + pagesTotal + servicesTotal + languagesTotal,
    selectedServices,
    selectedLanguages,
  };
}

export function buildWhatsAppQuoteLink({ template, breakdown }) {
  const extras = [
    ...breakdown.selectedLanguages.map((l) => `${l.label} (+${formatINR(l.price)})`),
    ...breakdown.selectedServices.map((s) => `${s.label} (+${formatINR(s.price)})`),
  ];

  const message = [
    `Hi KDserves, I want a quote for *${template.code} — ${template.name}*.`,
    `• Base (${template.basePages}p): ${formatINR(breakdown.basePrice)}`,
    `• Extra Pages (${breakdown.extraPages}): ${formatINR(breakdown.pagesTotal)}`,
    `• Add-ons: ${extras.length ? extras.join(', ') : 'None'}`,
    `• *Estimated Total: ${formatINR(breakdown.total)}*`,
  ].join('\n');

  return `https://wa.me/${VAULT_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
