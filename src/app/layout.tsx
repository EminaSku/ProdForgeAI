import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ProdForge AI – Intelligent Product Requirement & Architecture Generator",
  description: "Transform your product ideas into comprehensive PRDs, technical architecture, and engineering plans in seconds. AI-powered planning for modern teams.",
  keywords: ["AI", "Product Management", "PRD", "Architecture", "Engineering", "Roadmap", "SaaS", "Planning"],
  authors: [{ name: "ProdForge AI" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "ProdForge AI – From Idea to Architecture in Seconds",
    description: "Transform your product ideas into comprehensive PRDs, technical architecture, and engineering plans with AI.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ProdForge AI",
    description: "From Idea to Architecture in Seconds",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
