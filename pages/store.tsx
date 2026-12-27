import React, { createContext, useContext } from "react";

export type PageId =
  | "home"
  | "lezzetler"
  | "cevre"
  | "kordon"
  | "kemeralti"
  | "saatKulesi"
  | "asansor"
  | "bostanli"
  | "goztepe"
  | "kahvalti"
  | "katmanlar";

export type EmblemId =
  | "kordon"
  | "kemeralti"
  | "saatKulesi"
  | "asansor"
  | "bostanli"
  | "goztepe";

export const EMBLEMS: { id: EmblemId; name: string; color: string; text: string }[] = [
  { id: "kordon", name: "Kordon", color: "#1f4fa8", text: "#ffffff" },
  { id: "kemeralti", name: "Kemeraltı", color: "#e8a33d", text: "#111111" },
  { id: "saatKulesi", name: "Saat Kulesi", color: "#1d3a6b", text: "#ffffff" },
  { id: "asansor", name: "Asansör", color: "#d7263d", text: "#ffffff" },
  { id: "bostanli", name: "Bostanlı", color: "#0f766e", text: "#ffffff" },
  { id: "goztepe", name: "Göztepe", color: "#f5c518", text: "#111111" },
];

export interface AppState {
  page: PageId;
  go: (page: PageId, anchor?: string) => void;
  collected: EmblemId[];
  collect: (id: EmblemId) => void;
  isCollected: (id: EmblemId) => boolean;
  seagulls: boolean;
  toggleSeagulls: () => void;
  openCollection: () => void;
}

export const AppContext = createContext<AppState | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppContext");
  return ctx;
}
