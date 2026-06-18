import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: {
    template: '%s — DevConnect',
    default: 'DevConnect — Find Your Next Project Team',
  },
  description:
    'DevConnect is a developer collaboration platform where you can post side projects, find teammates, and join projects that match your skills.',
  openGraph: {
    title: 'DevConnect — Find Your Next Project Team',
    description:
      'Post side projects, find collaborators, and build something great together.',
    type: 'website',
    siteName: 'DevConnect',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DevConnect — Find Your Next Project Team',
    description:
      'Post side projects, find collaborators, and build something great together.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased flex min-h-screen flex-col bg-white`}>
        <Providers>
          <Navbar />
          <main className="flex-1 bg-[#FAFAFA]">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
