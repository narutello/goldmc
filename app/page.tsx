import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "GOLDCRAFT — Official Minecraft Server | mc.goldcraft.ir",
  description:
    "Official GOLDCRAFT Minecraft network: Survival, Skyblock, OneBlock, Creative, CakeWars, Anarchy. Java & Bedrock 1.20.4 - 1.21+. Join mc.goldcraft.ir",
};

export default function HomePage() {
  return (
    <iframe
      src="/official.html"
      title="GOLDCRAFT — Official Minecraft Server"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        border: "none",
        margin: 0,
        padding: 0,
        display: "block",
        background: "#0b0f14",
      }}
    />
  );
}
