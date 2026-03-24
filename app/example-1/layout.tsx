import type { Metadata } from "next";
import { Rajdhani, Inter } from "next/font/google";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apex Racing — Championship Motorsport Team",
  description:
    "Official website of Apex Racing. Competing at the highest level of professional motorsport.",
};

export default function Example1Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${rajdhani.variable} ${inter.variable}`}>{children}</div>
  );
}
