import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Buen Mate | Mates Artesanales, Bombillas y Yerba",
  description:
    "Tienda boutique de mates artesanales, bombillas de alpaca y yerba seleccionada. Envíos a todo el país.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="bg-[#FAF8F5] text-[#1F2421] antialiased selection:bg-[#2D4F38] selection:text-[#FAF8F5]">
        {children}
      </body>
    </html>
  );
}