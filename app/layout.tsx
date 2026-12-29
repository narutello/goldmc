import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GOLDCRAFT — Official Minecraft Server | mc.goldcraft.ir",
  description:
    "Official GOLDCRAFT Minecraft network. Join mc.goldcraft.ir — Java & Bedrock 1.20.4 - 1.21+",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: "#0b0f14", overflow: "hidden" }}>
        {children}
      </body>
    </html>
  );
}
