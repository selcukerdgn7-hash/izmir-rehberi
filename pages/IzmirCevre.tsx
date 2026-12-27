import React from "react";
import { useApp } from "./store";

function IzmirCevre() {
  const app = useApp();
  return (
    <div className="flex h-full w-full flex-col items-start gap-2 bg-[#ffffff]">
      <section className="flex w-full flex-col items-center bg-[#1f4fa8]">
        <nav className="flex w-full items-center justify-between px-12 py-6 mobile:flex-wrap mobile:gap-3 mobile:px-5 mobile:py-4">
          <span className="font-['Rowdies'] text-[28px] font-[700] leading-[28px] text-[#ffffff] cursor-pointer" onClick={() => app.go("home")}>
            İzmir Rehberi
          </span>
          <div className="flex items-center gap-8 mobile:flex-wrap mobile:w-full mobile:gap-x-5 mobile:gap-y-3">
            <span className="font-['Rubik'] text-[16px] font-[500] leading-[24px] text-[#ffffff] hover:underline cursor-pointer" onClick={() => app.go("home", "semtler")}>
              Semtler
            </span>
            <span className="font-['Rubik'] text-[16px] font-[500] leading-[24px] text-[#ffffff] hover:underline cursor-pointer" onClick={() => app.go("lezzetler")}>
              Lezzetler
            </span>
            <span className="font-['Rubik'] text-[16px] font-[700] leading-[24px] text-[#ffffff] underline">
              Çevre
            </span>
            <div className={`flex items-center gap-2 rounded-[9999px] border-2 border-solid border-[#ffffff] px-3 py-1 hover:bg-[#ffffff26] cursor-pointer ${app.seagulls ? "bg-[#ffffff33]" : ""}`} onClick={app.toggleSeagulls}>
              <svg
                className="font-['Inter'] text-[18px] font-[400] leading-[27px] text-[#ffffff]"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <path
                  d="M3 9h4l5-4v14l-5-4H3Z"
                  fill="currentColor"
                  fillOpacity="1"
                />
                <path
                  d="M15.5 8.5c2 2 2 5 0 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="miter"
                  strokeOpacity="1"
                />
                <path
                  d="M18 6c3.5 3.5 3.5 8.5 0 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="miter"
                  strokeOpacity="1"
                />
              </svg>
              <span className="font-['Rubik'] text-[15px] font-[500] leading-[22.5px] text-[#ffffff]">
                {app.seagulls ? "Martılar açık" : "Martı sesleri"}
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-[6px] bg-[#ffffff] px-3 py-1.5 cursor-pointer" onClick={app.openCollection}>
              <span className="font-['Rubik'] text-[15px] font-[500] leading-[22.5px] text-[#1f4fa8]">
                Koleksiyonum
              </span>
              <span className="font-['Rubik'] text-[15px] font-[700] leading-[22.5px] text-[#111111]">
                {app.collected.length}/6
              </span>
            </div>
          </div>
        </nav>
        <div className="flex w-full max-w-[1200px] items-end gap-[55px] px-12 pt-[34px] pb-[89px] mobile:flex-col mobile:items-start mobile:gap-[34px] mobile:px-5 mobile:pb-[55px]">
          <div className="flex flex-col items-start gap-[21px] grow basis-0 mobile:w-full mobile:flex-none">
            <span className="font-['Rubik'] text-[18px] font-[500] leading-[29px] text-[#ffffff]">
              Şehirden bir günlük kaçamaklar
            </span>
            <h1 className="font-['Rowdies'] text-[120px] font-[700] leading-[120px] text-[#ffffff] mobile:text-[64px] mobile:leading-[64px] mobile:tracking-normal">
              Çevre
            </h1>
          </div>
          <p className="w-[440px] flex-none font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#ffffff] mobile:w-full mobile:flex-none">
            Antik kentler, taş köyler ve rüzgârlı koylar. Hepsine İzmir&#39;den
            sabah çıkıp akşam dönebilirsiniz.
          </p>
        </div>
      </section>
      <section className="flex w-full flex-col items-center bg-[#ffffff] px-12 py-[89px] mobile:px-5 mobile:py-[55px]">
        <div className="flex w-full max-w-[1200px] flex-col items-start">
          <div className="flex w-full items-center gap-[34px] border-b-2 border-solid border-[#111111] pb-[13px] mobile:hidden">
            <span className="w-[440px] flex-none font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              Yer
            </span>
            <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a] grow">
              Ne görülür · Nasıl gidilir
            </span>
          </div>
          <div className="flex w-full items-start gap-[34px] border-b border-solid border-[#d9d9d9] py-[21px] mobile:flex-col mobile:gap-2">
            <div className="flex w-[440px] flex-none items-center gap-[21px] mobile:w-full mobile:flex-none">
              <div className="flex h-[55px] w-[55px] flex-none items-center justify-center rounded-[9999px] bg-[#e8a33d]">
                <span className="font-['Rowdies'] text-[21px] font-[700] leading-[29px] text-[#111111]">
                  E
                </span>
              </div>
              <span className="font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111]">
                Efes
              </span>
            </div>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Celsus Kütüphanesi, Büyük Tiyatro, Yamaç Evler ve Meryem Ana
                Evi.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                İZBAN ile Selçuk, oradan minibüs · Yaklaşık 1 saat 15 dakika
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-[34px] border-b border-solid border-[#d9d9d9] py-[21px] mobile:flex-col mobile:gap-2">
            <div className="flex w-[440px] flex-none items-center gap-[21px] mobile:w-full mobile:flex-none">
              <div className="flex h-[55px] w-[55px] flex-none items-center justify-center rounded-[9999px] bg-[#0f766e]">
                <span className="font-['Rowdies'] text-[21px] font-[700] leading-[29px] text-[#ffffff]">
                  Ş
                </span>
              </div>
              <span className="font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111]">
                Şirince
              </span>
            </div>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Zeytinlikler arasında taş evler, meyve şarapları ve köy
                kahvaltısı.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Selçuk&#39;tan minibüsle 15 dakika · Efes&#39;le aynı gün
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-[34px] border-b border-solid border-[#d9d9d9] py-[21px] mobile:flex-col mobile:gap-2">
            <div className="flex w-[440px] flex-none items-center gap-[21px] mobile:w-full mobile:flex-none">
              <div className="flex h-[55px] w-[55px] flex-none items-center justify-center rounded-[9999px] bg-[#1f4fa8]">
                <span className="font-['Rowdies'] text-[21px] font-[700] leading-[29px] text-[#ffffff]">
                  A
                </span>
              </div>
              <span className="font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111]">
                Alaçatı
              </span>
            </div>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Taş evler, yel değirmenleri, rüzgâr sörfü ve akşam çarşısı.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Üçkuyular&#39;dan Çeşme otobüsü · Yaklaşık 1 saat
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-[34px] border-b border-solid border-[#d9d9d9] py-[21px] mobile:flex-col mobile:gap-2">
            <div className="flex w-[440px] flex-none items-center gap-[21px] mobile:w-full mobile:flex-none">
              <div className="flex h-[55px] w-[55px] flex-none items-center justify-center rounded-[9999px] bg-[#d7263d]">
                <span className="font-['Rowdies'] text-[21px] font-[700] leading-[29px] text-[#ffffff]">
                  U
                </span>
              </div>
              <span className="font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111]">
                Urla
              </span>
            </div>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Bağ yolu, eski çarşı, sanat sokağı ve iskelede balık.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Üçkuyular&#39;dan otobüs · Yaklaşık 45 dakika
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-[34px] border-b border-solid border-[#d9d9d9] py-[21px] mobile:flex-col mobile:gap-2">
            <div className="flex w-[440px] flex-none items-center gap-[21px] mobile:w-full mobile:flex-none">
              <div className="flex h-[55px] w-[55px] flex-none items-center justify-center rounded-[9999px] bg-[#f5c518]">
                <span className="font-['Rowdies'] text-[21px] font-[700] leading-[29px] text-[#111111]">
                  F
                </span>
              </div>
              <span className="font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111]">
                Foça
              </span>
            </div>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Rum evleri, Siren Kayalıkları, tekne turu ve sakin koylar.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Karşıyaka&#39;dan otobüs · Yaklaşık 1 saat 15 dakika
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-[34px] border-b border-solid border-[#d9d9d9] py-[21px] mobile:flex-col mobile:gap-2">
            <div className="flex w-[440px] flex-none items-center gap-[21px] mobile:w-full mobile:flex-none">
              <div className="flex h-[55px] w-[55px] flex-none items-center justify-center rounded-[9999px] bg-[#1d3a6b]">
                <span className="font-['Rowdies'] text-[21px] font-[700] leading-[29px] text-[#ffffff]">
                  B
                </span>
              </div>
              <span className="font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111]">
                Bergama
              </span>
            </div>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Akropol&#39;ün dik tiyatrosu, Asklepion ve Kızıl Avlu.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Otogardan otobüs · Yaklaşık 1 saat 45 dakika
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full items-center justify-between bg-[#d7263d] px-12 py-10 gap-6 mobile:flex-col mobile:items-start mobile:px-5 mobile:py-8">
        <div className="flex items-center rounded-[6px] border-2 border-solid border-[#ffffff] px-6 py-3 hover:bg-[#b81f33] cursor-pointer" onClick={() => app.go("home")}>
          <span className="font-['Rubik'] text-[17px] font-[700] leading-[25.5px] text-[#ffffff]">
            Ana sayfaya dön
          </span>
        </div>
        <div className="flex items-center gap-5 rounded-[6px] bg-[#ffffff] pl-6 pr-3 py-3 hover:bg-[#FFE9D6] mobile:justify-between mobile:w-full cursor-pointer" onClick={() => app.go("lezzetler")}>
          <div className="flex flex-col items-start">
            <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              Sırada
            </span>
            <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
              Lezzetler
            </span>
          </div>
          <div className="flex h-14 w-14 flex-none items-center justify-center rounded-[9999px] bg-[#e8a33d]">
            <span className="font-['Rowdies'] text-[22px] font-[700] leading-[28px] text-[#111111]">
              L
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IzmirCevre;
