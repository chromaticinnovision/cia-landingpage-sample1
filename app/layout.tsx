import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agarwood Wellness | Premium Agarwood Powder 300g",
  description:
    "Premium agarwood powder for meditation, relaxation, prayer, and peaceful daily rituals."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
