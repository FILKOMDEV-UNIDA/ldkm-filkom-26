import type { Metadata } from "next";
import { Pixelify_Sans, Plus_Jakarta_Sans, Silkscreen } from "next/font/google";
import "./globals.css";

const pixel = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-pixel",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LDKM FILKOM 2026 — Beyond Hesitation, Into Action",
  description:
    "Latihan dasar kepemimpinan Fakultas Ilmu Komputer, 01—02 Februari 2026 di Camping Gayatri Mountain Adventure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${pixel.variable} ${silkscreen.variable} ${jakarta.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
