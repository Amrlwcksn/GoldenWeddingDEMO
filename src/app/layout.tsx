import type { Metadata } from "next";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Golden Wedding Tracker — Demo EXPO",
  description: "Demo UI Golden Wedding Tracker untuk EXPO. Data contoh, tidak disimpan.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${instrumentSans.variable} ${instrumentSerif.variable} h-full`}>
      <body className="h-full">{children}</body>
    </html>
  );
}
