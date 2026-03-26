import type { Metadata } from "next";
import { Bebas_Neue, Barlow_Condensed, Space_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { TransitionProvider } from "@/context/TransitionContext";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  weight: "400",
  variable: "--font-bebas",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const barlowCondensed = Barlow_Condensed({
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-spacemono",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "Mharbhi Brando Dela Torre — Cybersecurity & Web Developer",
  description:
    "Information Technology student at Cavite State University. Cybersecurity analyst, ethical hacker, and web developer. Penetration testing, vulnerability assessment, and secure development.",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Mharbhi Brando Dela Torre — Cybersecurity & Web Developer",
    description: "Cybersecurity analyst and web developer. Building secure applications.",
    url: "https://bdt.ninja",
    siteName: "bdt.ninja",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mharbhi Brando Dela Torre — Cybersecurity & Web Developer",
    description: "Cybersecurity and web development.",
  },
  metadataBase: new URL("https://bdt.ninja"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${bebasNeue.variable} ${barlowCondensed.variable} ${spaceMono.variable}`}
      >
        {/* Skip to main content link */}
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {/* Grain paper texture — fixed, above everything except cursor */}
        <div className="grain-layer" aria-hidden="true" />
        <TransitionProvider>{children}</TransitionProvider>
        <Analytics />
      </body>
    </html>
  );
}
