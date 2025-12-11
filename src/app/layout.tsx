import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google"; // [MODIFY]
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "InstaWrap 2025",
  description: "Your 2025 Instagram Wrapped",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-[#F9FAFB]`}
      >
        {children}
      </body>
    </html>
  );
}
