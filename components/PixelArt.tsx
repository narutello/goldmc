"use client";

import React, { useEffect, useRef } from "react";
import type { ItemId, ModeId } from "./types";

export function BrandLogoSvg({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect width="16" height="16" fill="#D98A16" />
      <rect x="1" y="1" width="14" height="14" fill="#F5B82E" />
      <rect x="1" y="1" width="12" height="2" fill="#FFF28A" />
      <rect x="1" y="1" width="2" height="12" fill="#FCE268" />
      <rect x="3" y="3" width="4" height="3" fill="#FFF8B8" opacity="0.65" />
      <rect x="13" y="3" width="2" height="12" fill="#B86B0A" />
      <rect x="3" y="13" width="12" height="2" fill="#9E5706" />
      <rect x="5" y="5" width="6" height="6" fill="#C97B10" opacity="0.45" />
    </svg>
  );
}

export function ItemIcon({ item, size = 28 }: { item: ItemId; size?: number }) {
  const palette: Record<ItemId, { top: string; mid: string; dark: string; accent: string }> = {
    gold_ingot: { top: "#FFF38A", mid: "#F5B82E", dark: "#B86B0A", accent: "#FFFDE0" },
    gold_block: { top: "#FFF49C", mid: "#F5B82E", dark: "#9E5706", accent: "#D98A16" },
    diamond: { top: "#B8FFF6", mid: "#3FE0D0", dark: "#1B8C8A", accent: "#E9FFFC" },
    emerald: { top: "#8CFFB0", mid: "#17DD62", dark: "#0D7D38", accent: "#D2FFE2" },
    obsidian: { top: "#483B66", mid: "#1B1528", dark: "#0B0812", accent: "#7B5AC4" },
    oak_planks: { top: "#D3A86C", mid: "#B5894C", dark: "#7D582B", accent: "#E2BE89" },
    stick: { top: "#C79657", mid: "#9A6B32", dark: "#634018", accent: "#DFB57D" },
    iron_ingot: { top: "#FFFFFF", mid: "#C6CFD8", dark: "#788491", accent: "#E7EDF2" },
    cake: { top: "#FFF8F2", mid: "#E9A98D", dark: "#A65A45", accent: "#C93D4B" },
    ender_pearl: { top: "#69F0C8", mid: "#156E66", dark: "#0B2936", accent: "#A3FFE3" },
    grass_block: { top: "#68C943", mid: "#8E5E35", dark: "#5E3B1E", accent: "#4EA62D" },
    redstone: { top: "#FF6B6B", mid: "#D91E18", dark: "#7A0D0A", accent: "#FFA8A8" },
    gold_sword: { top: "#FFF59E", mid: "#F5B82E", dark: "#9E5706", accent: "#8C5828" },
    gold_pickaxe: { top: "#FFF59E", mid: "#F5B82E", dark: "#9E5706", accent: "#8C5828" },
    ender_chest: { top: "#2C5E63", mid: "#161B29", dark: "#0A0C14", accent: "#F5B82E" },
    beacon: { top: "#B8FFF6", mid: "#5CE6DA", dark: "#22787A", accent: "#F5B82E" },
  };

  const c = palette[item];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {item === "gold_sword" ? (
        <>
          <rect x="11" y="2" width="3" height="3" fill={c.top} />
          <rect x="9" y="4" width="3" height="3" fill={c.mid} />
          <rect x="7" y="6" width="3" height="3" fill={c.mid} />
          <rect x="5" y="8" width="3" height="3" fill={c.dark} />
          <rect x="4" y="9" width="4" height="2" fill={c.accent} />
          <rect x="2" y="12" width="3" height="2" fill={c.accent} />
        </>
      ) : item === "gold_pickaxe" ? (
        <>
          <rect x="4" y="2" width="8" height="3" fill={c.top} />
          <rect x="2" y="4" width="3" height="3" fill={c.mid} />
          <rect x="11" y="4" width="3" height="3" fill={c.mid} />
          <rect x="7" y="5" width="2" height="9" fill={c.accent} />
        </>
      ) : item === "cake" ? (
        <>
          <rect x="2" y="5" width="12" height="2" fill={c.top} />
          <rect x="4" y="3" width="2" height="2" fill={c.accent} />
          <rect x="2" y="7" width="12" height="6" fill={c.mid} />
          <rect x="2" y="12" width="12" height="2" fill={c.dark} />
        </>
      ) : item === "stick" ? (
        <>
          <rect x="11" y="2" width="3" height="3" fill={c.top} />
          <rect x="8" y="5" width="3" height="3" fill={c.mid} />
          <rect x="5" y="8" width="3" height="3" fill={c.mid} />
          <rect x="2" y="11" width="3" height="3" fill={c.dark} />
        </>
      ) : (
        <>
          <rect x="2" y="2" width="12" height="12" fill={c.dark} />
          <rect x="2" y="2" width="11" height="11" fill={c.mid} />
          <rect x="2" y="2" width="11" height="4" fill={c.top} />
          <rect x="5" y="5" width="6" height="6" fill={c.accent} opacity="0.55" />
        </>
      )}
    </svg>
  );
}

export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let mouseX = 0.5;
    let mouseY = 0.5;

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX / Math.max(1, window.innerWidth);
      mouseY = e.clientY / Math.max(1, window.innerHeight);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || 560;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMove);

    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: (i * 97) % 1000,
      y: (i * 53) % 500,
      size: 4 + (i % 3) * 2,
      speedY: 0.25 + (i % 5) * 0.08,
      gold: i % 3 === 0,
    }));

    const render = (time: number) => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || 560;
      const px = (mouseX - 0.5) * 24;
      const py = (mouseY - 0.5) * 12;

      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, "#0b1020");
      sky.addColorStop(0.55, "#192642");
      sky.addColorStop(1, "#2a241b");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sun / Gold Halo
      const sunX = w * 0.78 + px * 0.4;
      const sunY = h * 0.24 + py * 0.3;
      ctx.fillStyle = "rgba(252, 238, 75, 0.14)";
      ctx.fillRect(sunX - 72, sunY - 72, 144, 144);
      ctx.fillStyle = "#FCEE4B";
      ctx.fillRect(sunX - 28, sunY - 28, 56, 56);

      // Pixel clouds
      ctx.fillStyle = "rgba(255, 248, 220, 0.18)";
      for (let i = 0; i < 5; i++) {
        const cx = ((time * 0.015 + i * 280 + px * 0.6) % (w + 200)) - 120;
        const cy = 62 + (i % 3) * 34;
        ctx.fillRect(cx, cy, 96, 18);
        ctx.fillRect(cx + 18, cy - 12, 58, 12);
      }

      // Mountains
      const block = 24;
      const groundY = h - 96;
      for (let x = -block; x < w + block; x += block) {
        const n = Math.sin((x + px * 0.8) * 0.012) * 58 + Math.cos(x * 0.027) * 28;
        const topY = groundY - 88 - Math.max(0, n);
        ctx.fillStyle = "#2b364d";
        ctx.fillRect(x, topY, block, h - topY);
        if (topY < groundY - 115) {
          ctx.fillStyle = "#dce6f2";
          ctx.fillRect(x, topY, block, 18);
        }
      }

      // Foreground grass + gold vein dirt
      for (let x = -block; x < w + block; x += block) {
        const y = groundY + Math.sin((x + px * 1.4) * 0.02) * 8;
        ctx.fillStyle = "#4d9e38";
        ctx.fillRect(x, y, block, 18);
        ctx.fillStyle = "#6e472b";
        ctx.fillRect(x, y + 18, block, h - y);
        if ((Math.floor(x / block) + 3) % 7 === 0) {
          ctx.fillStyle = "#F5B82E";
          ctx.fillRect(x + 6, y + 36, 10, 10);
        }
      }

      // Floating gold & spore particles
      for (const p of particles) {
        const pyPos = (p.y - time * p.speedY * 0.04 + h) % h;
        const pxPos = (p.x + px * 0.9) % w;
        ctx.fillStyle = p.gold ? "rgba(252, 238, 75, 0.72)" : "rgba(182, 255, 198, 0.35)";
        ctx.fillRect(pxPos, pyPos, p.size, p.size);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}

export function ModeArt({ mode }: { mode: ModeId }) {
  const configs: Record<
    ModeId,
    { sky: string; hill: string; accent: string; badge: string }
  > = {
    survival: { sky: "#183326", hill: "#3f9142", accent: "#F5B82E", badge: "SMP" },
    skyblock: { sky: "#152b47", hill: "#4ca6d8", accent: "#7ef2d4", badge: "ISLAND" },
    oneblock: { sky: "#291c3d", hill: "#65b844", accent: "#FCEE4B", badge: "1×1" },
    creative: { sky: "#1f2544", hill: "#9b5de5", accent: "#f15bb5", badge: "BUILD" },
    cakewars: { sky: "#421d28", hill: "#e9a98d", accent: "#ff595e", badge: "PVP" },
    anarchy: { sky: "#19131f", hill: "#2c1e36", accent: "#ff3b30", badge: "NO RULES" },
  };

  const c = configs[mode];

  return (
    <div className="mode-art" style={{ background: c.sky }}>
      <svg viewBox="0 0 160 72" shapeRendering="crispEdges" aria-hidden="true">
        <rect width="160" height="72" fill={c.sky} />
        <circle cx="128" cy="20" r="10" fill={c.accent} opacity="0.85" />
        <rect x="0" y="46" width="160" height="26" fill={c.hill} opacity="0.35" />
        {mode === "skyblock" || mode === "oneblock" ? (
          <>
            <rect x="52" y="28" width="56" height="10" fill={c.hill} />
            <rect x="60" y="38" width="40" height="16" fill="#6e472b" />
            <rect x="70" y="54" width="20" height="8" fill="#4f321d" />
          </>
        ) : (
          <>
            <rect x="0" y="44" width="160" height="8" fill={c.hill} />
            <rect x="0" y="52" width="160" height="20" fill="#4a311e" />
          </>
        )}
        <rect x="72" y="18" width="16" height="16" fill={c.accent} />
        <rect x="75" y="21" width="10" height="10" fill="#FFF8B8" opacity="0.55" />
      </svg>
      <span className="mode-badge">{c.badge}</span>
    </div>
  );
}
