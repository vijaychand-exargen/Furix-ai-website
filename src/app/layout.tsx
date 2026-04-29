import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Furix AI - AI-Powered Cybersecurity Platform",
  description:
    "Agentless vulnerability scanning with autonomous AI agents. Deploy in minutes. Context-aware risk scoring. Automated compliance mapping.",
  icons: {
    icon: "/furix-favicon-2026.png",
    apple: "/furix-favicon-2026.png",
  },
  openGraph: {
    title: "Furix AI",
    description: "AI-Powered Cybersecurity That Thinks Like an Attacker",
    images: ["/og-image.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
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
