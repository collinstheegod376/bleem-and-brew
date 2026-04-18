import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Bloom & Brew | Crafted with intention",
  description: "Crafted with intention. Served with clarity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="bg-bb-black text-white antialiased selection:bg-bb-matcha selection:text-white">
        {children}
      </body>
    </html>
  );
}
