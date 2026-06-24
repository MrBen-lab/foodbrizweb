import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/app/components";
import { CartProvider } from "@/app/context/CartContext";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "FoodBriz — Authentic Flavors, Freshly Prepared",
    template: "%s | FoodBriz",
  },
  description:
    "Order premium pickles, ready-to-eat meals, and regional delicacies. Authentic flavors delivered fresh to your doorstep.",
  keywords: [
    "food delivery",
    "pickles",
    "ready to eat",
    "regional food",
    "indian cuisine",
    "homemade food",
    "authentic flavors",
  ],
  authors: [{ name: "Nexxatom Technologies" }],
  creator: "FoodBriz",
  publisher: "FoodBriz",
  robots: "index, follow",
  metadataBase: new URL("https://foodbriz.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://foodbriz.com",
    siteName: "FoodBriz",
    title: "FoodBriz — Authentic Flavors, Freshly Prepared",
    description:
      "Order premium pickles, ready-to-eat meals, and regional delicacies. Authentic flavors delivered fresh to your doorstep.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FoodBriz - Authentic Indian Food Delivery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FoodBriz — Authentic Flavors, Freshly Prepared",
    description:
      "Order premium pickles, ready-to-eat meals, and regional delicacies.",
    images: ["/og-image.jpg"],
  },
  verification: {
    google: "your-google-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <head>
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
        <Script
          src="https://sdk.cashfree.com/js/v3/cashfree.js"
          strategy="lazyOnload"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <CartProvider>
          <div className="flex-1 flex flex-col">{children}</div>
        </CartProvider>
        <Footer />
      </body>
    </html>
  );
}