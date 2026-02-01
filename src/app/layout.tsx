import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "VideoForge AI - Create Stunning Animated Videos with AI",
  description: "Transform your ideas into professional animated videos with AI. Simply describe your character and scenario, and watch as our AI brings your vision to life in minutes.",
  keywords: ["AI video creation", "animated videos", "character animation", "AI animation", "video generator"],
  authors: [{ name: "VideoForge AI" }],
  openGraph: {
    title: "VideoForge AI - Create Stunning Animated Videos with AI",
    description: "Transform your ideas into professional animated videos with AI-powered character creation and scenario generation.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "VideoForge AI - Create Stunning Animated Videos with AI",
    description: "Transform your ideas into professional animated videos with AI-powered character creation and scenario generation.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans`}>
        {children}
      </body>
    </html>
  );
}
