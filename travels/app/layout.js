import { Playfair_Display, Source_Sans_3 } from 'next/font/google';
import './globals.css';

const head = Playfair_Display({ subsets: ['latin'], variable: '--font-head' });
const body = Source_Sans_3({ subsets: ['latin'], variable: '--font-body' });

export const metadata = {
  title: 'Wanderline Travels',
  description: 'Thoughtfully planned journeys, from first idea to safe return.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
