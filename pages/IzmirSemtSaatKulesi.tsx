import React from "react";
import { useApp } from "./store";

function IzmirSemtSaatKulesi() {
  const app = useApp();
  return (
    <div className="flex h-full w-full flex-col items-start gap-2 bg-[#ffffff]">
      <section className="flex w-full flex-col items-center bg-[#1d3a6b]">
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
              <span className="font-['Rubik'] text-[15px] font-[500] leading-[22.5px] text-[#1d3a6b]">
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
            <img
              className="h-72 w-72 flex-none object-contain mobile:h-44 mobile:w-44"
              src="https://res.cloudinary.com/subframe/image/upload/v1798361780/uploads/63838/qrmhkhsj2ivgoju2qz28.png"
            />
          </div>
          <div className="flex flex-col items-start gap-5 grow">
            <span className="font-['Rubik'] text-[18px] font-[500] leading-[27px] text-[#ffffff]">
              Konak Meydanı, 1901
            </span>
            <h1 className="font-['Rowdies'] text-[120px] font-[700] leading-[110px] text-[#ffffff] mobile:text-[64px] mobile:leading-[60px] mobile:tracking-normal">
              Saat Kulesi
            </h1>
            <p className="max-w-[560px] font-['Rubik'] text-[20px] font-[400] leading-[30px] text-[#ffffff] mobile:text-[17px] mobile:leading-[25.5px] mobile:tracking-normal">
              İzmir&#39;in simgesi, şehrin buluşma noktası. Konak
              Meydanı&#39;nda 120 yılı aşkın süredir saati gösteriyor.
            </p>
            <div className="flex items-center rounded-[6px] bg-[#ffffff] px-7 py-4 hover:bg-[#FFE9D6] cursor-pointer" onClick={() => app.collect("saatKulesi")}>
              <span className="font-['Rubik'] text-[18px] font-[700] leading-[27px] text-[#1d3a6b]">
                {app.isCollected("saatKulesi") ? "Koleksiyonda ✓" : "Bu amblemi koleksiyonuma ekle"}
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-center bg-[#fff4e6] px-12 py-24 mobile:px-5 mobile:py-14">
        <div className="flex w-full max-w-[1200px] flex-col items-start gap-10">
          <div className="flex flex-col items-start gap-3">
            <h2 className="font-['Rubik'] text-[44px] font-[700] leading-[48px] text-[#111111] mobile:text-[32px] mobile:leading-[36px] mobile:tracking-normal">
              Tarihçe
            </h2>
            <p className="max-w-[640px] font-['Rubik'] text-[19px] font-[400] leading-[28.5px] text-[#3a3a3a] mobile:text-[17px] mobile:leading-[25.5px] mobile:tracking-normal">
              Bir padişah jübilesi için yapıldı, bir şehrin simgesi oldu.
            </p>
          </div>
          <div className="flex w-full items-start gap-6 mobile:flex-col">
            <div className="flex flex-col items-start gap-3 border-t-4 border-solid border-[#1d3a6b] pt-5 grow basis-0 mobile:w-full mobile:flex-none">
              <span className="font-['Rowdies'] text-[40px] font-[700] leading-[44px] text-[#1d3a6b]">
                1901
              </span>
              <span className="font-['Rubik'] text-[20px] font-[700] leading-[28px] text-[#111111]">
                Jübile için yapıldı
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Sultan II. Abdülhamid&#39;in tahta çıkışının 25. yılı anısına
                dikildi. Tasarımı Levanten mimar Raymond Charles Père&#39;e ait.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 border-t-4 border-solid border-[#e8a33d] pt-5 grow basis-0 mobile:w-full mobile:flex-none">
              <span className="font-['Rowdies'] text-[40px] font-[700] leading-[44px] text-[#1d3a6b]">
                Saat
              </span>
              <span className="font-['Rubik'] text-[20px] font-[700] leading-[28px] text-[#111111]">
                Bir imparatordan hediye
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Kulenin saati, Alman İmparatoru II. Wilhelm&#39;in padişaha
                hediyesi olarak bilinir.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 border-t-4 border-solid border-[#d7263d] pt-5 grow basis-0 mobile:w-full mobile:flex-none">
              <span className="font-['Rowdies'] text-[40px] font-[700] leading-[44px] text-[#1d3a6b]">
                25 m
              </span>
              <span className="font-['Rubik'] text-[20px] font-[700] leading-[28px] text-[#111111]">
                Dört çeşmeli kule
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Sekizgen gövde, Osmanlı ve Kuzey Afrika izleri taşıyan
                süslemeler, tabanında dört çeşme.
              </p>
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
                Meydanda mola
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Güvercinler, simitçiler ve deniz. Kulenin dibinde çay içip
                meydanı izleyin.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-1 border-t-2 border-solid border-[#111111] pt-4">
              <span className="font-['Rubik'] text-[22px] font-[700] leading-[33px] text-[#111111]">
                Yalı Camii
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Kulenin hemen yanındaki çinili küçük cami. Fotoğraflarda hep
                kuleyle birlikte görünür.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-1 border-y-2 border-solid border-[#111111] py-4">
              <span className="font-['Rubik'] text-[22px] font-[700] leading-[33px] text-[#111111]">
                Kemeraltı&#39;na giriş
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Meydanın arkasından çarşıya dalın. Anafartalar Caddesi buradan
                başlar.
              </p>
            </div>
          </div>
          <div className="flex w-[400px] flex-none flex-col items-start gap-8 rounded-[6px] bg-[#e8a33d] px-8 py-8 mobile:w-full mobile:flex-none mobile:px-5 mobile:py-6">
            <div className="flex flex-col items-start gap-2">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                Ne yenir
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Meydanda gevrek ve çay, çarşı girişinde şambali ya da lokma.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-6">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                Nasıl gidilir
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Metro ile Konak durağı ya da Karşıyaka&#39;dan vapurla Konak
                İskelesi.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-6">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                En iyi zaman
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Akşamüstü, kule ışıklandığında. Sabah erken saatlerde meydan
                sakin.
              </p>
            </div>
          </div>
        </div>
      </section>
      <img
        className="h-[480px] w-full flex-none object-cover mobile:h-[260px]"
        src="https://res.cloudinary.com/subframe/image/upload/v1798368829/uploads/63838/ukz2qpnfknyeuw4x1la5.jpg"
      />
      <section className="flex w-full items-center justify-between bg-[#d7263d] px-12 py-10 gap-6 mobile:flex-col mobile:items-start mobile:px-5 mobile:py-8">
        <div className="flex items-center rounded-[6px] border-2 border-solid border-[#ffffff] px-6 py-3 hover:bg-[#b81f33] cursor-pointer" onClick={() => app.go("home", "semtler")}>
          <span className="font-['Rubik'] text-[17px] font-[700] leading-[25.5px] text-[#ffffff]">
            Tüm semtlere dön
          </span>
        </div>
        <div className="flex items-center gap-5 rounded-[6px] bg-[#ffffff] pl-6 pr-3 py-3 hover:bg-[#FFE9D6] mobile:justify-between mobile:w-full cursor-pointer" onClick={() => app.go("asansor")}>
          <div className="flex flex-col items-start">
            <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              Sıradaki semt
            </span>
            <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
              Asansör
            </span>
          </div>
          <div className="flex h-14 w-14 flex-none items-center justify-center rounded-[9999px] bg-[#d7263d]">
            <span className="font-['Rowdies'] text-[22px] font-[700] leading-[28px] text-[#ffffff]">
              A
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IzmirSemtSaatKulesi;
