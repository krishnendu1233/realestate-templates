'use client';

import { useState } from 'react';
import { VaultHeaderNav } from '@/navigation/VaultHeaderNav';
import { VaultHeroSection } from '@/vault/hero/VaultHeroSection';
import { TemplateShowcaseSection } from '@/vault/showcase/TemplateShowcaseSection';
import { AutoTierCarouselSection } from '@/vault/carousel/AutoTierCarouselSection';
import { ExtraServicesSection } from '@/vault/addons/ExtraServicesSection';
import { WhyUsEditorialSection } from '@/vault/editorial/WhyUsEditorialSection';
import { QuoteDrawerModal } from '@/vault/checkout/QuoteDrawerModal';

function toggleId(list, id) {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
}

export default function VaultHomePage() {
  const [activeTemplateId, setActiveTemplateId] = useState('r1');
  const [extraPages, setExtraPages] = useState(0);
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedLanguages, setSelectedLanguages] = useState([]);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const openQuoteFor = (templateId) => {
    if (templateId) setActiveTemplateId(templateId);
    setQuoteOpen(true);
  };

  const addonProps = {
    selectedServices,
    selectedLanguages,
    onToggleService: (id) => setSelectedServices((prev) => toggleId(prev, id)),
    onToggleLanguage: (id) => setSelectedLanguages((prev) => toggleId(prev, id)),
  };

  return (
    <div className="min-h-screen bg-[#050606] text-zinc-100 selection:bg-emerald-400 selection:text-black">
      <VaultHeaderNav onOpenQuote={() => setQuoteOpen(true)} />

      <main>
        <VaultHeroSection onOpenQuote={() => setQuoteOpen(true)} />

        <TemplateShowcaseSection
          activeTemplateId={activeTemplateId}
          onSelectQuote={openQuoteFor}
        />

        <AutoTierCarouselSection
          activeTemplateId={activeTemplateId}
          onChangeTemplate={setActiveTemplateId}
          onBuildCurrent={openQuoteFor}
        />

        <ExtraServicesSection {...addonProps} />

        <WhyUsEditorialSection onOpenQuote={() => setQuoteOpen(true)} />
      </main>

      <QuoteDrawerModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        activeTemplateId={activeTemplateId}
        onChangeTemplate={setActiveTemplateId}
        extraPages={extraPages}
        onChangeExtraPages={setExtraPages}
        {...addonProps}
      />
    </div>
  );
}
