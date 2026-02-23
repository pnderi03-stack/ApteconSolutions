import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import StructuredData from "./components/StructuredData";
import GoogleAnalytics from "./components/GoogleAnalytics";
import CookieConsent from "./components/CookieConsent";
import WhatsAppButton from "./components/WhatsAppButton";
import ProgressBar from "./components/ProgressBar";
import LiveChat from "./components/LiveChat";
import NewsletterPopup from "./components/NewsletterPopup";
import { ToastProvider } from "./components/Toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Aptecon Solutions - Architecture & Design Excellence",
    template: "%s | Aptecon Solutions",
  },
  description:
    "Leading architecture firm specializing in innovative design and sustainable building solutions across East Africa. 25 years of excellence in residential, commercial, and sustainable architecture.",
  keywords: [
    "architecture",
    "Kenya",
    "sustainable design",
    "residential architecture",
    "commercial buildings",
    "architectural services",
    "Nairobi architects",
    "green building",
    "LEED certification",
  ],
  authors: [{ name: "Aptecon Solutions" }],
  creator: "Aptecon Solutions",
  publisher: "Aptecon Solutions",
  metadataBase: new URL("https://apteconsolutions.com"),
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://apteconsolutions.com",
    siteName: "Aptecon Solutions",
    title: "Aptecon Solutions - Architecture & Design Excellence",
    description:
      "Leading architecture firm in East Africa. Award-winning designs, sustainable solutions, 25 years of excellence.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Aptecon Solutions Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aptecon Solutions - Architecture & Design Excellence",
    description:
      "Leading architecture firm in East Africa. Award-winning designs, sustainable solutions.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&h=630&fit=crop",
    ],
    creator: "@apteconsolutions",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <StructuredData />
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#2563eb" />
        {/* Google Custom Search Engine */}
        <script
          async
          src="https://cse.google.com/cse.js?cx=1469d72168991404d"
        ></script>
      </head>
      <body className={inter.className}>
        <ToastProvider>
          <GoogleAnalytics GA_MEASUREMENT_ID="G-XXXXXXXXXX" />
          <ProgressBar />

          <Navbar />
          {children}
          <Footer />

          <ScrollToTop />
          <WhatsAppButton />
          <LiveChat />
          <CookieConsent />
          <NewsletterPopup />
        </ToastProvider>
      </body>
    </html>
  );
}
