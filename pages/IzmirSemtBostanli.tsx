import React from "react";
import { useApp } from "./store";

function IzmirSemtBostanli() {
  const app = useApp();
  return (
    <div className="flex h-full w-full flex-col items-start gap-2 bg-[#ffffff]">
      <section className="flex w-full flex-col items-center bg-[#0f766e]">
        <nav className="flex w-full items-center justify-between px-12 py-6 mobile:flex-wrap mobile:gap-3 mobile:px-5 mobile:py-4">
          <span className="font-['Rowdies'] text-[28px] font-[700] leading-[28px] text-[#ffffff] cursor-pointer" onClick={() => app.go("home")}>
            İzmir Rehberi
          </span>
          <div className="flex items-center gap-8 mobile:flex-wrap mobile:w-full mobile:gap-x-5 mobile:gap-y-3">
            <span className="font-['Rubik'] text-[16px] font-[500] leading-[24px] text-[#ffffff] hover:underline cursor-pointer" onClick={() => app.go("home", "semtler")}>
              Tüm semtler
            </span>
            <span className="font-['Rubik'] text-[16px] font-[500] leading-[24px] text-[#ffffff] hover:underline cursor-pointer" onClick={() => app.go("lezzetler")}>
              Lezzetler
            </span>
            <span className="font-['Rubik'] text-[16px] font-[500] leading-[24px] text-[#ffffff] hover:underline cursor-pointer" onClick={() => app.go("cevre")}>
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
              <span className="font-['Rubik'] text-[15px] font-[500] leading-[22.5px] text-[#0f766e]">
                Koleksiyonum
              </span>
              <span className="font-['Rubik'] text-[15px] font-[700] leading-[22.5px] text-[#111111]">
                {app.collected.length}/6
              </span>
            </div>
          </div>
        </nav>
        <div className="flex w-full max-w-[1200px] items-center gap-16 px-12 pt-10 pb-20 mobile:flex-col mobile:items-start mobile:gap-8 mobile:px-5 mobile:pb-12">
          <div className="flex h-80 w-80 flex-none items-center justify-center rounded-[9999px] bg-[#ffffff] mobile:h-48 mobile:w-48">
            <span className="font-['Rowdies'] text-[52px] font-[700] leading-[60px] text-[#0f766e] mobile:text-[36px] mobile:leading-[42px] mobile:tracking-normal">
              Bostanlı
            </span>
          </div>
          <div className="flex flex-col items-start gap-5 grow">
            <span className="font-['Rubik'] text-[18px] font-[500] leading-[27px] text-[#ffffff]">
              Sahil, Karşıyaka, körfezin öbür yakası
            </span>
            <h1 className="font-['Rowdies'] text-[120px] font-[700] leading-[110px] text-[#ffffff] mobile:text-[64px] mobile:leading-[60px] mobile:tracking-normal">
              Bostanlı
            </h1>
            <p className="max-w-[560px] font-['Rubik'] text-[20px] font-[400] leading-[30px] text-[#ffffff] mobile:text-[17px] mobile:leading-[25.5px] mobile:tracking-normal">
              Karşıyaka&#39;nın sahil yolu, bisiklet şeridi ve gün batımı
              terası. Güneşin Konak&#39;ın üzerinden battığını görmek için
              karşıya geçilir.
            </p>
            <div className="flex items-center rounded-[6px] bg-[#ffffff] px-7 py-4 hover:bg-[#FFE9D6] cursor-pointer" onClick={() => app.collect("bostanli")}>
              <span className="font-['Rubik'] text-[18px] font-[700] leading-[27px] text-[#0f766e]">
                {app.isCollected("bostanli") ? "Koleksiyonda ✓" : "Bu amblemi koleksiyonuma ekle"}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-center bg-[#ffffff] px-12 py-24 mobile:px-5 mobile:py-14">
        <div className="flex w-full max-w-[1200px] items-start gap-16 mobile:flex-col mobile:gap-10">
          <div className="flex flex-col items-start gap-6 grow">
            <h2 className="font-['Rubik'] text-[44px] font-[700] leading-[48px] text-[#111111] mobile:text-[32px] mobile:leading-[36px] mobile:tracking-normal">
              Ne yapılır
            </h2>
            <div className="flex w-full flex-col items-start gap-1 border-t-2 border-solid border-[#111111] pt-4">
              <span className="font-['Rubik'] text-[22px] font-[700] leading-[33px] text-[#111111]">
                Gün batımı terası
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Ahşap basamaklara oturup güneşin körfezin karşı yakasında
                batışını izleyin.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-1 border-t-2 border-solid border-[#111111] pt-4">
              <span className="font-['Rubik'] text-[22px] font-[700] leading-[33px] text-[#111111]">
                Sahilde bisiklet
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Kiralık bisikletle sahil şeridi boyunca Mavişehir&#39;e kadar
                düz bir yol.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-1 border-y-2 border-solid border-[#111111] py-4">
              <span className="font-['Rubik'] text-[22px] font-[700] leading-[33px] text-[#111111]">
                Vapurla Konak&#39;a
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Bostanlı İskelesi&#39;nden karşıya. Şehri denizden görmenin en
                ucuz yolu.
              </p>
            </div>
          </div>
          <div className="flex w-[400px] flex-none flex-col items-start gap-8 rounded-[6px] bg-[#e8a33d] px-8 py-8 mobile:w-full mobile:flex-none mobile:px-5 mobile:py-6">
            <div className="flex flex-col items-start gap-2">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                Ne yenir
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Sahilde midye dolma, ara sokaklarda kahve ve tatlı, akşam
                balıkçıda çupra.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-6">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                Nasıl gidilir
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Konak ya da Alsancak&#39;tan vapur, veya Karşıyaka tramvayıyla
                Bostanlı İskele durağı.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-6">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                En iyi zaman
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Gün batımı. Yaz akşamları teras erkenden dolar.
              </p>
            </div>
          </div>
        </div>
      </section>
      <img
        className="h-[480px] w-full flex-none object-cover mobile:h-[260px]"
        src="https://res.cloudinary.com/subframe/image/upload/v1798367553/uploads/63838/k57zyfvrgzffgvgz06jq.jpg"
      />
      <section className="flex w-full items-center justify-between bg-[#d7263d] px-12 py-10 gap-6 mobile:flex-col mobile:items-start mobile:px-5 mobile:py-8">
        <div className="flex items-center rounded-[6px] border-2 border-solid border-[#ffffff] px-6 py-3 hover:bg-[#b81f33] cursor-pointer" onClick={() => app.go("home", "semtler")}>
          <span className="font-['Rubik'] text-[17px] font-[700] leading-[25.5px] text-[#ffffff]">
            Tüm semtlere dön
          </span>
        </div>
        <div className="flex items-center gap-5 rounded-[6px] bg-[#ffffff] pl-6 pr-3 py-3 hover:bg-[#FFE9D6] mobile:justify-between mobile:w-full cursor-pointer" onClick={() => app.go("goztepe")}>
          <div className="flex flex-col items-start">
            <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              Sıradaki semt
            </span>
            <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
              Göztepe
            </span>
          </div>
          <div className="flex h-14 w-14 flex-none items-center justify-center rounded-[9999px] bg-[#f5c518]">
            <span className="font-['Rowdies'] text-[22px] font-[700] leading-[28px] text-[#111111]">
              G
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IzmirSemtBostanli;
