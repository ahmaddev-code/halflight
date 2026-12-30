import type { Metadata } from "next";
import { Inter, Cormorant_Garamond, Archivo } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "HALFlight — Curated Lived Spaces",
  description:
    "Luxury architectural portfolio & interior retreat studio crafting quiet, light-led living spaces.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${archivo.variable} ${cormorant.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#0d0e0f] text-[#f4f1ea] antialiased selection:bg-[#b84a39]/35 selection:text-[#f4f1ea]"
      >
        {children}
      </body>
    </html>
  );
}
