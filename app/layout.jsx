

export const metadata = {
  title: 'KDserves | Real Estate Web Vault',
  description: 'Pick a real estate website template and launch fast.',
};

import NavigationShell from "@/components/NavigationShell";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        <NavigationShell>{children}</NavigationShell>
      </body>
    </html>
  );
}
