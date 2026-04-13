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
    "Power BI dashboards, Power Platform automation, and AI-assisted analytics for teams that need faster decisions.",
  openGraph: {
    title: "Latent Data Solutions",
    description: "Turn operational data into dashboards, automation, and AI-backed insights.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Latent Data Solutions",
    description: "Power BI dashboards, automation, and AI-backed analytics."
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
