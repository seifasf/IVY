import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Ivy - Young Men's Underwear Brand",
  description: "Discover Ivy's crazy strap designs that are clean and functional. Premium underwear for young men aged 18-35 in Cairo, Egypt.",
  keywords: "underwear, men's underwear, boxers, Cairo, Egypt, young men, fashion",
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-primary-black text-primary-white`}
      >
        <Navigation />
        {children}
      </body>
    </html>
  );
}
