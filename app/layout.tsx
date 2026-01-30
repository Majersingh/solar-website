import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Popup from "@/components/Popup";
import { companyConfig } from "@/config/company";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${companyConfig.brandName} - ${companyConfig.tagline}`,
  description: `${companyConfig.brandName} provides comprehensive renewable energy solutions including solar on-grid, off-grid, hybrid systems, and small wind turbines across India. ${companyConfig.experience} of excellence in clean energy.`,
  keywords: "solar energy, renewable energy, solar panels, solar power, wind turbines, hybrid solar systems, clean energy, India",
  authors: [{ name: companyConfig.brandName }],
  openGraph: {
    title: `${companyConfig.brandName} - ${companyConfig.tagline}`,
    description: "Leading renewable energy solutions provider in India",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Popup />
      </body>
    </html>
  );
}
