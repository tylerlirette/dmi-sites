import type { Metadata } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";

const dmSerif = DM_Serif_Display({
  variable: "--font-dm-serif",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "James Thornton — Professional GT Racing Driver",
  description:
    "Official website of James Thornton. 15 years of professional GT racing, multiple championship titles, and an unwavering pursuit of excellence.",
};

export default function Example3Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${dmSerif.variable} ${inter.variable}`}>{children}</div>
  );
}
