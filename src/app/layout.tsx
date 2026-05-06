import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "@/src/components/layout/Footer";

import { Be_Vietnam_Pro, Inter } from "next/font/google";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin"],
  variable: "--font-be",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`${beVietnam.variable} ${inter.variable}`}
    >
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}