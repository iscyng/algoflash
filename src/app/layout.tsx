import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navigation } from "@/components/navigation";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AlgoFlash - LeetCode Mastery in Your Pocket",
  description:
    "Master data structures and algorithms through spaced repetition. A mobile-first flashcard app for developers.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "AlgoFlash",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: "AlgoFlash - LeetCode Mastery in Your Pocket",
    description:
      "Master data structures and algorithms through spaced repetition.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AlgoFlash - LeetCode Mastery in Your Pocket",
    description:
      "Master data structures and algorithms through spaced repetition.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}
      >
        <div className="min-h-screen">
          {children}
        </div>
        <Navigation />
      </body>
    </html>
  );
}
