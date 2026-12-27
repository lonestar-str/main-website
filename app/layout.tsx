import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const playfairDisplay = Playfair_Display({
  variable: '--font-playfair-display',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: { default: 'Houston STR | Premium Short-Term Rentals in Texas', template: '%s | Houston STR' },
  description: 'Professional short-term rental management across Houston, Katy, Rosenberg, Sugar Land and surrounding areas. Find your perfect stay or list your property with us.',
  keywords: ['short term rental', 'Houston rental', 'Katy TX rental', 'property management Texas', 'corporate housing Houston'],
  openGraph: { type: 'website', locale: 'en_US', siteName: 'Houston STR' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfairDisplay.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
