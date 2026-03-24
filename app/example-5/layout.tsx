import type { Metadata } from "next";
import { Lora, Inter } from "next/font/google";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Elena Vasquez — Formula Regional Racing Driver",
  description:
    "Official website of Elena Vasquez. Competing in the Formula Regional European Championship with Prestige Motorsport.",
};

export default function Example5Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${lora.variable} ${inter.variable}`}>{children}</div>
  );
}
