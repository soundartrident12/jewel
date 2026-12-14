import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dulhan Jewels — Design Variants",
  description: "Three premium landing page design systems for Dulhan Jewels"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
