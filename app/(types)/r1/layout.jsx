import "./globals.css";
import Navbar from "@/components/Navbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { siteConfig } from "@/data/siteConfig";

export const metadata = {
  title: `${siteConfig.brandName} | Verified Homes in ${siteConfig.city}`,
  description: `Verified 2 & 3 BHK Homes in ${siteConfig.city}.`,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <footer className="bg-slate-900 text-slate-400 text-center text-xs py-6 px-4">
          © {new Date().getFullYear()} {siteConfig.brandName} • RERA: {siteConfig.reraNumber}
        </footer>
        <FloatingWhatsApp />
      </body>
    </html>
  );
}