import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://decision-helper.vercel.app'),
  title: {
    default: "Decision Helper - Make Better Choices with Confidence",
    template: "%s | Decision Helper"
  },
  description: "Free decision-making tool to help you make better choices in life, career, and business. Get expert guidance, compare options, and make confident decisions with our comprehensive decision helper platform.",
  keywords: [
    "decision making",
    "decision helper",
    "choice assistant",
    "decision tool",
    "life decisions",
    "career decisions",
    "business decisions",
    "decision framework",
    "pros and cons",
    "decision analysis",
    "make better choices",
    "decision support",
    "decision making process",
    "decision making tool online",
    "free decision helper"
  ],
  authors: [{ name: "Decision Helper Team" }],
  creator: "Decision Helper",
  publisher: "Decision Helper",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://decision-helper.vercel.app",
    title: "Decision Helper - Make Better Choices with Confidence",
    description: "Free decision-making tool to help you make better choices in life, career, and business.",
    siteName: "Decision Helper",
  },
  twitter: {
    card: "summary_large_image",
    title: "Decision Helper - Make Better Choices with Confidence",
    description: "Free decision-making tool to help you make better choices in life, career, and business.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google AdSense - Replace with your AdSense ID */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <link rel="canonical" href="https://decision-helper.vercel.app" />
      </head>
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
