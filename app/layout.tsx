import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('https://hostbreakdown.com'),
  title: {
    default: 'HostBreakdown — Honest Email & Web Hosting Comparisons',
    template: '%s | HostBreakdown',
  },
  description:
    'Compare the best email and website hosting bundles for small businesses. Side-by-side pricing, features, and honest reviews.',
  openGraph: {
    type: 'website',
    siteName: 'HostBreakdown',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
