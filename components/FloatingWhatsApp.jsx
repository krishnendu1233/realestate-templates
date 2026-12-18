
import { MessageCircle } from "lucide-react";
import { getWhatsAppLink } from "@/data/siteConfig";

export default function FloatingWhatsApp() {
  return (
    <a
      href={getWhatsAppLink("Hi, I saw your website and want to enquire about available flats.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-lg font-medium transition"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
