import React from "react";
import { useApp } from "./store";

function IzmirLezzetler() {
  const app = useApp();
  return (
    <div className="flex h-full w-full flex-col items-start gap-2 bg-[#ffffff]">
      <section className="flex w-full flex-col items-center bg-[#e8a33d]">
        <nav className="flex w-full items-center justify-between px-12 py-6 mobile:flex-wrap mobile:gap-3 mobile:px-5 mobile:py-4">
          <span className="font-['Rowdies'] text-[28px] font-[700] leading-[28px] text-[#111111] cursor-pointer" onClick={() => app.go("home")}>
            İzmir Rehberi
          </span>
          <div className="flex items-center gap-8 mobile:flex-wrap mobile:w-full mobile:gap-x-5 mobile:gap-y-3">
            <span className="font-['Rubik'] text-[16px] font-[500] leading-[24px] text-[#111111] hover:underline cursor-pointer" onClick={() => app.go("home", "semtler")}>
              Semtler
            </span>
            <span className="font-['Rubik'] text-[16px] font-[700] leading-[24px] text-[#111111] underline">
              Lezzetler
            </span>
            <span className="font-['Rubik'] text-[16px] font-[500] leading-[24px] text-[#111111] hover:underline cursor-pointer" onClick={() => app.go("cevre")}>
              Çevre
            </span>
            <div className={`flex items-center gap-2 rounded-[9999px] border-2 border-solid border-[#111111] px-3 py-1 hover:bg-[#1111111a] cursor-pointer ${app.seagulls ? "bg-[#ffffff33]" : ""}`} onClick={app.toggleSeagulls}>
              <svg
                className="font-['Inter'] text-[18px] font-[400] leading-[27px] text-[#111111]"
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
              <span className="font-['Rubik'] text-[15px] font-[500] leading-[22.5px] text-[#111111]">
                {app.seagulls ? "Martılar açık" : "Martı sesleri"}
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-[6px] bg-[#ffffff] px-3 py-1.5 cursor-pointer" onClick={app.openCollection}>
              <span className="font-['Rubik'] text-[15px] font-[500] leading-[22.5px] text-[#d7263d]">
                Koleksiyonum
              </span>
              <span className="font-['Rubik'] text-[15px] font-[700] leading-[22.5px] text-[#111111]">
                {app.collected.length}/6
              </span>
            </div>
          </div>
        </nav>
        <div className="flex w-full max-w-[1200px] items-center gap-[55px] px-12 pt-[34px] pb-[89px] mobile:flex-col mobile:items-start mobile:gap-[34px] mobile:px-5 mobile:pb-[55px]">
          <div className="flex flex-col items-start gap-[21px] grow basis-0 mobile:w-full mobile:flex-none">
            <span className="font-['Rubik'] text-[18px] font-[500] leading-[29px] text-[#111111]">
              Sabahtan gece yarısına İzmir sofrası
            </span>
            <h1 className="font-['Rowdies'] text-[120px] font-[700] leading-[120px] text-[#111111] mobile:text-[64px] mobile:leading-[64px] mobile:tracking-normal">
              Lezzetler
            </h1>
            <p className="max-w-[560px] font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
              Boyozla başlayan gün, kumruyla devam eder, midye dolmayla biter.
              Ne yenir, nerede yenir, hepsi burada.
            </p>
          </div>
          <img
            className="w-[440px] flex-none mobile:w-full"
            src="https://res.cloudinary.com/subframe/image/upload/v1798361780/uploads/63838/hcztgwivd8kthe6sxppl.png"
          />
        </div>
      </section>
      <section className="flex w-full flex-col items-center bg-[#ffffff] px-12 py-[89px] mobile:px-5 mobile:py-[55px]">
        <div className="flex w-full max-w-[1200px] flex-col items-start">
          <div className="flex w-full items-start gap-[34px] border-t-2 border-solid border-[#111111] py-[21px] mobile:flex-col mobile:gap-2">
            <span className="w-[440px] flex-none font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111] mobile:w-full mobile:flex-none">
              Boyoz
            </span>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Sefarad mutfağından gelen katmerli ince hamur. Haşlanmış yumurta
                ve çayla, sabah yenir.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Nerede: Alsancak, Kemeraltı · Sabah
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-[34px] border-t-2 border-solid border-[#111111] py-[21px] mobile:flex-col mobile:gap-2">
            <span className="w-[440px] flex-none font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111] mobile:w-full mobile:flex-none">
              Gevrek
            </span>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                İzmir&#39;de simidin adı. Sade, tahinli ya da peynirli; çayın en
                iyi arkadaşı.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Nerede: Kordon, Saat Kulesi · Her saat
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-[34px] border-t-2 border-solid border-[#111111] py-[21px] mobile:flex-col mobile:gap-2">
            <span className="w-[440px] flex-none font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111] mobile:w-full mobile:flex-none">
              Kumru
            </span>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Susamlı ekmeğe sucuk, kaşar ve domates. Ayranla birlikte tam bir
                öğün.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Nerede: Göztepe, Çeşme yolu · Öğle
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-[34px] border-t-2 border-solid border-[#111111] py-[21px] mobile:flex-col mobile:gap-2">
            <span className="w-[440px] flex-none font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111] mobile:w-full mobile:flex-none">
              Şambali ve lokma
            </span>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Şerbetli irmik tatlısı ve sıcak lokma. Çarşı gezisinin tatlı
                molası.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Nerede: Kemeraltı · Öğleden sonra
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-[34px] border-y-2 border-solid border-[#111111] py-[21px] mobile:flex-col mobile:gap-2">
            <span className="w-[440px] flex-none font-['Rowdies'] text-[29px] font-[700] leading-[38px] text-[#111111] mobile:w-full mobile:flex-none">
              Midye dolma
            </span>
            <div className="flex flex-col items-start gap-2 grow">
              <p className="font-['Rubik'] text-[18px] font-[400] leading-[29px] text-[#111111]">
                Baharatlı pilavla doldurulmuş midye, üstüne limon. Tanesiyle
                sayılır, hiç bitmez.
              </p>
              <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                Nerede: Bostanlı, Kordon · Akşam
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
        <div className="flex items-center gap-5 rounded-[6px] bg-[#ffffff] pl-6 pr-3 py-3 hover:bg-[#FFE9D6] mobile:justify-between mobile:w-full cursor-pointer" onClick={() => app.go("cevre")}>
          <div className="flex flex-col items-start">
            <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              Sırada
            </span>
            <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
              Çevre
            </span>
          </div>
          <div className="flex h-14 w-14 flex-none items-center justify-center rounded-[9999px] bg-[#1f4fa8]">
            <span className="font-['Rowdies'] text-[22px] font-[700] leading-[28px] text-[#ffffff]">
              Ç
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IzmirLezzetler;
