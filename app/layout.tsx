import type { Metadata } from "next";
import "./globals.css";
import { Space_Grotesk, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk"
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portella.photo"),
  title: "Portella Photo — Skate • Rua • Cidade • Natureza",
  description:
    "Portella Photo — portfólio urbano de Reginaldo Portella. Fotografia autoral com skate, rua, cidade e natureza.",
  openGraph: {
    title: "Portella Photo",
    description:
      "Fotografia urbana e natureza por Reginaldo Portella. Skate • Rua • Cidade • Natureza.",
    url: "https://portella.photo",
    siteName: "Portella Photo",
    images: [
      {
        url: "/og-cover.jpg",
        width: 1200,
        height: 630,
        alt: "Portella Photo"
      }
    ],
    locale: "pt_BR",
    type: "website"
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="bg-black text-white antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        <Navbar />
        <main className="mx-auto min-h-screen max-w-6xl px-6 pt-28 pb-16">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

