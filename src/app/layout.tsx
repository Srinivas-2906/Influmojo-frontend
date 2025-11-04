import type { Metadata } from 'next';
import { Poppins, Alice, Roboto, Roboto_Serif } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const poppins = Poppins({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
  display: 'swap',
});

const alice = Alice({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-alice',
  display: 'swap',
  style: ['normal'],
});

const roboto = Roboto({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
  display: 'swap',
});

const robotoSerif = Roboto_Serif({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Influmojo - Connect Brands with Creators',
  description: 'The ultimate platform for brands and creators to collaborate',
  keywords: ['influencer marketing', 'brand collaboration', 'content creators'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${alice.variable} ${roboto.variable} ${robotoSerif.variable}`}>
      <body className={poppins.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

