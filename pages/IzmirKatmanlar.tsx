import React from "react";
import { toast } from "sonner";

function IzmirKatmanlar() {
  return (
    <div className="flex h-full w-full flex-col bg-[#082b3d] items-stretch">
      <div className="flex h-[540px] w-full flex-none flex-col items-center overflow-hidden relative shrink mobile:h-[460px] mobile:shrink">
        <img
          className="w-full flex-none absolute inset-0 h-full object-cover"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361762/uploads/63838/k7fjumbnso3yfjonqrfb.jpg"
        />
        <nav className="flex w-full items-center justify-between px-12 py-6 relative mobile:px-5">
          <span className="font-['Spectral'] text-[20px] font-[400] leading-[28px] text-[#f4f1ea]">
            İzmir Rehberi
          </span>
          <div className="flex items-center gap-8 mobile:hidden">
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[20px] text-[#d9a57a]">
              Gezilecek yerler
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[20px] text-[#f4f1ea]">
              Lezzetler
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[20px] text-[#f4f1ea]">
              Ulaşım
            </span>
          </div>
        </nav>
        <div className="flex flex-col items-center gap-6 px-6 pt-6 relative mobile:pt-16">
          <h1 className="font-['Spectral'] text-[280px] font-[300] leading-[260px] text-[#f4f1ea] mobile:text-[96px] mobile:leading-[96px] mobile:tracking-normal">
            İzmir
          </h1>
          <p className="font-['Instrument_Sans'] text-[19px] font-[400] leading-[28px] text-[#f4f1ea] text-center">
            Kordon&#39;dan Efes&#39;e, İzmir&#39;i gezmek için şehir rehberi.
          </p>
          <div className="flex items-center justify-center rounded-[4px] bg-[#b87349] px-6 py-3 hover:bg-[#A5623A] cursor-pointer" onClick={() => document.getElementById("kesfet")?.scrollIntoView({ behavior: "smooth" })}>
            <span className="font-['Instrument_Sans'] text-[15px] font-[500] leading-[20px] text-[#ffffff]">
              Rehberi keşfet
            </span>
          </div>
        </div>
        <div className="flex items-center bg-[#082b3d] px-4 py-2 absolute left-0 bottom-0">
          <span className="font-['Instrument_Sans'] text-[13px] font-[400] leading-[18px] text-[#f4f1ea]">
            Körfez
          </span>
        </div>
      </div>
      <div className="flex w-full flex-col items-stretch">
        <div className="flex h-[120px] w-full flex-none items-start overflow-hidden group/b1 relative hover:h-[150px] shrink mobile:h-[88px] mobile:shrink">
          <img
            className="flex-none absolute inset-0 w-full h-full object-cover"
            src="https://res.cloudinary.com/subframe/image/upload/v1798361763/uploads/63838/l9izfvmgmeklsc9njoij.jpg"
          />
          <div className="flex items-center bg-[#082b3d] px-4 py-2 relative">
            <span className="font-['Instrument_Sans'] text-[13px] font-[400] leading-[18px] text-[#f4f1ea]">
              Alaçatı
            </span>
          </div>
        </div>
        <div className="flex h-[120px] w-full flex-none items-start overflow-hidden relative hover:h-[150px] shrink mobile:h-[88px] mobile:shrink">
          <img
            className="flex-none absolute inset-0 w-full h-full object-cover"
            src="https://res.cloudinary.com/subframe/image/upload/v1798361762/uploads/63838/ddxiqwub7hry3izgmbkj.jpg"
          />
          <div className="flex items-center bg-[#082b3d] px-4 py-2 relative">
            <span className="font-['Instrument_Sans'] text-[13px] font-[400] leading-[18px] text-[#f4f1ea]">
              Kemeraltı
            </span>
          </div>
        </div>
        <div className="flex h-[120px] w-full flex-none items-start overflow-hidden relative hover:h-[150px] shrink mobile:h-[88px] mobile:shrink">
          <img
            className="flex-none absolute inset-0 w-full h-full object-cover"
            src="https://res.cloudinary.com/subframe/image/upload/v1798361770/uploads/63838/xky5cfjqqxiolkkhenz7.jpg"
          />
          <div className="flex items-center bg-[#082b3d] px-4 py-2 relative">
            <span className="font-['Instrument_Sans'] text-[13px] font-[400] leading-[18px] text-[#f4f1ea]">
              Efes
            </span>
          </div>
        </div>
      </div>
      <section id="kesfet" className="flex w-full flex-col items-stretch">
        <img
          className="h-[400px] w-full flex-none object-cover object-top mobile:h-60"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361770/uploads/63838/xky5cfjqqxiolkkhenz7.jpg"
        />
        <div className="flex w-full items-start gap-16 px-12 py-20 mobile:flex-col mobile:gap-8 mobile:px-5 mobile:py-12">
          <h2 className="w-[420px] flex-none font-['Spectral'] text-[64px] font-[300] leading-[68px] text-[#f4f1ea] mobile:w-full mobile:flex-none mobile:text-[44px] mobile:leading-[48px] mobile:tracking-normal">
            Efes
          </h2>
          <div className="flex flex-col items-start gap-10 grow">
            <p className="max-w-[640px] font-['Instrument_Sans'] text-[19px] font-[400] leading-[30px] text-[#f4f1ea]">
              İzmir&#39;in güneyinde, Selçuk yakınlarındaki antik kent. Celsus
              Kütüphanesi, Büyük Tiyatro ve Yamaç Evler&#39;i gezmek için sabah
              erken saatleri seçin; öğleden sonra mermer çok ısınır.
            </p>
            <div className="flex w-full items-start gap-12 border-t border-solid border-[#1e4a60] pt-6 mobile:flex-col mobile:gap-5">
              <div className="flex flex-col items-start gap-1">
                <span className="w-full font-['Instrument_Sans'] text-[13px] font-[400] leading-[18px] text-[#a9bcc6]">
                  Ziyaret süresi
                </span>
                <span className="w-full font-['Spectral'] text-[22px] font-[400] leading-[30px] text-[#f4f1ea]">
                  3–4 saat
                </span>
              </div>
              <div className="flex flex-col items-start gap-1">
                <span className="w-full font-['Instrument_Sans'] text-[13px] font-[400] leading-[18px] text-[#a9bcc6]">
                  İzmir&#39;den uzaklık
                </span>
                <span className="w-full font-['Spectral'] text-[22px] font-[400] leading-[30px] text-[#f4f1ea]">
                  80 km
                </span>
              </div>
              <div className="flex flex-col items-start gap-1">
                <span className="w-full font-['Instrument_Sans'] text-[13px] font-[400] leading-[18px] text-[#a9bcc6]">
                  Ulaşım
                </span>
                <span className="w-full font-['Spectral'] text-[22px] font-[400] leading-[30px] text-[#f4f1ea]">
                  İZBAN ile Selçuk, 1 saat 20 dk
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="flex w-full flex-col gap-16 px-12 pb-24 items-stretch mobile:gap-10 mobile:px-5 mobile:pb-12">
        <div className="flex w-full items-start gap-16 mobile:flex-col mobile:gap-8">
          <img
            className="h-[640px] w-[480px] flex-none object-cover mobile:h-[420px] mobile:w-full"
            src="https://res.cloudinary.com/subframe/image/upload/v1798361771/uploads/63838/qn0rs1ie0mbbmqblbc5y.jpg"
          />
          <div className="flex flex-col items-start gap-10 pt-8 grow mobile:px-0 mobile:py-0">
            <h2 className="font-['Spectral'] text-[64px] font-[300] leading-[68px] text-[#f4f1ea] mobile:text-[44px] mobile:leading-[48px] mobile:tracking-normal">
              Kemeraltı ve sofra
            </h2>
            <p className="max-w-[520px] font-['Instrument_Sans'] text-[17px] font-[400] leading-[28px] text-[#c9d6dc]">
              Çarşının dar sokaklarında kahveciler, bakırcılar ve fırınlar yan
              yana. İzmir&#39;in günü burada, elde bir boyozla başlar.
            </p>
            <div className="flex w-full flex-col items-start border-t border-solid border-[#1e4a60]">
              <div className="flex w-full gap-8 border-b border-solid border-[#1e4a60] py-6 items-baseline mobile:flex-col mobile:gap-2">
                <span className="w-[200px] flex-none font-['Spectral'] text-[40px] font-[400] leading-[44px] text-[#f4f1ea]">
                  Boyoz
                </span>
                <span className="font-['Instrument_Sans'] text-[16px] font-[400] leading-[26px] text-[#c9d6dc] grow">
                  Sefarad mutfağından gelen kat kat hamur. Haşlanmış yumurta ve
                  çayla, sabah yenir.
                </span>
              </div>
              <div className="flex w-full gap-8 border-b border-solid border-[#1e4a60] py-6 items-baseline mobile:flex-col mobile:gap-2">
                <span className="w-[200px] flex-none font-['Spectral'] text-[40px] font-[400] leading-[44px] text-[#f4f1ea]">
                  Kumru
                </span>
                <span className="font-['Instrument_Sans'] text-[16px] font-[400] leading-[26px] text-[#c9d6dc] grow">
                  Susamlı ekmeğe sucuk, kaşar ve domates. Çeşme yolunun klasik
                  sandviçi.
                </span>
              </div>
              <div className="flex w-full gap-8 border-b border-solid border-[#1e4a60] py-6 items-baseline mobile:flex-col mobile:gap-2">
                <span className="w-[200px] flex-none font-['Spectral'] text-[40px] font-[400] leading-[44px] text-[#f4f1ea]">
                  Gevrek
                </span>
                <span className="font-['Instrument_Sans'] text-[16px] font-[400] leading-[26px] text-[#c9d6dc] grow">
                  Başka şehirlerde simit denir. İzmir&#39;de gevrek ister,
                  yanına peynir alırsınız.
                </span>
              </div>
            </div>
          </div>
        </div>
        <img
          className="h-[420px] w-full flex-none object-cover mobile:h-[220px]"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361779/uploads/63838/knzoc63apjybws3hiyem.jpg"
        />
      </section>
      <section className="flex w-full flex-col gap-14 bg-[#ece6da] pl-12 py-24 items-stretch mobile:gap-8 mobile:px-5 mobile:py-12">
        <div className="flex w-full items-end justify-between pr-12 gap-12 mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-4 mobile:px-0 mobile:py-0">
          <h2 className="font-['Spectral'] text-[64px] font-[300] leading-[68px] text-[#082b3d] mobile:text-[44px] mobile:leading-[48px] mobile:tracking-normal">
            Alaçatı
          </h2>
          <p className="max-w-[460px] font-['Instrument_Sans'] text-[17px] font-[400] leading-[28px] text-[#3b4a52]">
            Taş evler, mavi kepenkler ve rüzgâr. Çeşme yarımadasında, şehirden
            bir saat uzakta.
          </p>
        </div>
        <img
          className="h-[560px] w-full flex-none object-cover mobile:h-[300px]"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361771/uploads/63838/wmrobkg93vwwawfiyrms.jpg"
        />
        <div className="flex w-full items-start gap-12 pr-12 mobile:flex-col mobile:gap-6 mobile:px-0 mobile:py-0">
          <div className="flex flex-col items-start gap-2 border-t border-solid border-[#c9bfae] pt-5 grow basis-0">
            <span className="w-full font-['Spectral'] text-[22px] font-[400] leading-[30px] text-[#082b3d]">
              Yürüyüş
            </span>
            <span className="w-full font-['Instrument_Sans'] text-[15px] font-[400] leading-[24px] text-[#3b4a52]">
              Kemalpaşa Caddesi&#39;nden başlayıp yel değirmenlerine çıkın. Ara
              sokaklar arabaya kapalı.
            </span>
          </div>
          <div className="flex flex-col items-start gap-2 border-t border-solid border-[#c9bfae] pt-5 grow basis-0">
            <span className="w-full font-['Spectral'] text-[22px] font-[400] leading-[30px] text-[#082b3d]">
              Rüzgâr
            </span>
            <span className="w-full font-['Instrument_Sans'] text-[15px] font-[400] leading-[24px] text-[#3b4a52]">
              Yazın öğleden sonra poyraz eser. Rüzgâr sörfü için koyun en iyi
              saatleri bunlar.
            </span>
          </div>
          <div className="flex flex-col items-start gap-2 border-t border-solid border-[#c9bfae] pt-5 grow basis-0">
            <span className="w-full font-['Spectral'] text-[22px] font-[400] leading-[30px] text-[#082b3d]">
              Mevsim
            </span>
            <span className="w-full font-['Instrument_Sans'] text-[15px] font-[400] leading-[24px] text-[#3b4a52]">
              Nisan ve Eylül en güzel aylar. Temmuz ve Ağustos&#39;ta sokaklar
              çok kalabalık olur.
            </span>
          </div>
        </div>
      </section>
      <section className="flex h-[820px] w-full flex-none flex-col items-start justify-end overflow-hidden relative shrink mobile:h-[520px] mobile:shrink">
        <img
          className="w-full flex-none absolute inset-0 h-full object-cover"
          src="https://res.cloudinary.com/subframe/image/upload/v1798361779/uploads/63838/rkkc7r1mlibgifaoktcj.jpg"
        />
        <div className="flex flex-col items-start gap-3 px-12 pb-16 relative mobile:px-5 mobile:pb-10">
          <h2 className="font-['Spectral'] text-[96px] font-[300] leading-[96px] text-[#f4f1ea] mobile:text-[52px] mobile:leading-[56px] mobile:tracking-normal">
            Kordon&#39;da akşam
          </h2>
          <p className="max-w-[520px] font-['Instrument_Sans'] text-[18px] font-[400] leading-[28px] text-[#f4f1ea]">
            Alsancak&#39;tan Konak&#39;a yürüyün, çimlere oturup güneşin körfeze
            inişini izleyin.
          </p>
        </div>
      </section>
      <section className="flex w-full items-start gap-16 px-12 py-20 mobile:flex-col mobile:gap-8 mobile:px-5 mobile:py-12">
        <div className="flex w-[420px] flex-none flex-col items-start gap-6 mobile:w-full mobile:flex-none">
          <h2 className="font-['Spectral'] text-[40px] font-[300] leading-[46px] text-[#f4f1ea]">
            Şehirde ulaşım
          </h2>
          <div className="flex items-center justify-center rounded-[4px] bg-[#b87349] px-6 py-3 hover:bg-[#A5623A] cursor-pointer" onClick={() => toast("Rota planlayıcı yakında")}>
            <span className="font-['Instrument_Sans'] text-[15px] font-[500] leading-[20px] text-[#ffffff]">
              Rotanı planla
            </span>
          </div>
        </div>
        <div className="flex flex-col border-t border-solid border-[#1e4a60] grow items-stretch mobile:w-full mobile:flex-none">
          <div className="flex w-full items-center gap-6 border-b border-solid border-[#1e4a60] py-4">
            <span className="w-[180px] flex-none font-['Instrument_Sans'] text-[16px] font-[500] leading-[24px] text-[#f4f1ea] mobile:w-[110px]">
              Vapur
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[22px] text-[#c9d6dc] grow">
              Karşıyaka, Alsancak, Konak arası
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[22px] text-[#c9d6dc] mobile:hidden">
              15–20 dk
            </span>
          </div>
          <div className="flex w-full items-center gap-6 border-b border-solid border-[#1e4a60] py-4">
            <span className="w-[180px] flex-none font-['Instrument_Sans'] text-[16px] font-[500] leading-[24px] text-[#f4f1ea] mobile:w-[110px]">
              Metro ve tramvay
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[22px] text-[#c9d6dc] grow">
              Konak, Kemeraltı, Alsancak
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[22px] text-[#c9d6dc] mobile:hidden">
              5–10 dk
            </span>
          </div>
          <div className="flex w-full items-center gap-6 border-b border-solid border-[#1e4a60] py-4">
            <span className="w-[180px] flex-none font-['Instrument_Sans'] text-[16px] font-[500] leading-[24px] text-[#f4f1ea] mobile:w-[110px]">
              İZBAN
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[22px] text-[#c9d6dc] grow">
              Havalimanı ve Selçuk (Efes)
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[22px] text-[#c9d6dc] mobile:hidden">
              30–80 dk
            </span>
          </div>
          <div className="flex w-full items-center gap-6 border-b border-solid border-[#1e4a60] py-4">
            <span className="w-[180px] flex-none font-['Instrument_Sans'] text-[16px] font-[500] leading-[24px] text-[#f4f1ea] mobile:w-[110px]">
              Otobüs
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[22px] text-[#c9d6dc] grow">
              Üçkuyular&#39;dan Çeşme ve Alaçatı
            </span>
            <span className="font-['Instrument_Sans'] text-[15px] font-[400] leading-[22px] text-[#c9d6dc] mobile:hidden">
              60–75 dk
            </span>
          </div>
        </div>
      </section>
      <footer className="flex w-full items-center justify-between border-t border-solid border-[#1e4a60] px-12 py-8 mobile:flex-col mobile:items-start mobile:justify-start mobile:gap-2 mobile:px-5">
        <span className="font-['Spectral'] text-[18px] font-[400] leading-[24px] text-[#f4f1ea]">
          İzmir Rehberi
        </span>
        <span className="font-['Instrument_Sans'] text-[13px] font-[400] leading-[18px] text-[#a9bcc6]">
          Körfez, çarşı ve antik kentler için yerel rehber
        </span>
      </footer>
    </div>
  );
}

export default IzmirKatmanlar;
