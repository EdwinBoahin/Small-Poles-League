
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Small Poles League",
  description: "Official Small Poles League website. Fixtures, results and league standings.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
