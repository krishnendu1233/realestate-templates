import '@/app/(types)/r1/globals.css';
import DemoBar from '@/components/DemoBar';
import Navbar from '@/components/Navbar';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

export default function R1Layout({ children }) {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      <DemoBar code="R1" price="₹10K" />
      <Navbar />
      <main className="flex-grow">{children}</main>
      <FloatingWhatsApp />
    </div>
  );
}
