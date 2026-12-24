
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
    default:
      "Car Rental in Nallasopara | Shraddha Tours & Travels",
    template: "%s | Shraddha Tours & Travels",
  },

  description:
    "Looking for car rental in Nallasopara, Palghar? Book a Maruti Suzuki Ertiga with All India Permit for local, outstation and long-distance journeys. Contact Shraddha Tours & Travels.",

  applicationName: "Shraddha Tours & Travels",

  keywords: [
    "car rental in Nallasopara",
    "Ertiga on rent in Nallasopara",
    "car rental in Nallasopara East",
    "taxi service in Nallasopara",
    "car rental in Palghar",
    "All India Permit car rental",
    "outstation car rental",
    "Shraddha Tours and Travels",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BASE_URL,
    siteName: "Shraddha Tours & Travels",
    title:
      "Car Rental in Nallasopara | Shraddha Tours & Travels",
    description:
      "Book an Ertiga with All India Permit for local and outstation journeys from Nallasopara East, Palghar.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Shraddha Tours & Travels Car Rental",
      },
    ],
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
