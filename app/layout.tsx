import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';

export const metadata: Metadata = {
  title: {
    default: 'VE Media | Digital Marketing for Small Businesses',
    template: '%s | VE Media'
  },
  description:
    'Budget-friendly digital marketing agency helping small businesses build an online presence and generate real leads.',
  metadataBase: new URL('https://ve-media.example.com')
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
