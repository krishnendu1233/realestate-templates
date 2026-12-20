import "@/app/(types)/r1/global.css";
import R1Navbar from "@/components/R1/R1Navbar";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function R1Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-900">
      <R1Navbar />
      <main className="flex-grow">{children}</main>
      <FloatingWhatsApp />
    </div>
  );
}
