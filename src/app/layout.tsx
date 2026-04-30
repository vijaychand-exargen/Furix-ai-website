import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://furix.ai";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Furix AI — AI-Powered Cybersecurity Platform",
    template: "%s | Furix AI",
  },
  description:
    "Agentless vulnerability scanning with autonomous AI agents. Deploy in minutes. Context-aware risk scoring. Automated compliance mapping.",
  applicationName: "Furix AI",
  keywords: [
    "cybersecurity",
    "vulnerability management",
    "AI security",
    "agentless scanning",
    "compliance mapping",
    "threat detection",
  ],
  authors: [{ name: "Furix AI" }],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    title: "Furix AI — AI-Powered Cybersecurity Platform",
    description: "AI-Powered Cybersecurity That Thinks Like an Attacker",
    url: SITE_URL,
    siteName: "Furix AI",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Furix AI — AI-Powered Cybersecurity Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Furix AI — AI-Powered Cybersecurity Platform",
    description: "AI-Powered Cybersecurity That Thinks Like an Attacker",
    images: ["/og-image.png"],
    creator: "@furixai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${GeistSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
