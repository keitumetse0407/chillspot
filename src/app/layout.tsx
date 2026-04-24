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
  title: "Sparkle Car Wash & Grill | Car Wash & Fresh Food",
  description: "Premium car wash services and delicious grilled chicken, russians, fish, and fresh produce. Visit us in South Africa!",
  keywords: "car wash, car wash near me, grilled chicken, russians, fish and chips, fresh produce, South Africa",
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