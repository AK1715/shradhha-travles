
import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";

const BASE_URL = "https://shradhha-travles-all-india.vercel.app";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Shraddha Tours & Travels | All India Car Rental",
    template: "%s | Shraddha Tours & Travels",
  },

  description:
    "Book Maruti Suzuki Ertiga Tour M with Shraddha Tours & Travels in Nallasopara East, Palghar. All India Permit car rental for local, outstation and long-distance travel.",

  applicationName: "Shraddha Tours & Travels",

  keywords: [
    "Shraddha Tours and Travels",
    "car rental Nallasopara",
    "Ertiga on rent Nallasopara",
    "car rental Palghar",
    "All India Permit car rental",
    "outstation car rental",
    "Maruti Suzuki Ertiga rental",
    "taxi service Nallasopara",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Shraddha Tours & Travels",
    title: "Shraddha Tours & Travels | All India Car Rental",
    description:
      "Book an Ertiga Tour M with All India Permit from Nallasopara East, Palghar. Contact Shraddha Tours & Travels for your journey.",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shraddha Tours & Travels | All India Car Rental",
    description:
      "Reliable Ertiga car rental from Nallasopara East, Palghar.",
  },

  verification: {
    google: "Z6WxW-eTbeUG5B_-S5xUVO0KiryEivgCUiBZXJPvdJg",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
