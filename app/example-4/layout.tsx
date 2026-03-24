import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Summit Rally Co. — Off-Road Racing Team",
  description:
    "Official website of Summit Rally Co. Conquering the world's toughest rally stages since 2014.",
};

export default function Example4Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${sora.variable} ${plusJakarta.variable}`}>{children}</div>
  );
}
