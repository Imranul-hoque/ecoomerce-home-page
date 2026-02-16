import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const font = Inter({
  subsets : ["latin"],
  weight : ["400","500", "600"]
})

export const metadata: Metadata = {
  title: "Amazon Landing page",
  description: "Create Beautiful Amazon landing page with next.js and tailwindcss.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${font.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
