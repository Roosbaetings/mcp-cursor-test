import type { Metadata } from "next";
import { Istok_Web, Jacques_Francois } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./ThemeProvider";

const istok = Istok_Web({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jacques = Jacques_Francois({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Roos — Creative frontend developer",
  description:
    "Portfolio van Roos. Creative frontend developer. Projecten, blog en contact.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" suppressHydrationWarning className={`${istok.variable} ${jacques.variable}`}>
      <body className="min-h-screen font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
