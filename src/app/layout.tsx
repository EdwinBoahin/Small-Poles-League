
import "./globals.css";

export const metadata = {
  title: "Small Poles League",
  description:
    "Official Small Poles League website. Fixtures, results and league standings.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
