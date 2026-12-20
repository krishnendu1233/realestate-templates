import OrderCtaModal from "@/components/OrderCtaModal";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#050606] px-6 py-20 text-[#f4f4f5]">
      <div className="mx-auto max-w-2xl space-y-5">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#39ff14]">
          Contact
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Talk to KD Serves directly.
        </h1>
        <p className="text-sm leading-7 text-zinc-400 sm:text-base">
          Have a specific mandate count, RERA setup question, or custom page
          request? Configure your scope and send it straight to WhatsApp.
        </p>
        <OrderCtaModal
          label="Start a WhatsApp Inquiry"
          packageName="Custom Broker Inquiry"
          basePrice={10000}
          whatsappNumber="916296845688"
        />
      </div>
    </main>
  );
}
