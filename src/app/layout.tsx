import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chicky Run IndNo1 Indian Mobile Game",
  description: "Mobile gaming landing page for Chicky Run",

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