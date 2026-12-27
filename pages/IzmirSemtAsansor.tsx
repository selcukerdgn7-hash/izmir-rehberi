import React, { useEffect, useState } from "react";
import { useApp } from "./store";

function IzmirSemtAsansor() {
  const app = useApp();
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setElapsed((e) => {
        if (e >= 30) {
          setPlaying(false);
          return 0;
        }
        return e + 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [playing]);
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
          <div className="flex h-80 w-80 flex-none items-center justify-center rounded-[9999px] bg-[#ffffff] mobile:h-48 mobile:w-48">
            <span className="font-['Rowdies'] text-[52px] font-[700] leading-[60px] text-[#d7263d] mobile:text-[36px] mobile:leading-[42px] mobile:tracking-normal">
              Asansör
            </span>
          </div>
          <div className="flex flex-col items-start gap-5 grow">
            <span className="font-['Rubik'] text-[18px] font-[500] leading-[27px] text-[#ffffff]">
              Karataş, Konak, 1907
            </span>
            <h1 className="font-['Rowdies'] text-[120px] font-[700] leading-[110px] text-[#ffffff] mobile:text-[64px] mobile:leading-[60px] mobile:tracking-normal">
              Asansör
            </h1>
            <p className="max-w-[560px] font-['Rubik'] text-[20px] font-[400] leading-[30px] text-[#ffffff] mobile:text-[17px] mobile:leading-[25.5px] mobile:tracking-normal">
              Yokuşun dibindeki mahalleyi tepeye bağlayan tuğla kule. Yukarıda
              körfez manzarası, aşağıda Dario Moreno Sokağı.
            </p>
            <div className="flex items-center rounded-[6px] bg-[#ffffff] px-7 py-4 hover:bg-[#FFE9D6] cursor-pointer" onClick={() => app.collect("asansor")}>
              <span className="font-['Rubik'] text-[18px] font-[700] leading-[27px] text-[#d7263d]">
                {app.isCollected("asansor") ? "Koleksiyonda ✓" : "Bu amblemi koleksiyonuma ekle"}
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
              155 basamak yerine bir dakikalık yolculuk.
            </p>
          </div>
          <div className="flex w-full items-start gap-6 mobile:flex-col">
            <div className="flex flex-col items-start gap-3 border-t-4 border-solid border-[#d7263d] pt-5 grow basis-0 mobile:w-full mobile:flex-none">
              <span className="font-['Rowdies'] text-[40px] font-[700] leading-[44px] text-[#d7263d]">
                1907
              </span>
              <span className="font-['Rubik'] text-[20px] font-[700] leading-[28px] text-[#111111]">
                Bir tüccarın çözümü
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Musevi tüccar Nesim Levi Bayraklıoğlu, Karataş&#39;taki
                mahalleyi yukarıdaki Halil Rıfat Paşa Caddesi&#39;ne bağlamak
                için yaptırdı.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 border-t-4 border-solid border-[#e8a33d] pt-5 grow basis-0 mobile:w-full mobile:flex-none">
              <span className="font-['Rowdies'] text-[40px] font-[700] leading-[44px] text-[#d7263d]">
                155
              </span>
              <span className="font-['Rubik'] text-[20px] font-[700] leading-[28px] text-[#111111]">
                Basamaklara veda
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Yük taşıyan mahalleli, yaşlılar ve çocuklar dik merdivenleri
                tırmanmak yerine asansöre bindi. İlk yıllarda su gücüyle
                çalıştı.
              </p>
            </div>
            <div className="flex flex-col items-start gap-3 border-t-4 border-solid border-[#1d3a6b] pt-5 grow basis-0 mobile:w-full mobile:flex-none">
              <span className="font-['Rowdies'] text-[40px] font-[700] leading-[44px] text-[#d7263d]">
                1990&#39;lar
              </span>
              <span className="font-['Rubik'] text-[20px] font-[700] leading-[28px] text-[#111111]">
                Yeniden hayata
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Belediye kuleyi onardı. Bugün tepesindeki teras ve kafe,
                körfezin en iyi manzaralarından birine bakıyor.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-center bg-[#1d3a6b] px-12 py-24 mobile:px-5 mobile:py-14">
        <div className="flex w-full max-w-[1200px] items-center gap-16 mobile:flex-col mobile:items-start mobile:gap-8">
          <img
            className="w-[440px] flex-none rounded-[6px] object-cover aspect-[4/5] mobile:w-full"
            src="https://res.cloudinary.com/subframe/image/upload/v1798368871/uploads/63838/z5ho7zawus4okfretzm8.jpg"
          />
          <div className="flex flex-col items-start gap-6 grow">
            <span className="font-['Rubik'] text-[18px] font-[500] leading-[27px] text-[#f5c518]">
              Asansörün dibindeki sokak
            </span>
            <h2 className="font-['Rowdies'] text-[64px] font-[700] leading-[64px] text-[#ffffff] mobile:text-[40px] mobile:leading-[42px] mobile:tracking-normal">
              Dario Moreno Sokağı
            </h2>
            <p className="max-w-[560px] font-['Rubik'] text-[18px] font-[400] leading-[28px] text-[#ffffff]">
              Asıl adı David Arugete. 1921&#39;de Aydın&#39;da doğdu, çocukluğu
              bu yokuşta, Karataş&#39;ın Musevi mahallesinde geçti. Sinagog
              korosunda başlayan sesi onu Paris sahnelerine taşıdı.
            </p>
            <p className="max-w-[560px] font-['Rubik'] text-[18px] font-[400] leading-[28px] text-[#ffffff]">
              Dünyaca ünlü olduktan sonra da İzmir&#39;i hiç unutmadı. Bugün
              sokak onun adını taşıyor, renkli evlerin önünde bronz heykeli
              şarkı söylercesine duruyor.
            </p>
            <div className="flex w-full max-w-[560px] items-center gap-5 rounded-[6px] bg-[#ffffff] px-5 py-4 mobile:gap-3 mobile:px-4">
              <div className="flex h-14 w-14 flex-none items-center justify-center rounded-[9999px] bg-[#d7263d] text-[22px] text-[#ffffff] hover:bg-[#b81f33] cursor-pointer" onClick={() => setPlaying((p) => !p)}>
                <svg
                  className="font-['Inter'] text-[22px] font-[400] leading-[33px] text-[#ffffff]"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  {playing ? (
                    <path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" />
                  ) : (
                    <path
                      d="M7 4 L20 12 L7 20 Z"
                      fill="currentColor"
                      fillOpacity="1"
                    />
                  )}
                </svg>
              </div>
              <div className="flex flex-col items-start gap-2 grow">
                <div className="flex w-full items-center justify-between gap-3">
                  <span className="font-['Rowdies'] text-[22px] font-[700] leading-[28px] text-[#111111] mobile:text-[17px] mobile:leading-[22px] mobile:tracking-normal">
                    Deniz ve Mehtap
                  </span>
                  <span className="whitespace-nowrap font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
                    0:{String(elapsed).padStart(2, "0")} / 0:30
                  </span>
                </div>
                <span className="font-['Rubik'] text-[14px] font-[400] leading-[21px] text-[#3a3a3a]">
                  Dario Moreno · kısa kesit
                </span>
                <div className="flex h-1.5 w-full flex-none items-start rounded-[9999px] bg-[#f0e3d3] shrink">
                  <div className="flex h-1.5 items-start rounded-[9999px] bg-[#d7263d] flex-none transition-all" style={{ width: `${(elapsed / 30) * 100}%` }} />
                </div>
              </div>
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
                Asansörle yukarı
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Ücretsiz yolculuk, tepede körfezi ve Karşıyaka&#39;yı gören
                teras.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-1 border-t-2 border-solid border-[#111111] pt-4">
              <span className="font-['Rubik'] text-[22px] font-[700] leading-[33px] text-[#111111]">
                Dario Moreno Sokağı
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Renkli evler, heykel ve küçük kafeler. Fotoğraf için en iyi
                köşe.
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-1 border-y-2 border-solid border-[#111111] py-4">
              <span className="font-['Rubik'] text-[22px] font-[700] leading-[33px] text-[#111111]">
                Karataş sahili
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#3a3a3a]">
                Aşağı inip sahil boyunca Göztepe&#39;ye ya da Konak&#39;a
                yürüyün.
              </p>
            </div>
          </div>
          <div className="flex w-[400px] flex-none flex-col items-start gap-8 rounded-[6px] bg-[#e8a33d] px-8 py-8 mobile:w-full mobile:flex-none mobile:px-5 mobile:py-6">
            <div className="flex flex-col items-start gap-2">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                Ne yenir
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Teras restoranında akşam yemeği ya da sokaktaki kafelerde kahve
                ve tatlı.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-6">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                Nasıl gidilir
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Konak&#39;tan sahil tramvayı ya da otobüsle Karataş.
                Konak&#39;tan yürüyerek yaklaşık 25 dakika.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 border-t-2 border-solid border-[#111111] pt-6">
              <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
                En iyi zaman
              </span>
              <p className="font-['Rubik'] text-[17px] font-[400] leading-[25.5px] text-[#111111]">
                Gün batımı. Mehtaplı gecelerde teras ayrı güzel.
              </p>
            </div>
          </div>
        </div>
      </section>
      <img
        className="h-[480px] w-full flex-none object-cover mobile:h-[260px]"
        src="https://res.cloudinary.com/subframe/image/upload/v1798368871/uploads/63838/wuxdwibu2wu8etnlbf0q.jpg"
      />
      <section className="flex w-full items-center justify-between bg-[#d7263d] px-12 py-10 gap-6 mobile:flex-col mobile:items-start mobile:px-5 mobile:py-8">
        <div className="flex items-center rounded-[6px] border-2 border-solid border-[#ffffff] px-6 py-3 hover:bg-[#b81f33] cursor-pointer" onClick={() => app.go("home", "semtler")}>
          <span className="font-['Rubik'] text-[17px] font-[700] leading-[25.5px] text-[#ffffff]">
            Tüm semtlere dön
          </span>
        </div>
        <div className="flex items-center gap-5 rounded-[6px] bg-[#ffffff] pl-6 pr-3 py-3 hover:bg-[#FFE9D6] mobile:justify-between mobile:w-full cursor-pointer" onClick={() => app.go("kordon")}>
          <div className="flex flex-col items-start">
            <span className="font-['Rubik'] text-[14px] font-[500] leading-[21px] text-[#3a3a3a]">
              Sıradaki semt
            </span>
            <span className="font-['Rowdies'] text-[26px] font-[700] leading-[32px] text-[#111111]">
              Kordon
            </span>
          </div>
          <div className="flex h-14 w-14 flex-none items-center justify-center rounded-[9999px] bg-[#1f4fa8]">
            <span className="font-['Rowdies'] text-[22px] font-[700] leading-[28px] text-[#ffffff]">
              K
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default IzmirSemtAsansor;
