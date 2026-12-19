import NavigationShell from "@/components/NavigationShell";
import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta-sans",
});

export const metadata = {
  title: 'KDserves | Real Estate Web Vault',
  description: 'Pick a real estate website template and launch fast.',
};


export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body className="font-sans bg-[#050606] text-[#f4f4f5]">
      <body className="min-h-screen bg-slate-50">
        <NavigationShell>{children}</NavigationShell>
      </body>
    </html>
  );
}
