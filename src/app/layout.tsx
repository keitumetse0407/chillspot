import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NOWADAYS CHILLSPOT | Car Wash & Grill | South Africa",
  description: "Premium car wash services and delicious grilled chicken, russians, fish, and fresh produce. Clean cars, great food - visit ChillSpot!",
  keywords: "car wash, car detailing, grilled chicken, russians, fish and chips, fresh produce, South Africa",
  icons: {
    icon: "/logo-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} min-h-screen flex flex-col bg-slate-50`}>
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}