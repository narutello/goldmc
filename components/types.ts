export type Lang = "fa" | "en";

export type ModeId =
  | "survival"
  | "skyblock"
  | "oneblock"
  | "creative"
  | "cakewars"
  | "anarchy";

export type ItemId =
  | "gold_ingot"
  | "gold_block"
  | "diamond"
  | "emerald"
  | "obsidian"
  | "oak_planks"
  | "stick"
  | "iron_ingot"
  | "cake"
  | "ender_pearl"
  | "grass_block"
  | "redstone"
  | "gold_sword"
  | "gold_pickaxe"
  | "ender_chest"
  | "beacon";

export interface ModeData {
  id: ModeId;
  command: string;
  basePlayers: number;
  version: string;
  accent: string;
  title: Record<Lang, string>;
  tag: Record<Lang, string>;
  desc: Record<Lang, string>;
  features: Record<Lang, string[]>;
  perks: Record<Lang, string>;
}

export interface Recipe {
  id: string;
  output: ItemId;
  count: number;
  label: Record<Lang, string>;
  hint: Record<Lang, string>;
  pattern: (ItemId | null)[];
}
