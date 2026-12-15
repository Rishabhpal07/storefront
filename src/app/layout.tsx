import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Storefront — Product Listing",
  description: "A Next.js + Tailwind e-commerce storefront built for the WhatBytes frontend assignment.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
