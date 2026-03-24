import type { Metadata } from "next";
import { Space_Grotesk, Outfit } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Marco Vega — Racing Driver",
  description:
    "Official website of Marco Vega. Young. Fast. Hungry. Rising through the ranks of professional motorsport.",
};

export default function Example2Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${spaceGrotesk.variable} ${outfit.variable}`}>
      {children}
    </div>
  );
}
