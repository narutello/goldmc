"use client";

import React, { useEffect, useMemo, useState } from "react";
import { BrandLogoSvg, HeroCanvas, ItemIcon, ModeArt } from "./PixelArt";
import { playClick, playCraft } from "./sfx";
import type { ItemId, Lang, ModeData, ModeId, Recipe } from "./types";

const MAX_SLOTS = 500;
const SERVER_IP = "mc.goldcraft.ir";

const MODES: ModeData[] = [
  {
    id: "survival",
    command: "/server survival",
    basePlayers: 48,
    version: "1.20.4 - 1.21+",
    accent: "#4da64f",
    title: { fa: "سروایول (Survival)", en: "Survival (SMP)" },
    tag: { fa: "اقتصاد و کلیم", en: "Economy & Claims" },
    desc: {
      fa: "تجربه کلاسیک سروایول با سیستم کلیم زمین، بازار بازیکنان، کوئست‌های هفتگی و باس‌های سفارشی.",
      en: "Classic SMP with land claims, player auctions, weekly quests, and custom bosses.",
    },
    features: {
      fa: ["کلیم بدون لگ", "اقتصاد و مزایده", "پت و تلنت سفارشی"],
      en: ["Lag-free claims", "Auction economy", "Custom pets & skills"],
    },
    perks: {
      fa: "شروع با کیت تازه‌وارد و دسترسی به /rtp در بایوم‌های متنوع.",
      en: "Starter kit included with /rtp across diverse biomes.",
    },
  },
  {
    id: "skyblock",
    command: "/server skyblock",
    basePlayers: 34,
    version: "1.20.4 - 1.21+",
    accent: "#4ca6d8",
    title: { fa: "اسکای‌بلاک (Skyblock)", en: "Skyblock" },
    tag: { fa: "جزیره معلق", en: "Sky Islands" },
    desc: {
      fa: "جزیره خود را از صفر بسازید، ژنراتورهای ارتقاپذیر بچینید و با دوستانتان کوئست‌های جزیره را کامل کنید.",
      en: "Expand your floating island, upgrade generators, and complete co-op island missions.",
    },
    features: {
      fa: ["جزیره تیمی تا ۶ نفر", "چالش‌ها و لول‌آپ", "ماشین‌های خودکار"],
      en: ["Co-op up to 6", "Island levels", "Auto-minions"],
    },
    perks: {
      fa: "پشتیبانی از بلوپرینت جزیره و لیدربورد ماهانه.",
      en: "Island blueprints and monthly top-island rewards.",
    },
  },
  {
    id: "oneblock",
    command: "/server oneblock",
    basePlayers: 26,
    version: "1.20.4 - 1.21+",
    accent: "#88d447",
    title: { fa: "وان‌بلاک (OneBlock)", en: "OneBlock" },
    tag: { fa: "بلوک بی‌نهایت", en: "Infinite Phase" },
    desc: {
      fa: "فقط یک بلوک در آسمان! با کندن هر بلوک وارد فازهای جدید، صندوق‌های طلایی و ماب‌های ویژه شوید.",
      en: "Start on a single block in the sky and unlock new phases, loot chests, and mobs.",
    },
    features: {
      fa: ["۱۲ فاز بایومی", "صندوق‌های شانسی", "ارتقای ابزار"],
      en: ["12 biome phases", "Loot crates", "Tool upgrades"],
    },
    perks: {
      fa: "مناسب بازی انفرادی یا دو نفره با پیشرفت سریع.",
      en: "Great solo or duo progression with frequent milestones.",
    },
  },
  {
    id: "creative",
    command: "/server creative",
    basePlayers: 14,
    version: "1.20.4 - 1.21+",
    accent: "#b565f2",
    title: { fa: "کریتیو (Creative)", en: "Creative" },
    tag: { fa: "ساخت‌وساز آزاد", en: "Plot Builds" },
    desc: {
      fa: "زمین‌های بزرگ ساخت‌وساز با ابزار WorldEdit، هدهای تزئینی و مسابقات هفتگی معماری.",
      en: "Spacious plots with WorldEdit tools, custom heads, and weekly build contests.",
    },
    features: {
      fa: ["WorldEdit بهینه", "کپی و شِیر بیلد", "ایونت‌های معماری"],
      en: ["Optimized WorldEdit", "Plot sharing", "Build events"],
    },
    perks: {
      fa: "امکان انتقال طرح‌های منتخب به هاب و لابی سرور.",
      en: "Featured builds can be showcased around the server hub.",
    },
  },
  {
    id: "cakewars",
    command: "/server cakewars",
    basePlayers: 29,
    version: "1.20.4 - 1.21+",
    accent: "#ff595e",
    title: { fa: "کیک‌وارز (CakeWars)", en: "CakeWars" },
    tag: { fa: "نبرد تیمی سریع", en: "BedWars Style" },
    desc: {
      fa: "از کیک تیم خود دفاع کنید، منابع طلا و الماس جمع‌آوری کنید و کیک حریفان را در مچ‌های سریع نابود کنید.",
      en: "Protect your team cake, gather gold and diamonds, and break enemy cakes in fast matches.",
    },
    features: {
      fa: ["سولو، دو نفره و ۴×۴", "آیتم‌های شاپ سفارشی", "رنکینگ رقابتی"],
      en: ["Solo, Duo & 4v4", "Custom shop", "Ranked tiers"],
    },
    perks: {
      fa: "مچ‌میکینگ سریع و انیمیشن‌های اختصاصی شکست کیک.",
      en: "Fast matchmaking and custom cake-break effects.",
    },
  },
  {
    id: "anarchy",
    command: "/server anarchy",
    basePlayers: 19,
    version: "1.20.4 - 1.21+",
    accent: "#ff3b30",
    title: { fa: "آنارشی (Anarchy)", en: "Anarchy" },
    tag: { fa: "بدون قانون", en: "No Rules" },
    desc: {
      fa: "بدون ریست مپ، بدون کلیم و بدون محدودیت. اتحاد بسازید، بیس مخفی بزنید یا در هرج‌ومرج بقا دهید.",
      en: "No map resets, no claims, no rules. Form alliances, hide bases, or survive the chaos.",
    },
    features: {
      fa: ["مپ پایدار", "بدون کلیم و قانون", "آنتی‌چیت متعادل"],
      en: ["Persistent world", "Zero claims/rules", "Balanced anti-cheat"],
    },
    perks: {
      fa: "مخصوص بازیکنان حرفه‌ای و علاقه‌مندان به بقا خالص.",
      en: "Built for veterans who want pure, unfiltered survival.",
    },
  },
];

const RECIPES: Recipe[] = [
  {
    id: "gold_block",
    output: "gold_block",
    count: 1,
    label: { fa: "بلاک طلا (Gold Block)", en: "Gold Block" },
    hint: { fa: "۹ شمش طلا در جدول ۳×۳", en: "9 Gold Ingots in 3×3" },
    pattern: Array(9).fill("gold_ingot"),
  },
  {
    id: "gold_sword",
    output: "gold_sword",
    count: 1,
    label: { fa: "شمشیر طلایی کیک‌وارز", en: "CakeWars Gold Blade" },
    hint: { fa: "۲ شمش طلا + ۱ چوب", en: "2 Gold Ingots + 1 Stick" },
    pattern: [null, "gold_ingot", null, null, "gold_ingot", null, null, "stick", null],
  },
  {
    id: "gold_pickaxe",
    output: "gold_pickaxe",
    count: 1,
    label: { fa: "کلنگ طلایی سرعتی", en: "Haste Gold Pickaxe" },
    hint: { fa: "۳ شمش طلا + ۲ چوب", en: "3 Gold Ingots + 2 Sticks" },
    pattern: [
      "gold_ingot",
      "gold_ingot",
      "gold_ingot",
      null,
      "stick",
      null,
      null,
      "stick",
      null,
    ],
  },
  {
    id: "beacon",
    output: "beacon",
    count: 1,
    label: { fa: "بیکن سرور (VIP Buff)", en: "Server Beacon" },
    hint: { fa: "۳ شیشه/الماس + ۱ ستاره + ۵ ابسیدین", en: "3 Diamond + 1 Gold Block + 5 Obsidian" },
    pattern: [
      "diamond",
      "diamond",
      "diamond",
      "obsidian",
      "gold_block",
      "obsidian",
      "obsidian",
      "obsidian",
      "obsidian",
    ],
  },
];

const INVENTORY_ITEMS: ItemId[] = [
  "gold_ingot",
  "gold_block",
  "diamond",
  "emerald",
  "obsidian",
  "stick",
  "cake",
  "ender_pearl",
  "grass_block",
];

export default function GoldcraftApp() {
  const [lang, setLang] = useState<Lang>("fa");
  const [copied, setCopied] = useState(false);
  const [selectedMode, setSelectedMode] = useState<ModeData | null>(null);
  const [activeHotbar, setActiveHotbar] = useState<ModeId>("survival");
  const [offsets, setOffsets] = useState<Record<ModeId, number>>({
    survival: 0,
    skyblock: 0,
    oneblock: 0,
    creative: 0,
    cakewars: 0,
    anarchy: 0,
  });

  const [grid, setGrid] = useState<(ItemId | null)[]>(RECIPES[0].pattern);
  const [selectedItem, setSelectedItem] = useState<ItemId>("gold_ingot");
  const [craftMessage, setCraftMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  }, [lang]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOffsets((prev) => {
        const next = { ...prev };
        for (const m of MODES) {
          const delta = Math.floor(Math.random() * 5) - 2;
          next[m.id] = Math.max(-6, Math.min(8, prev[m.id] + delta));
        }
        return next;
      });
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const modeCounts = useMemo(() => {
    const map = {} as Record<ModeId, number>;
    for (const m of MODES) {
      map[m.id] = Math.max(1, m.basePlayers + offsets[m.id]);
    }
    return map;
  }, [offsets]);

  const totalOnline = useMemo(
    () => Object.values(modeCounts).reduce((a, b) => a + b, 0),
    [modeCounts]
  );

  const matchedRecipe = useMemo(
    () => RECIPES.find((r) => r.pattern.every((slot, i) => slot === grid[i])) ?? null,
    [grid]
  );

  const copyIp = async () => {
    playClick(740, 0.07);
    try {
      await navigator.clipboard.writeText(SERVER_IP);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const toggleLang = () => {
    playClick(620, 0.05);
    setLang((prev) => (prev === "fa" ? "en" : "fa"));
  };

  const handleSlotClick = (index: number) => {
    playClick(500, 0.045);
    setCraftMessage(null);
    setGrid((prev) => {
      const next = [...prev];
      next[index] = next[index] === selectedItem ? null : selectedItem;
      return next;
    });
  };

  const handleCraftOutput = () => {
    if (!matchedRecipe) return;
    playCraft();
    setCraftMessage(
      lang === "fa"
        ? `ساخته شد: ${matchedRecipe.count} × ${matchedRecipe.label.fa}`
        : `Crafted: ${matchedRecipe.count} × ${matchedRecipe.label.en}`
    );
  };

  const openMode = (mode: ModeData) => {
    playClick(580, 0.05);
    setSelectedMode(mode);
  };

  const t = {
    navModes: lang === "fa" ? "حالت‌های بازی" : "Game Modes",
    navCraft: lang === "fa" ? "میز ساخت" : "Crafting",
    navCommunity: lang === "fa" ? "انجمن" : "Community",
    onlineLabel: lang === "fa" ? "آنلاین" : "Online",
    heroBadge:
      lang === "fa"
        ? "نسخه ۱.۲۰.۴ - ۱.۲۱+ • جاوا و بدراک"
        : "1.20.4 - 1.21+ • Java & Bedrock",
    heroSub:
      lang === "fa"
        ? "نسل جدید سرور ماینکرفت با بایوم‌های ترکیبی. در سروایول، اسکای‌بلاک، وان‌بلاک، کریتیو، کیک‌وارز و آنارشی با پینگ پایین و دوستانتان بازی کنید."
        : "A handcrafted mixed-biome Minecraft network. Jump into Survival, Skyblock, OneBlock, Creative, CakeWars, and Anarchy with smooth low-ping gameplay.",
    copyIp: lang === "fa" ? "کپی آی‌پی" : "Copy IP",
    copied: lang === "fa" ? "کپی شد!" : "Copied!",
    exploreModes: lang === "fa" ? "مشاهده بخش‌های سرور" : "Explore Game Modes",
    statModes: lang === "fa" ? "گیم‌مود" : "MODES",
    statPing: lang === "fa" ? "پینگ پایین" : "LOW PING",
    statUptime: lang === "fa" ? "پایداری" : "UPTIME",
    modesHeading: lang === "fa" ? "بخش‌های سرور GOLDCRAFT" : "GOLDCRAFT Game Modes",
    modesSub:
      lang === "fa"
        ? "روی هر بخش کلیک کنید تا جزئیات و دستور ورود مستقیم را ببینید."
        : "Click any mode to inspect details and its direct join command.",
    players: lang === "fa" ? "پلیر" : "players",
    details: lang === "fa" ? "جزئیات" : "Details",
    craftHeading: lang === "fa" ? "میز ساخت‌وساز تعاملی ۳×۳" : "Interactive 3×3 Crafting",
    craftSub:
      lang === "fa"
        ? "یک آیتم از پایین انتخاب کنید و روی خانه‌های جدول کلیک کنید یا از الگوهای آماده استفاده کنید."
        : "Pick an item below and click grid slots, or load a preset recipe.",
    clearGrid: lang === "fa" ? "پاک کردن" : "Clear",
    presets: lang === "fa" ? "الگوهای آماده:" : "Presets:",
    communityHeading: lang === "fa" ? "انجمن و لیدربورد" : "Community & Realms",
    joinCmd: lang === "fa" ? "دستور ورود:" : "Join command:",
    close: lang === "fa" ? "بستن" : "Close",
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand" onClick={() => playClick(520, 0.04)}>
            <BrandLogoSvg size={34} />
            <div className="brand-text">
              <div className="gold-wordmark brand-word">GOLDCRAFT</div>
              <div className="brand-sub">mc.goldcraft.ir</div>
            </div>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            <a href="#modes">{t.navModes}</a>
            <a href="#crafting">{t.navCraft}</a>
            <a href="#community">{t.navCommunity}</a>
          </nav>

          <div className="topbar-actions">
            <div className="online-pill" title={SERVER_IP}>
              <span className="status-dot" />
              <span className="mono-num">
                {totalOnline} / {MAX_SLOTS}
              </span>
              <span>{t.onlineLabel}</span>
            </div>

            <button type="button" className="lang-btn" onClick={toggleLang}>
              {lang === "fa" ? "EN" : "FA"}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <HeroCanvas />
          <div className="hero-scrim" />
          <div className="container hero-content">
            <div className="hero-badges">
              <span className="badge badge-gold">{t.heroBadge}</span>
              <span className="badge badge-online">
                <span className="status-dot" />
                <span className="mono-num">
                  {totalOnline} / {MAX_SLOTS}
                </span>
                <span>{t.onlineLabel}</span>
              </span>
            </div>

            <h1 className="hero-title">
              <span className="gold-wordmark hero-gold">GOLDCRAFT</span>
            </h1>
            <p className="hero-sub">{t.heroSub}</p>

            <div className="hero-actions">
              <a href="#modes" className="btn-emerald" onClick={() => playClick(460, 0.04)}>
                {t.exploreModes}
              </a>
              <button type="button" className="btn-gold" onClick={copyIp}>
                <span className="mono-ip">{copied ? t.copied : SERVER_IP}</span>
              </button>
            </div>

            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-val">6</div>
                <div className="hero-stat-label">{t.statModes}</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-val hero-stat-ping">{"<18MS"}</div>
                <div className="hero-stat-label">{t.statPing}</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-val hero-stat-up">99.9%</div>
                <div className="hero-stat-label">{t.statUptime}</div>
              </div>
            </div>
          </div>
        </section>

        <section id="modes" className="section">
          <div className="container">
            <div className="section-head">
              <h2>{t.modesHeading}</h2>
              <p>{t.modesSub}</p>
            </div>

            <div className="modes-grid">
              {MODES.map((mode) => (
                <article
                  key={mode.id}
                  className="mode-card"
                  role="button"
                  tabIndex={0}
                  aria-label={mode.title[lang]}
                  onClick={() => openMode(mode)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openMode(mode);
                    }
                  }}
                >
                  <ModeArt mode={mode.id} />
                  <div className="mode-body">
                    <div className="mode-top">
                      <h3>{mode.title[lang]}</h3>
                      <span className="mode-count mono-num">
                        {modeCounts[mode.id]} {t.players}
                      </span>
                    </div>
                    <p className="mode-desc">{mode.desc[lang]}</p>
                    <div className="mode-footer">
                      <code className="cmd-chip">{mode.command}</code>
                      <span className="link-gold">{t.details}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="crafting" className="section section-alt">
          <div className="container">
            <div className="section-head">
              <h2>{t.craftHeading}</h2>
              <p>{t.craftSub}</p>
            </div>

            <div className="craft-panel">
              <div className="craft-presets">
                <span>{t.presets}</span>
                {RECIPES.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="preset-btn"
                    onClick={() => {
                      playClick(640, 0.045);
                      setGrid(r.pattern);
                      setCraftMessage(null);
                    }}
                  >
                    <ItemIcon item={r.output} size={18} />
                    <span>{r.label[lang]}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="preset-btn clear-btn"
                  onClick={() => {
                    playClick(340, 0.045);
                    setGrid(Array(9).fill(null));
                    setCraftMessage(null);
                  }}
                >
                  {t.clearGrid}
                </button>
              </div>

              <div className="craft-workbench">
                <div className="craft-grid" role="grid" aria-label="Crafting Grid">
                  {grid.map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="mc-slot"
                      onClick={() => handleSlotClick(idx)}
                      title={item ?? "Empty"}
                    >
                      {item && <ItemIcon item={item} size={32} />}
                    </button>
                  ))}
                </div>

                <div className="craft-arrow" aria-hidden="true">
                  ➜
                </div>

                <button
                  type="button"
                  className={`mc-slot craft-result ${matchedRecipe ? "ready" : ""}`}
                  onClick={handleCraftOutput}
                  disabled={!matchedRecipe}
                >
                  {matchedRecipe && (
                    <>
                      <ItemIcon item={matchedRecipe.output} size={36} />
                      <span className="slot-count">{matchedRecipe.count}</span>
                    </>
                  )}
                </button>
              </div>

              {craftMessage && <div className="craft-toast">{craftMessage}</div>}

              <div className="palette-row">
                {INVENTORY_ITEMS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`mc-slot sm ${selectedItem === item ? "selected" : ""}`}
                    onClick={() => {
                      playClick(540, 0.04);
                      setSelectedItem(item);
                    }}
                    title={item}
                  >
                    <ItemIcon item={item} size={24} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="community" className="section">
          <div className="container community-grid">
            <div className="info-box">
              <h3>{t.communityHeading}</h3>
              <p>
                {lang === "fa"
                  ? "ایونت‌های هفتگی کیک‌وارز، فصل‌های جدید اسکای‌بلاک و پشتیبانی سریع در دیسکورد و تلگرام."
                  : "Weekly CakeWars tournaments, seasonal Skyblock resets, and active Discord/Telegram support."}
              </p>
              <div className="stats-row">
                <div className="stat-card">
                  <strong className="mono-num">{totalOnline}</strong>
                  <span>{lang === "fa" ? "آنلاین همین لحظه" : "Online Now"}</span>
                </div>
                <div className="stat-card">
                  <strong className="mono-num">6</strong>
                  <span>{lang === "fa" ? "حالت بازی" : "Game Modes"}</span>
                </div>
                <div className="stat-card">
                  <strong className="mono-num">99.9%</strong>
                  <span>{lang === "fa" ? "آپتایم شبکه" : "Uptime"}</span>
                </div>
              </div>
            </div>

            <div className="info-box gold-border">
              <div className="gold-wordmark" style={{ fontSize: "1.4rem" }}>
                GOLDCRAFT
              </div>
              <p className="mono-ip" style={{ fontSize: "1.15rem", marginTop: "0.5rem" }}>
                {SERVER_IP}
              </p>
              <button type="button" className="btn-gold" onClick={copyIp}>
                {copied ? t.copied : t.copyIp}
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span className="gold-wordmark">GOLDCRAFT</span>
          <span>mc.goldcraft.ir • Not an official Minecraft product.</span>
        </div>
      </footer>

      <div className="hotbar-wrap" aria-label="Server Hotbar">
        <div className="hotbar">
          {MODES.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              className={`hotbar-slot ${activeHotbar === m.id ? "active" : ""}`}
              onClick={() => {
                playClick(490 + idx * 35, 0.04);
                setActiveHotbar(m.id);
                setSelectedMode(m);
              }}
              title={m.title[lang]}
            >
              <span className="hotbar-num">{idx + 1}</span>
              <ModeArt mode={m.id} />
            </button>
          ))}
        </div>
      </div>

      {selectedMode && (
        <div className="modal-backdrop" onClick={() => setSelectedMode(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{selectedMode.title[lang]}</h3>
              <button type="button" className="close-btn" onClick={() => setSelectedMode(null)} aria-label={t.close}>
                ✕
              </button>
            </div>
            <p>{selectedMode.desc[lang]}</p>
            <ul className="feature-list">
              {selectedMode.features[lang].map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="perk-note">{selectedMode.perks[lang]}</p>
            <div className="modal-foot">
              <div className="cmd-box">
                <span>{t.joinCmd}</span>
                <code>{selectedMode.command}</code>
              </div>
              <button type="button" className="btn-stone" onClick={() => setSelectedMode(null)}>
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
