import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll/SmoothScroll";
import Navbar from "@/components/Navbar/Navbar";

export const metadata: Metadata = {
  title: "AirClub | Revenda Apple Premium",
  description: "A experiência definitiva em aquisição e revenda de produtos Apple premium.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Navbar />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
