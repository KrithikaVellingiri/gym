import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import { BookingProvider } from "@/lib/booking-context";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "IRONEDGE — The Kinetic Standard",
  description:
    "Premium performance gym. Unleash your kinetic potential with world-class trainers, precision equipment, and data-driven training.",
  keywords: ["gym", "fitness", "training", "premium", "IRONEDGE"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`}>
      <body className="antialiased font-body">
        <BookingProvider>{children}</BookingProvider>
      </body>
    </html>
  );
}
