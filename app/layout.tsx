import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Textile Name — Timeless Elegance Woven Into Every Thread',
  description:
    'Discover exquisite sarees and ethnic wear crafted for every celebration. Premium Kanchipuram silk, bridal sarees, and handwoven collections.',
  keywords:
    'sarees, bridal sarees, Kanchipuram silk, ethnic wear, wedding sarees, designer sarees, handwoven sarees, luxury sarees',
  openGraph: {
    title: 'Textile Name — Timeless Elegance',
    description: 'Exquisite sarees and ethnic wear crafted for every celebration.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable} dark`}>
      <body className="bg-luxury-dark text-cream-100 font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
