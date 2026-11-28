import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

import { GoogleAnalytics } from "@/components/layout/google-analytics";
import { business } from "@/data/business";
import "./globals.css";

// next/font downloads the font at build time and serves it from our own
// domain: no layout shift and no request to Google from the visitor's browser.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `AC Repair & Service in Chromepet, Chitlapakkam | ${business.name}`,
    template: `%s | ${business.name}`, // pages set just "AC Gas Filling" etc.
  },
  description: business.description,
  applicationName: business.name,
};

export const viewport: Viewport = {
  themeColor: "#1d4ed8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
