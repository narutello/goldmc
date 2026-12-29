import type { Metadata } from "next";
import { Inter, Silkscreen, Vazirmatn } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const silkscreen = Silkscreen({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-silkscreen",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GOLDCRAFT — Official Minecraft Server | mc.goldcraft.ir",
  description:
    "Official GOLDCRAFT Minecraft network: Survival, Skyblock, OneBlock, Creative, CakeWars, Anarchy. Java & Bedrock 1.20.4 - 1.21+. Join mc.goldcraft.ir",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${silkscreen.variable} ${vazirmatn.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
