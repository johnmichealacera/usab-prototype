import type { Metadata } from 'next';
import { Alata, Instrument_Sans, Spline_Sans_Mono } from 'next/font/google';
import './globals.css';
import { UsabProvider } from '@/components/UsabProvider';

const alata = Alata({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-alata',
  display: 'swap',
});

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument-sans',
  display: 'swap',
});

const splineSansMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['500'],
  variable: '--font-spline-sans-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'USAB — Community Environmental Sustainability Platform',
  description:
    'Youth-led waste segregation, AI waste identification, eco-challenges, and community sustainability platform for Socorro, Surigao del Norte.',
  openGraph: {
    title: 'USAB — Community Environmental Sustainability Platform',
    description:
      'Youth-led waste segregation, AI waste identification, eco-challenges, and community sustainability platform for Socorro, Surigao del Norte.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'USAB — Community Environmental Sustainability Platform',
    description:
      'Youth-led waste segregation, AI waste identification, eco-challenges, and community sustainability platform for Socorro, Surigao del Norte.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${alata.variable} ${instrumentSans.variable} ${splineSansMono.variable}`}
    >
      <body className="bg-surface text-on-surface font-body antialiased" suppressHydrationWarning>
        <UsabProvider>{children}</UsabProvider>
      </body>
    </html>
  );
}
