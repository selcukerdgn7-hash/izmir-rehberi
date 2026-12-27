import React from "react";
import { toast } from "sonner";

function IzmirKahvaltidanGunBatimina() {
  return (
    <div className="flex h-full w-full flex-col items-start bg-[#fbf7f0]">
      <section className="flex min-h-[1100px] w-full flex-col items-center overflow-hidden bg-[#dcebf3] relative mobile:min-h-[760px] mobile:flex-none">
        <img
          className="w-full flex-none absolute inset-0 h-full object-cover object-bottom"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361877/uploads/63838/yjizzlbukhdqbzt2zutd.jpg"
        />
        <nav className="flex w-full items-center justify-between px-16 py-8 relative mobile:px-5 mobile:py-5">
          <span className="font-['Figtree'] text-[22px] font-[600] leading-[33px] text-[#123a5a]">
            İzmir Rehberi
          </span>
          <div className="flex items-center gap-10 mobile:hidden">
            <span className="font-['Figtree'] text-[17px] font-[500] leading-[25.5px] text-[#123a5a]">
              Gezilecek yerler
            </span>
            <span className="font-['Figtree'] text-[17px] font-[500] leading-[25.5px] text-[#123a5a]">
              Lezzetler
            </span>
            <span className="font-['Figtree'] text-[17px] font-[500] leading-[25.5px] text-[#123a5a]">
              Ulaşım
            </span>
          </div>
        </nav>
        <div className="flex items-end pt-6 relative mobile:pt-14">
          <div className="flex flex-col items-center relative">
            <div className="flex h-[54px] w-[54px] flex-none items-start rounded-[9999px] bg-[#f7d15e] absolute top-[34px] mobile:h-[17px] mobile:w-[17px] mobile:top-[11px]" />
            <span className="font-['Figtree'] text-[360px] font-[600] leading-[360px] tracking-[-0.02em] text-[#123a5a] mobile:text-[110px] mobile:leading-[110px]">
              I
            </span>
          </div>
          <span className="font-['Figtree'] text-[360px] font-[600] leading-[360px] tracking-[-0.02em] text-[#123a5a] mobile:text-[110px] mobile:leading-[110px]">
            ZM
          </span>
          <div className="flex flex-col items-center relative">
            <div className="flex h-[54px] w-[54px] flex-none items-start rounded-[9999px] bg-[#f28c4b] absolute top-[34px] mobile:h-[17px] mobile:w-[17px] mobile:top-[11px]" />
            <span className="font-['Figtree'] text-[360px] font-[600] leading-[360px] tracking-[-0.02em] text-[#123a5a] mobile:text-[110px] mobile:leading-[110px]">
              I
            </span>
          </div>
          <span className="font-['Figtree'] text-[360px] font-[600] leading-[360px] tracking-[-0.02em] text-[#123a5a] mobile:text-[110px] mobile:leading-[110px]">
            R
          </span>
        </div>
        <div className="flex flex-col items-center gap-5 px-6 pt-2 relative">
          <h1 className="font-['Newsreader'] text-[40px] font-[400] leading-[48px] text-[#123a5a] text-center mobile:text-[28px] mobile:leading-[34px] mobile:tracking-normal">
            Kahvaltıdan gün batımına bir gün
          </h1>
          <p className="max-w-[520px] font-['Figtree'] text-[19px] font-[400] leading-[29px] text-[#123a5a] text-center">
            Boyozla başlayın, çarşıda dolaşın, akşamı Kordon’da bitirin.
          </p>
          <div className="flex items-center gap-6 pt-2">
            <div className="flex items-center rounded-[10px] bg-[#e8743b] px-7 py-4 hover:bg-[#D4652F] cursor-pointer" onClick={() => document.getElementById("kesfet")?.scrollIntoView({ behavior: "smooth" })}>
              <span className="font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#2a1406]">
                Günü keşfet
              </span>
            </div>
            <span className="font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#123a5a] underline">
              Yeme içme
            </span>
          </div>
        </div>
        <div className="flex h-[560px] flex-none items-start overflow-hidden rounded-l-2xl bg-[#e7dccb] w-[88%] shrink mobile:h-[300px] mobile:w-full mobile:shrink">
          <img
            className="grow shrink-0 basis-0 self-stretch object-cover"
            src="https://res.cloudinary.com/subframe/image/upload/v1798361836/uploads/63838/fb0mco4a4k25ugpfqmfl.jpg"
          />
        </div>
      </section>
      <section id="kesfet" className="flex w-full items-start justify-center gap-16 border-b border-solid border-[#e7dccb] px-16 py-10 mobile:flex-col mobile:gap-6 mobile:px-5 mobile:py-8">
        <div className="flex gap-3 items-baseline">
          <span className="font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#b4501f] tabular-nums">
            08.00
          </span>
          <span className="font-['Figtree'] text-[17px] font-[500] leading-[25.5px] text-[#123a5a]">
            Boyoz ve çay
          </span>
        </div>
        <div className="flex gap-3 items-baseline">
          <span className="font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#b4501f] tabular-nums">
            11.00
          </span>
          <span className="font-['Figtree'] text-[17px] font-[500] leading-[25.5px] text-[#123a5a]">
            Kemeraltı
          </span>
        </div>
        <div className="flex gap-3 items-baseline">
          <span className="font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#b4501f] tabular-nums">
            13.30
          </span>
          <span className="font-['Figtree'] text-[17px] font-[500] leading-[25.5px] text-[#123a5a]">
            Kumru molası
          </span>
        </div>
        <div className="flex gap-3 items-baseline">
          <span className="font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#b4501f] tabular-nums">
            19.45
          </span>
          <span className="font-['Figtree'] text-[17px] font-[500] leading-[25.5px] text-[#123a5a]">
            Kordon’da gün batımı
          </span>
        </div>
      </section>
      <section className="flex w-full flex-col items-end gap-10 pl-16 py-28 mobile:pl-5 mobile:py-16">
        <div className="flex w-full items-start gap-20 pr-16 mobile:flex-col mobile:gap-8 mobile:pr-5">
          <div className="flex w-[420px] flex-none flex-col items-start gap-3 mobile:w-full mobile:flex-none">
            <span className="w-full font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#b4501f] tabular-nums">
              11.00
            </span>
            <h2 className="w-full font-['Newsreader'] text-[48px] font-[400] leading-[54px] text-[#123a5a] mobile:text-[34px] mobile:leading-[40px] mobile:tracking-normal">
              Sabah, Kemeraltı
            </h2>
          </div>
          <div className="flex flex-col items-start gap-5 grow">
            <p className="w-full font-['Figtree'] text-[18px] font-[400] leading-[29px] text-[#2b4a63]">
              Konak Meydanı’ndaki saat kulesinden girin, Anafartalar Caddesi
              boyunca yürüyün. Bakırcılar Çarşısı’nda cezveler, Havra Sokağı’nda
              zeytin ve baharat sizi bekler.
            </p>
            <p className="w-full font-['Figtree'] text-[18px] font-[400] leading-[29px] text-[#2b4a63]">
              Kızlarağası Hanı’nın avlusunda bir Türk kahvesi için. Dükkânların
              çoğu pazar günü kapalı, en canlı saatler cumartesi öğleden önce.
            </p>
            <div className="flex w-full flex-wrap items-center pt-2 gap-x-8 gap-y-2">
              <span className="font-['Figtree'] text-[16px] font-[500] leading-[24px] text-[#123a5a]">
                gevrek: simit
              </span>
              <span className="font-['Figtree'] text-[16px] font-[500] leading-[24px] text-[#123a5a]">
                çiğdem: ay çekirdeği
              </span>
              <span className="font-['Figtree'] text-[16px] font-[500] leading-[24px] text-[#123a5a]">
                Yürüyüş: yaklaşık 2 saat
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full items-center gap-20 bg-[#f5ede0] px-16 py-28 mobile:flex-col mobile:gap-10 mobile:px-5 mobile:py-16">
        <div className="flex h-[620px] items-start overflow-hidden rounded-2xl bg-[#e7dccb] w-[46%] flex-none mobile:h-[340px] mobile:w-full">
          <img
            className="grow shrink-0 basis-0 self-stretch object-cover"
            src="https://res.cloudinary.com/subframe/image/upload/v1798361837/uploads/63838/kfhivu0apxdc0mjrg9cy.jpg"
          />
        </div>
        <div className="flex flex-col items-start gap-10 grow">
          <div className="flex w-full flex-col items-start gap-3">
            <span className="w-full font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#b4501f] tabular-nums">
              13.30
            </span>
            <h2 className="w-full font-['Newsreader'] text-[48px] font-[400] leading-[54px] text-[#123a5a] mobile:text-[34px] mobile:leading-[40px] mobile:tracking-normal">
              Öğle, Lezzetler
            </h2>
          </div>
          <div className="flex w-full flex-col items-start border-t border-solid border-[#123a5a]">
            <div className="flex w-full justify-between border-b border-solid border-[#d9cbb5] py-6 items-baseline gap-6">
              <div className="flex flex-col items-start gap-1">
                <span className="w-full font-['Newsreader'] text-[30px] font-[400] leading-[45px] text-[#123a5a]">
                  Boyoz
                </span>
                <span className="w-full font-['Figtree'] text-[17px] font-[400] leading-[26px] text-[#2b4a63]">
                  Sefarad mutfağından gelen yağlı, katmerli hamur. Haşlanmış
                  yumurta ve çayla yenir.
                </span>
              </div>
              <span className="whitespace-nowrap font-['Figtree'] text-[16px] font-[600] leading-[24px] text-[#b4501f] tabular-nums">
                08.00
              </span>
            </div>
            <div className="flex w-full justify-between border-b border-solid border-[#d9cbb5] py-6 items-baseline gap-6">
              <div className="flex flex-col items-start gap-1">
                <span className="w-full font-['Newsreader'] text-[30px] font-[400] leading-[45px] text-[#123a5a]">
                  Kumru
                </span>
                <span className="w-full font-['Figtree'] text-[17px] font-[400] leading-[26px] text-[#2b4a63]">
                  Susamlı, nohut mayalı ekmekte kaşar, sucuk ve domates. Çeşme
                  usulü en bilinenidir.
                </span>
              </div>
              <span className="whitespace-nowrap font-['Figtree'] text-[16px] font-[600] leading-[24px] text-[#b4501f] tabular-nums">
                13.30
              </span>
            </div>
            <div className="flex w-full justify-between border-b border-solid border-[#d9cbb5] py-6 items-baseline gap-6">
              <div className="flex flex-col items-start gap-1">
                <span className="w-full font-['Newsreader'] text-[30px] font-[400] leading-[45px] text-[#123a5a]">
                  Gevrek
                </span>
                <span className="w-full font-['Figtree'] text-[17px] font-[400] leading-[26px] text-[#2b4a63]">
                  İzmirlinin simide verdiği ad. Biraz daha ince, biraz daha
                  çıtır.
                </span>
              </div>
              <span className="whitespace-nowrap font-['Figtree'] text-[16px] font-[600] leading-[24px] text-[#b4501f] tabular-nums">
                her saat
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col items-start gap-12 px-16 py-28 mobile:gap-8 mobile:px-5 mobile:py-16">
        <div className="flex w-full items-end justify-between gap-10 mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-3">
          <h2 className="font-['Newsreader'] text-[48px] font-[400] leading-[54px] text-[#123a5a] mobile:text-[34px] mobile:leading-[40px] mobile:tracking-normal">
            Şehrin dışı
          </h2>
          <p className="max-w-[460px] font-['Figtree'] text-[18px] font-[400] leading-[28px] text-[#2b4a63]">
            Bir gününüzü şehrin dışına ayırın. İkisi de İzmir’den günübirlik
            gidilebilir.
          </p>
        </div>
        <div className="flex w-full flex-col items-start border-t-2 border-solid border-[#123a5a]">
          <div className="flex w-full items-center gap-6 border-b border-solid border-[#d9cbb5] py-4 mobile:hidden">
            <span className="font-['Figtree'] text-[15px] font-[600] leading-[22.5px] text-[#2b4a63] w-[22%]">
              Yer
            </span>
            <span className="font-['Figtree'] text-[15px] font-[600] leading-[22.5px] text-[#2b4a63] w-[18%]">
              Uzaklık
            </span>
            <span className="font-['Figtree'] text-[15px] font-[600] leading-[22.5px] text-[#2b4a63] w-[36%]">
              Nasıl gidilir
            </span>
            <span className="font-['Figtree'] text-[15px] font-[600] leading-[22.5px] text-[#2b4a63] grow">
              Önerilen süre
            </span>
          </div>
          <div className="flex w-full gap-6 border-b border-solid border-[#d9cbb5] py-7 items-baseline mobile:flex-col mobile:gap-2">
            <span className="font-['Newsreader'] text-[32px] font-[400] leading-[48px] text-[#123a5a] w-[22%] mobile:w-full mobile:flex-none">
              Efes
            </span>
            <span className="font-['Figtree'] text-[18px] font-[500] leading-[27px] text-[#123a5a] w-[18%] tabular-nums mobile:w-full mobile:flex-none">
              80 km, güneyde
            </span>
            <span className="font-['Figtree'] text-[18px] font-[400] leading-[27px] text-[#2b4a63] w-[36%] mobile:w-full mobile:flex-none">
              İZBAN ile Selçuk’a, oradan taksi ya da 3 km yürüyüş
            </span>
            <span className="font-['Figtree'] text-[18px] font-[500] leading-[27px] text-[#123a5a] grow">
              Yarım gün
            </span>
          </div>
          <div className="flex w-full gap-6 border-b border-solid border-[#d9cbb5] py-7 items-baseline mobile:flex-col mobile:gap-2">
            <span className="font-['Newsreader'] text-[32px] font-[400] leading-[48px] text-[#123a5a] w-[22%] mobile:w-full mobile:flex-none">
              Alaçatı
            </span>
            <span className="font-['Figtree'] text-[18px] font-[500] leading-[27px] text-[#123a5a] w-[18%] tabular-nums mobile:w-full mobile:flex-none">
              75 km, batıda
            </span>
            <span className="font-['Figtree'] text-[18px] font-[400] leading-[27px] text-[#2b4a63] w-[36%] mobile:w-full mobile:flex-none">
              Üçkuyular’dan Çeşme otobüsü, yaklaşık 1 saat 15 dakika
            </span>
            <span className="font-['Figtree'] text-[18px] font-[500] leading-[27px] text-[#123a5a] grow">
              Bir gün, akşam dahil
            </span>
          </div>
        </div>
      </section>
      <section className="flex min-h-[880px] w-full flex-col items-center overflow-hidden bg-[#f2c9a0] pt-32 relative mobile:min-h-[640px] mobile:flex-none mobile:pt-20">
        <img
          className="w-full flex-none absolute inset-0 h-full object-cover object-bottom"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361845/uploads/63838/opdnkunw1nvb3uzxy7em.jpg"
        />
        <div className="flex flex-col items-center gap-6 px-6 relative">
          <span className="font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#123a5a] tabular-nums">
            19.45, Kordon
          </span>
          <div className="flex items-start gap-4">
            <h2 className="font-['Figtree'] text-[160px] font-[600] leading-[160px] tracking-[-0.02em] text-[#123a5a] text-center mobile:text-[56px] mobile:leading-[60px]">
              Gün batımı
            </h2>
            <div className="flex h-11 w-11 flex-none items-start rounded-[9999px] bg-[#e8743b] mt-6 mobile:h-4 mobile:w-4 mobile:mt-2" />
          </div>
          <p className="max-w-[520px] font-['Figtree'] text-[19px] font-[400] leading-[29px] text-[#123a5a] text-center">
            Alsancak’tan Konak’a sahil boyunca yürüyün, çimlere oturun, çay
            söyleyin. Güneş Karşıyaka’nın arkasından değil, körfezin ağzından
            batar.
          </p>
          <div className="flex items-center rounded-[10px] bg-[#123a5a] px-7 py-4 hover:bg-[#0C2B44] cursor-pointer" onClick={() => toast.success("Rota kaydedildi")}>
            <span className="font-['Figtree'] text-[17px] font-[600] leading-[25.5px] text-[#fbf7f0]">
              Rotayı kaydet
            </span>
          </div>
        </div>
      </section>
      <footer className="flex w-full items-center justify-between bg-[#123a5a] px-16 py-10 gap-6 mobile:flex-col mobile:items-start mobile:px-5">
        <span className="font-['Figtree'] text-[20px] font-[600] leading-[30px] text-[#fbf7f0]">
          İzmir Rehberi
        </span>
        <div className="flex flex-wrap items-center gap-8">
          <span className="font-['Figtree'] text-[16px] font-[500] leading-[24px] text-[#dcebf3]">
            Gezilecek yerler
          </span>
          <span className="font-['Figtree'] text-[16px] font-[500] leading-[24px] text-[#dcebf3]">
            Lezzetler
          </span>
          <span className="font-['Figtree'] text-[16px] font-[500] leading-[24px] text-[#dcebf3]">
            Ulaşım
          </span>
        </div>
      </footer>
    </div>
  );
}

export default IzmirKahvaltidanGunBatimina;
