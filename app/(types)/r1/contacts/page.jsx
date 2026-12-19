"use client";
import { useState } from "react";
import { Phone } from "lucide-react";
import { siteConfig, getWhatsAppLink } from "@/data/siteConfig";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", budget: "", bhk: "2 BHK" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = `Hi ${siteConfig.brandName}, I'm ${form.name} (${form.phone}). Looking for a ${form.bhk} with a budget of ${form.budget}.`;
    window.open(getWhatsAppLink(msg), "_blank");
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 grid md:grid-cols-2 gap-8">
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <h1 className="text-2xl font-bold mb-4">Book a Free Site Visit</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            required
            type="text"
            placeholder="Your Name"
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <input
            required
            type="tel"
            placeholder="Phone Number"
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <input
            required
            type="text"
            placeholder="Budget (e.g., ₹50L - ₹70L)"
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm"
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
          />
          <select
            className="w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm bg-white"
            value={form.bhk}
            onChange={(e) => setForm({ ...form, bhk: e.target.value })}
          >
            <option value="2 BHK">2 BHK</option>
            <option value="3 BHK">3 BHK</option>
          </select>
          <button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg"
          >
            Send Enquiry on WhatsApp
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <a
          href={`tel:${siteConfig.whatsappNumber}`}
          className="flex items-center justify-center gap-2 bg-slate-900 text-white font-semibold py-3.5 rounded-xl"
        >
          <Phone className="w-5 h-5" /> Call {siteConfig.phoneDisplay}
        </a>
        <iframe
          title="Office Location"
          src="https://maps.google.com/maps?q=Siliguri&t=&z=13&ie=UTF8&iwloc=&output=embed"
          className="w-full h-64 rounded-xl border border-slate-200"
          loading="lazy"
        />
      </div>
    </div>
  );
}
