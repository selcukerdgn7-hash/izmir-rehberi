import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Toaster, toast } from "sonner";
import { AppContext, AppState, EMBLEMS, EmblemId, PageId } from "./pages/store";
import IzmirSerigrafiRehber from "./pages/IzmirSerigrafiRehber";
import IzmirLezzetler from "./pages/IzmirLezzetler";
import IzmirCevre from "./pages/IzmirCevre";
import IzmirSemtKordon from "./pages/IzmirSemtKordon";
import IzmirSemtKemeralti from "./pages/IzmirSemtKemeralti";
import IzmirSemtSaatKulesi from "./pages/IzmirSemtSaatKulesi";
import IzmirSemtAsansor from "./pages/IzmirSemtAsansor";
import IzmirSemtBostanli from "./pages/IzmirSemtBostanli";
import IzmirSemtGoztepe from "./pages/IzmirSemtGoztepe";
import IzmirKahvaltidanGunBatimina from "./pages/IzmirKahvaltidanGunBatimina";
import IzmirKatmanlar from "./pages/IzmirKatmanlar";

const PAGES: Record<PageId, React.ComponentType> = {
  home: IzmirSerigrafiRehber,
  lezzetler: IzmirLezzetler,
  cevre: IzmirCevre,
  kordon: IzmirSemtKordon,
  kemeralti: IzmirSemtKemeralti,
  saatKulesi: IzmirSemtSaatKulesi,
  asansor: IzmirSemtAsansor,
  bostanli: IzmirSemtBostanli,
  goztepe: IzmirSemtGoztepe,
  kahvalti: IzmirKahvaltidanGunBatimina,
  katmanlar: IzmirKatmanlar,
};

const CONCEPTS: { page: PageId; label: string }[] = [
  { page: "home", label: "Serigrafi" },
  { page: "kahvalti", label: "Kahvaltıdan gün batımına" },
  { page: "katmanlar", label: "Katmanlar" },
];

// Replace with a hosted MP3 (e.g. uploaded to Subframe) for guaranteed playback.
const SEAGULL_SOUND_URL =
  "https://upload.wikimedia.org/wikipedia/commons/transcoded/3/38/Larus_argentatus_-_Herring_Gull_XC147436.ogg/Larus_argentatus_-_Herring_Gull_XC147436.ogg.mp3";

function useSeagulls(enabled: boolean) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!enabled || failed) return;
    if (!audioRef.current) {
      const audio = new Audio(SEAGULL_SOUND_URL);
      audio.loop = true;
      audio.volume = 0.6;
      audio.addEventListener("error", () => setFailed(true));
      audioRef.current = audio;
    }
    const audio = audioRef.current;
    audio.play().catch((err) => {
      if (err?.name !== "AbortError") setFailed(true);
    });
    return () => audio.pause();
  }, [enabled, failed]);

  useSynthSeagulls(enabled && failed);
}

function useSynthSeagulls(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const ctx = ctxRef.current ?? new AudioContext();
    ctxRef.current = ctx;
    const cry = () => {
      const now = ctx.currentTime;
      for (let i = 0; i < 3; i++) {
        const start = now + i * 0.28 + Math.random() * 0.05;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(1700, start);
        osc.frequency.exponentialRampToValueAtTime(900, start + 0.22);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.05, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
        osc.connect(gain).connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.25);
      }
    };
    cry();
    const t = setInterval(cry, 4000 + Math.random() * 2000);
    return () => clearInterval(t);
  }, [enabled]);
}

function App() {
  const [page, setPage] = useState<PageId>("home");
  const [nav, setNav] = useState<{ anchor?: string; n: number }>({ n: 0 });
  const [collected, setCollected] = useState<EmblemId[]>([]);
  const [seagulls, setSeagulls] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);

  useSeagulls(seagulls);

  useEffect(() => {
    if (nav.anchor) {
      document.getElementById(nav.anchor)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [page, nav]);

  const go = useCallback((next: PageId, nextAnchor?: string) => {
    setPage(next);
    setNav((prev) => ({ anchor: nextAnchor, n: prev.n + 1 }));
    setCollectionOpen(false);
  }, []);

  const collect = useCallback((id: EmblemId) => {
    setCollected((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      const name = EMBLEMS.find((e) => e.id === id)?.name;
      if (next.length === EMBLEMS.length) {
        toast.success("Koleksiyon tamam! Akşamı Kordon'da bitirin.");
      } else {
        toast.success(`${name} amblemi eklendi (${next.length}/${EMBLEMS.length})`);
      }
      return next;
    });
  }, []);

  const value = useMemo<AppState>(
    () => ({
      page,
      go,
      collected,
      collect,
      isCollected: (id) => collected.includes(id),
      seagulls,
      toggleSeagulls: () => setSeagulls((s) => !s),
      openCollection: () => setCollectionOpen(true),
    }),
    [page, go, collected, collect, seagulls]
  );

  const Page = PAGES[page];
  const isComplete = collected.length === EMBLEMS.length;

  return (
    <AppContext.Provider value={value}>
      <div className="min-h-screen w-full">
        <Page />
      </div>

      <div className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-[9999px] bg-[#111111e6] p-1 shadow-lg">
        {CONCEPTS.map((c) => {
          const active =
            c.page === "home" ? !["kahvalti", "katmanlar"].includes(page) : page === c.page;
          return (
            <button
              key={c.page}
              onClick={() => go(c.page)}
              className={`whitespace-nowrap rounded-[9999px] px-3 py-1.5 font-['Rubik'] text-[13px] font-[500] ${
                active ? "bg-[#ffffff] text-[#111111]" : "text-[#ffffff] hover:bg-[#ffffff26]"
              }`}
            >
              {c.label}
            </button>
          );
        })}
      </div>

      <Dialog.Root open={collectionOpen} onOpenChange={setCollectionOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-[#11111199]" />
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 flex w-[560px] max-w-[calc(100vw-32px)] -translate-x-1/2 -translate-y-1/2 flex-col gap-6 rounded-[6px] bg-[#ffffff] p-8 mobile:p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <Dialog.Title className="font-['Rowdies'] text-[32px] font-[700] leading-[36px] text-[#111111]">
                  Koleksiyonum
                </Dialog.Title>
                <Dialog.Description className="font-['Rubik'] text-[16px] leading-[24px] text-[#3a3a3a]">
                  {isComplete
                    ? "Tüm amblemler toplandı. Son amblem güneşin kendisi."
                    : `${collected.length}/${EMBLEMS.length} amblem toplandı. Eksikleri tamamlamak için birine tıklayın.`}
                </Dialog.Description>
              </div>
              <Dialog.Close className="font-['Rubik'] text-[24px] leading-[24px] text-[#111111]">
                ×
              </Dialog.Close>
            </div>
            <div className="grid grid-cols-3 gap-5 mobile:grid-cols-2">
              {EMBLEMS.map((e) => {
                const has = collected.includes(e.id);
                return (
                  <button
                    key={e.id}
                    onClick={() => go(e.id)}
                    className="flex flex-col items-center gap-2"
                  >
                    <div
                      className="flex h-28 w-28 items-center justify-center rounded-[9999px] transition-transform hover:rotate-12"
                      style={
                        has
                          ? { backgroundColor: e.color }
                          : { border: "3px dashed #d9d9d9" }
                      }
                    >
                      <span
                        className="px-2 text-center font-['Rowdies'] text-[18px] font-[700] leading-[20px]"
                        style={{ color: has ? e.text : "#b0b0b0" }}
                      >
                        {e.name}
                      </span>
                    </div>
                    <span className="font-['Rubik'] text-[13px] font-[500] text-[#3a3a3a]">
                      {has ? "Toplandı" : "Henüz değil"}
                    </span>
                  </button>
                );
              })}
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Toaster position="top-center" />
    </AppContext.Provider>
  );
}

export default App;
