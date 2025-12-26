import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Sora } from 'next/font/google';

const sora = Sora({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sora',
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Instituto IEI",
  description: "Plataforma educativa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
       <body
        className={`
          ${sora.variable}
          ${geistMono.variable}
          antialiased
          bg-slate-900
          text-white
          font-[var(--font-sora)]
        `}
      >
        {/* Navbar global */}
        <Navbar />

        {/* Contenido de cada página */}
        <main className="min-h-screen">
          {children}
        </main>

        {/* Footer global */}
        <Footer />

        <WhatsAppButton />
      </body>
    </html>
  );
}
