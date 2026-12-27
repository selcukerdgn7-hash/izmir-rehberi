import React from "react";
import { useApp } from "./store";

function IzmirSemtGoztepe() {
  const app = useApp();
  return (
    <div className="flex h-full w-full flex-col items-start gap-2 bg-[#ffffff]">
      <section className="flex w-full flex-col items-center bg-[#d7263d]">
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
              <span className="font-['Rubik'] text-[15px] font-[500] leading-[22.5px] text-[#d7263d]">
                Koleksiyonum
              </span>
              <span className="font-['Rubik'] text-[15px] font-[700] leading-[22.5px] text-[#111111]">
                {app.collected.length}/6
              </span>
            </div>
          </div>
        </nav>
        <div className="flex w-full max-w-[1200px] items-center gap-16 px-12 pt-10 pb-20 mobile:flex-col mobile:items-start mobile:gap-8 mobile:px-5 mobile:pb-12">
          <div className="flex h-80 w-80 flex-none items-center justify-center rounded-[9999px] bg-[#f5c518] mobile:h-48 mobile:w-48">
            <span className="font-['Rowdies'] text-[52px] font-[700] leading-[60px] text-[#111111] mobile:text-[36px] mobile:leading-[42px] mobile:tracking-normal">
              Göztepe
            </span>
          </div>
          <div className="flex flex-col items-start gap-5 grow">
            <span className="font-['Rubik'] text-[18px] font-[500] leading-[27px] text-[#ffffff]">
              Sahil, Konak, sarı-kırmızı
            </span>
            <h1 className="font-['Rowdies'] text-[120px] font-[700] leading-[110px] text-[#ffffff] mobile:text-[64px] mobile:leading-[60px] mobile:tracking-normal">
              Göztepe
            </h1>
            <p className="max-w-[560px] font-['Rubik'] text-[20px] font-[400] leading-[30px] text-[#ffffff] mobile:text-[17px] mobile:leading-[25.5px] mobile:tracking-normal">
              Konak&#39;ın batısında, Göz Göz&#39;ün semti. Uzun sahil parkı,
              tepeden körfez manzarası ve maç günleri inleyen sokaklar.
            </p>
            <div className="flex items-center rounded-[6px] bg-[#f5c518] px-7 py-4 hover:bg-[#FFE9D6] cursor-pointer" onClick={() => app.collect("goztepe")}>
              <span className="font-['Rubik'] text-[18px] font-[700] leading-[27px] text-[#111111]">
                {app.isCollected("goztepe") ? "Koleksiyonda ✓" : "Bu amblemi koleksiyonuma ekle"}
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
                Gürsel Aksel&#39;de maç
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Göztepe&#39;nin iç saha maçlarında sarı-kırmızı tribün. Biletler
                maç haftası satışta.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-1 border-t-2 border-solid border-[#111111] pt-4">
              <span className="font-['Rubik'] text-[22px] font-[700] leading-[33px] text-[#111111]">
                Susuzdede Parkı
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Tepedeki parktan körfezin neredeyse tamamı görünür. Akşamüstü
                çıkmaya değer.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-1 border-y-2 border-solid border-[#111111] py-4">
              <span className="font-['Rubik'] text-[22px] font-[700] leading-[33px] text-[#111111]">
                Güzelyalı&#39;ya sahil yürüyüşü
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Deniz kenarındaki park boyunca, çimde piknik yapanların
                arasından.
              </p>
            </div>
          </div>
          <div className="flex w-[400px] flex-none flex-col items-start gap-8 rounded-[6px] bg-[#e8a33d] px-8 py-8 mobile:w-full mobile:flex-none mobile:px-5 mobile:py-6">
            <div className="flex flex-col items-start gap-2">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                Ne yenir
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Maç öncesi kumru ve ayran, sahilde çay ve gevrek.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-6">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                Nasıl gidilir
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Metro ile Göztepe durağı ya da Karşıyaka&#39;dan vapurla Göztepe
                İskelesi.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-6">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                En iyi zaman
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Maç günü öğleden sonra ya da hafta sonu sabah sahilde.
              </p>
            </div>
          </div>
        </div>
      </section>
      <img
        className="h-[480px] w-full flex-none object-cover mobile:h-[260px]"
        src="https://res.cloudinary.com/subframe/image/upload/v1798367562/uploads/63838/javf0oajwdkx1z1ac7nf.jpg"
      />
      <section className="flex w-full items-center justify-between bg-[#d7263d] px-12 py-10 gap-6 mobile:flex-col mobile:items-start mobile:px-5 mobile:py-8">
        <div className="flex items-center rounded-[6px] border-2 border-solid border-[#ffffff] px-6 py-3 hover:bg-[#b81f33] cursor-pointer" onClick={() => app.go("home", "semtler")}>
          <span className="font-['Rubik'] text-[17px] font-[700] leading-[25.5px] text-[#ffffff]">
            Tüm semtlere dön
          </span>
        </div>
        <div className="flex items-center gap-5 rounded-[6px] bg-[#ffffff] pl-6 pr-3 py-3 hover:bg-[#FFE9D6] mobile:justify-between mobile:w-full cursor-pointer" onClick={() => app.go("saatKulesi")}>
          <div className="flex flex-col items-start">
            <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              Sıradaki semt
            </span>
            <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
              Saat Kulesi
            </span>
          </div>
          <div className="flex h-14 w-14 flex-none items-center justify-center rounded-[9999px] bg-[#1d3a6b]">
            <span className="font-['Rowdies'] text-[22px] font-[700] leading-[28px] text-[#ffffff]">
              S
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IzmirSemtGoztepe;
