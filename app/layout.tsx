import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Sans, JetBrains_Mono, Syne } from "next/font/google";
import { AppProviders } from "@/components/providers/AppProviders";
import "./globals.css";

const display = Syne({ subsets: ["latin"], variable: "--font-display" });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000"),
  title: {
    default: "Latent Data Solutions",
    template: "%s | Latent Data Solutions"
  },
  description:
    "Professional data academy for SQL, Excel, Python, AI, practical labs, and certification-ready learning paths.",
  openGraph: {
    title: "Latent Data Solutions",
    description: "Learn SQL, Excel, Python, and AI through structured programs, labs, and certification pathways.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Latent Data Solutions",
    description: "Corporate learning platform for modern data skills and certification."
  }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
