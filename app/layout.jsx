import './globals.css';

export const metadata = {
  title: 'KDserves | Real Estate Web Vault',
  description: 'Pick a real estate website template and launch fast.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
