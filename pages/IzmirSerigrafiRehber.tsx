import React from "react";
import { useApp } from "./store";

function IzmirSerigrafiRehber() {
  const app = useApp();
  return (
    <div className="flex h-full w-full flex-col items-start bg-[#ffffff]">
      <section className="flex w-full flex-col items-center overflow-hidden bg-[#d7263d]">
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
            <span className="font-['Rubik'] text-[16px] font-[500] leading-[24px] text-[#ffffff] hover:underline cursor-pointer" onClick={() => app.go("cevre")}>
              Çevre
            </span>
            <div className={`flex items-center gap-2 rounded-[9999px] border-2 border-solid border-[#ffffff] px-3 py-1 hover:bg-[#b81f33] cursor-pointer ${app.seagulls ? "bg-[#ffffff33]" : ""}`} onClick={app.toggleSeagulls}>
              <svg
                className="font-['Inter'] text-[18px] font-[400] leading-[27px] text-[#ffffff]"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <path
                  d="M3 9 L7 9 L12 5 L12 19 L7 15 L3 15 Z"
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
              <span className="font-['Rubik'] text-[15px] font-[500] leading-[22.5px] text-[#d7263d]">
                Koleksiyonum
              </span>
              <span className="font-['Rubik'] text-[15px] font-[700] leading-[22.5px] text-[#111111]">
                {app.collected.length}/6
              </span>
            </div>
          </div>
        </nav>
        <span className="font-['Rowdies'] text-[300px] font-[700] leading-[290px] text-[#ffffff] mobile:text-[68px] mobile:leading-[64px] mobile:tracking-normal">
          BEN
        </span>
        <div className="flex w-full items-end justify-center px-6 pt-6">
          <span className="font-['Rowdies'] text-[300px] font-[700] leading-[290px] text-[#ffffff] mobile:text-[68px] mobile:leading-[64px] mobile:tracking-normal">
            İzmir
          </span>
        </div>
        <div className="flex w-full flex-col items-center gap-6 px-6 pt-8 mobile:gap-4 mobile:pt-6">
          <p className="max-w-[640px] font-['Rubik'] text-[24px] font-[400] leading-[32.4px] text-[#ffffff] text-center mobile:text-[18px] mobile:leading-[24.3px] mobile:tracking-normal">
            Kordon&#39;dan Kemeraltı&#39;na, boyozdan gün batımına İzmir
            rehberi.
          </p>
          <div className="flex items-center rounded-[6px] bg-[#d7263d] px-7 py-4">
            <img
              className="h-32 w-32 flex-none object-contain mb-[-36px] relative z-10 hover:rotate-12 mobile:h-9 mobile:w-9 mobile:mb-[-10px]"
              src="https://res.cloudinary.com/subframe/image/upload/v1798361770/uploads/63838/bvffzsrbbae0qzsajfxk.png"
            />
          </div>
        </div>
        <img
          className="h-32 w-32 flex-none object-contain mb-[-36px] relative z-10 hover:rotate-12 mobile:h-9 mobile:w-9 mobile:mb-[-10px]"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361772/uploads/63838/k4ezziy3j6yx5ckdetx2.png"
        />
        <img
          className="w-full max-w-[1280px] flex-none rounded-[4px] border border-solid border-[#e5e5e5] shadow-[0px_4px_4px_0px_#00000033] mt-6 mb-[-40px] mobile:mb-[-12px]"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361772/uploads/63838/eyfwcfdzre4tzsxcujr5.png"
        />
      </section>
      <section id="semtler" className="flex w-full flex-col items-center gap-14 bg-[#ffffff] px-12 py-28 mobile:gap-10 mobile:px-5 mobile:py-16">
        <div className="flex w-full max-w-[1200px] flex-col items-start gap-3">
          <h2 className="font-['Rubik'] text-[56px] font-[700] leading-[58.8px] text-[#111111] mobile:text-[36px] mobile:leading-[37.8px] mobile:tracking-normal">
            Semtler
          </h2>
          <p className="max-w-[560px] font-['Rubik'] text-[19px] font-[400] leading-[28.5px] text-[#3a3a3a] mobile:text-[17px] mobile:leading-[25.5px] mobile:tracking-normal">
            Bir amblem seçin, o semtin kısa rehberi açılsın. Gezdiğiniz her yer
            koleksiyonunuza eklenir.
          </p>
        </div>
        <div className="flex w-full max-w-[1200px] flex-wrap items-start justify-between gap-y-10 mobile:justify-center mobile:gap-8">
          <div className="flex flex-col items-center gap-4">
            <div className="flex h-72 w-72 flex-none items-center justify-center rounded-[9999px] bg-[#1f4fa8] hover:rotate-12 shrink mobile:h-56 mobile:w-56 mobile:shrink cursor-pointer transition-transform" onClick={() => app.go("kordon")}>
              <span className="font-['Rowdies'] text-[44px] font-[700] leading-[66px] text-[#ffffff]">
                Kordon
              </span>
            </div>
            <span className="font-['Rubik'] text-[16px] font-[400] leading-[24px] text-[#3a3a3a]">
              Deniz kenarı, Alsancak, 1880&#39;ler
            </span>
          </div>
          <div className="flex flex-col items-center gap-4 pt-24 mobile:px-0 mobile:py-0">
            <div className="flex h-60 w-60 flex-none items-center justify-center rounded-[9999px] bg-[#e8a33d] hover:rotate-12 shrink mobile:h-56 mobile:w-56 mobile:shrink cursor-pointer transition-transform" onClick={() => app.go("kemeralti")}>
              <span className="font-['Rowdies'] text-[38px] font-[700] leading-[57px] text-[#111111]">
                Kemeraltı
              </span>
            </div>
            <span className="font-['Rubik'] text-[16px] font-[400] leading-[24px] text-[#3a3a3a]">
              Çarşı, Konak, 17. yüzyıl
            </span>
          </div>
          <div className="flex flex-col items-center gap-4 pt-6 mobile:px-0 mobile:py-0">
            <img
              className="h-64 w-64 flex-none object-contain hover:rotate-12 mobile:h-56 mobile:w-56 cursor-pointer transition-transform"
              onClick={() => app.go("saatKulesi")}
              src="https://res.cloudinary.com/subframe/image/upload/v1798361780/uploads/63838/qrmhkhsj2ivgoju2qz28.png"
            />
            <span className="font-['Rubik'] text-[16px] font-[400] leading-[24px] text-[#3a3a3a]">
              Saat Kulesi, Konak, 1901
            </span>
          </div>
          <div className="flex flex-col items-center gap-4 pt-32 mobile:px-0 mobile:py-0">
            <div className="flex h-52 w-52 flex-none items-center justify-center rounded-[9999px] bg-[#d7263d] hover:rotate-12 shrink mobile:h-56 mobile:w-56 mobile:shrink cursor-pointer transition-transform" onClick={() => app.go("asansor")}>
              <span className="font-['Rowdies'] text-[36px] font-[700] leading-[54px] text-[#ffffff]">
                Asansör
              </span>
            </div>
            <span className="font-['Rubik'] text-[16px] font-[400] leading-[24px] text-[#3a3a3a]">
              Karataş, 1907
            </span>
          </div>
          <div className="flex flex-col items-center gap-4 pt-10 ml-[200px] mobile:px-0 mobile:py-0 mobile:ml-0">
            <div className="flex w-64 items-center justify-center rounded-[9999px] bg-[#0f766e] h-64 flex-none hover:rotate-12 shrink mobile:w-56 mobile:flex-none mobile:shrink mobile:h-56 cursor-pointer transition-transform" onClick={() => app.go("bostanli")}>
              <span className="font-['Rowdies'] text-[40px] font-[700] leading-[60px] text-[#ffffff]">
                Bostanlı
              </span>
            </div>
            <span className="font-['Rubik'] text-[16px] font-[400] leading-[24px] text-[#3a3a3a]">
              Sahil, Karşıyaka, gün batımı
            </span>
          </div>
          <div className="flex flex-col items-center gap-4 mr-[200px] mobile:mr-0">
            <div className="flex w-60 items-center justify-center rounded-[9999px] border-[10px] border-solid border-[#d7263d] bg-[#f5c518] h-60 flex-none hover:rotate-12 shrink mobile:w-56 mobile:flex-none mobile:shrink mobile:h-56 cursor-pointer transition-transform" onClick={() => app.go("goztepe")}>
              <span className="font-['Rowdies'] text-[38px] font-[700] leading-[57px] text-[#111111]">
                Göztepe
              </span>
            </div>
            <span className="font-['Rubik'] text-[16px] font-[400] leading-[24px] text-[#3a3a3a]">
              Sahil, Konak, sarı-kırmızı
            </span>
          </div>
        </div>
      </section>
      <section className="flex w-full items-center justify-center bg-[#e8a33d] px-12 pb-20 mt-24 mobile:px-5 mobile:pb-14 mobile:mt-16">
        <div className="flex items-start gap-16 w-full max-w-[1200px] mobile:flex-col mobile:gap-6">
          <img
            className="w-[560px] flex-none mt-[-110px] mobile:w-full mobile:mt-[-60px]"
            src="https://res.cloudinary.com/subframe/image/upload/v1798361780/uploads/63838/hcztgwivd8kthe6sxppl.png"
          />
          <div className="flex flex-col items-start gap-8 pt-16 grow mobile:gap-6 mobile:px-0 mobile:py-0">
            <h2 className="font-['Rubik'] text-[56px] font-[700] leading-[58.8px] text-[#111111] mobile:text-[36px] mobile:leading-[37.8px] mobile:tracking-normal cursor-pointer hover:underline" onClick={() => app.go("lezzetler")}>
              Lezzetler
            </h2>
            <div className="flex w-full flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-4">
              <span className="font-['Rubik'] text-[24px] font-[700] leading-[36px] text-[#111111]">
                Boyoz
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Sefarad mutfağından gelen, katmerli ince hamur. Sabah, haşlanmış
                yumurta ve çayla yenir.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-4">
              <span className="font-['Rubik'] text-[24px] font-[700] leading-[36px] text-[#111111]">
                Kumru
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Susamlı, nohut mayalı ekmeğe sucuk, kaşar ve domates. Çeşme
                yolunun simgesi.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-2 border-y-2 border-solid border-[#111111] py-4">
              <span className="font-['Rubik'] text-[24px] font-[700] leading-[36px] text-[#111111]">
                Gevrek
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                İzmir&#39;de simidin adı. Tahinli, peynirli ya da sade,
                Kordon&#39;da çayın yanında.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-center gap-10 bg-[#ffffff] px-12 py-28 mobile:gap-6 mobile:px-5 mobile:py-16">
        <div className="flex w-full max-w-[1200px] flex-col items-start gap-3">
          <h2 className="font-['Rubik'] text-[56px] font-[700] leading-[58.8px] text-[#111111] mobile:text-[36px] mobile:leading-[37.8px] mobile:tracking-normal cursor-pointer hover:underline" onClick={() => app.go("cevre")}>
            Çevre
          </h2>
          <p className="font-['Rubik'] text-[19px] font-[400] leading-[28.5px] text-[#3a3a3a] mobile:text-[17px] mobile:leading-[25.5px] mobile:tracking-normal">
            Şehirden bir günlük kaçamaklar.
          </p>
        </div>
        <div className="flex w-full max-w-[1200px] flex-col items-start">
          <div className="flex w-full items-center gap-6 border-b-2 border-solid border-[#111111] pb-3 mobile:hidden">
            <span className="w-16 flex-none font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              {" "}
            </span>
            <span className="w-48 flex-none font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              Yer
            </span>
            <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a] grow">
              Ne görülür
            </span>
            <span className="w-80 flex-none font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              Nasıl gidilir
            </span>
          </div>
          <div className="flex w-full items-start gap-6 border-b border-solid border-[#d9d9d9] py-6 mobile:flex-col mobile:gap-2">
            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-[9999px] bg-[#e8a33d] mx-2 mobile:mx-0">
              <span className="font-['Rowdies'] text-[18px] font-[700] leading-[27px] text-[#111111]">
                E
              </span>
            </div>
            <span className="w-48 flex-none font-['Rubik'] text-[26px] font-[700] leading-[39px] text-[#111111]">
              Efes
            </span>
            <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111] grow">
              Celsus Kütüphanesi, Büyük Tiyatro, Yamaç Evler ve Meryem Ana Evi.
            </p>
            <p className="w-80 flex-none font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111] mobile:w-full mobile:flex-none">
              İZBAN ile Selçuk, oradan minibüs. Yaklaşık 1 saat 15 dakika.
            </p>
          </div>
          <div className="flex w-full items-start gap-6 border-b border-solid border-[#d9d9d9] py-6 mobile:flex-col mobile:gap-2">
            <div className="flex h-12 w-12 flex-none items-center justify-center rounded-[9999px] bg-[#1f4fa8] mx-2 mobile:mx-0">
              <span className="font-['Rowdies'] text-[18px] font-[700] leading-[27px] text-[#ffffff]">
                A
              </span>
            </div>
            <span className="w-48 flex-none font-['Rubik'] text-[26px] font-[700] leading-[39px] text-[#111111]">
              Alaçatı
            </span>
            <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111] grow">
              Taş evler, yel değirmenleri, rüzgâr sörfü ve akşam çarşısı.
            </p>
            <p className="w-80 flex-none font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111] mobile:w-full mobile:flex-none">
              Üçkuyular&#39;dan Çeşme otobüsü. Yaklaşık 1 saat.
            </p>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-center">
        <img
          className="h-[560px] w-full flex-none object-cover mobile:h-[300px]"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361779/uploads/63838/ddnj9zigpecxujlwtgmc.jpg"
        />
        <div className="flex w-full items-center justify-between bg-[#d7263d] px-12 py-10 gap-6 mobile:flex-col mobile:items-start mobile:px-5 mobile:py-8">
          <div className="flex flex-col items-start gap-1">
            <h2 className="font-['Rowdies'] text-[40px] font-[700] leading-[44px] text-[#ffffff] mobile:text-[30px] mobile:leading-[33px] mobile:tracking-normal">
              Kordon&#39;da gün batımı
            </h2>
            <p className="font-['Rubik'] text-[18px] font-[400] leading-[27px] text-[#ffffff]">
              Son amblem güneşin kendisi. Akşamı Kordon&#39;da bitirin.
            </p>
          </div>
          <div className="flex items-center rounded-[6px] bg-[#ffffff] px-7 py-4 hover:bg-[#FFE9D6] mobile:justify-center mobile:w-full cursor-pointer" onClick={app.openCollection}>
            <span className="font-['Rubik'] text-[18px] font-[700] leading-[27px] text-[#d7263d]">
              Koleksiyonu tamamla
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IzmirSerigrafiRehber;
