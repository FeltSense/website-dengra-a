import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dengra Antonio',
  description: 'Dengra Antonio: Tu socio inmobiliario de confianza en Buenos Aires con más de 13 años de experiencia, ofreciendo servicios profesionales de compra, venta y alquiler de propiedades',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
