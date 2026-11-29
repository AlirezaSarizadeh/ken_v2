"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";
import Link from "next/link";

import type { GlobalMessages } from "@/types/messages";
import type { DojoApiData } from "@/types/api";
import SafeImg from "@/app/components/ui/SafeImg";
import { KATORI_ARTICLE } from "@/content/longformContent";

import "swiper/css";
import "swiper/css/effect-cards";

type Slide = {
  id: number;
  title: string;
  desc: string;
  image: string; 
  kanji: string;
};

const FALLBACK_SLIDES_FA: Slide[] = [
  {
    id: 1,
    title: "کاتوری شینتو ریو",
    desc: "یک کوریو که بر فاصله، زاویه و زمان‌بندی تکیه دارد؛ تصمیم درست در لحظه‌ی واقعی، قبل از سرعت و قدرت.",
    image:
      "https://images.unsplash.com/photo-1544979590-37e9b47e0d92?auto=format&fit=crop&w=1200&q=80",
    kanji: "香取神道流",
  },
  {
    id: 2,
    title: "کومیاچی دو نفره",
    desc: "تمرین دونفره برای درک ریتم درگیری: ورودی امن، کنترل خط حمله و خروج تمیز—بدون عجله، با دقت.",
    image:
      "https://images.unsplash.com/photo-1520975958225-9b1fcb7a26a3?auto=format&fit=crop&w=1200&q=80",
    kanji: "組太刀",
  },
  {
    id: 3,
    title: "اصلِ ما-آی",
    desc: "ما-آی یعنی فاصله‌ی درست؛ نه نزدیکِ بی‌دلیل، نه دورِ بی‌اثر. فاصله‌ای که نتیجه می‌سازد.",
    image:
      "https://images.unsplash.com/photo-1541414771867-7e6c07a93a85?auto=format&fit=crop&w=1200&q=80",
    kanji: "間合",
  },
  {
    id: 4,
    title: "آداب و انضباط",
    desc: "رِی‌گی فقط تشریفات نیست؛ ستون تمرین است: احترام، تمرکز و مسئولیت‌پذیری در هر حرکت.",
    image:
      "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1200&q=80",
    kanji: "礼儀",
  },
];

const FALLBACK_SLIDES_EN: Slide[] = [
  {
    id: 1,
    title: "Katori Shintō-ryū",
    desc: "A classical koryū focused on distance, angles, and timing—making the right decision before speed or power.",
    image:
      "https://images.unsplash.com/photo-1544979590-37e9b47e0d92?auto=format&fit=crop&w=1200&q=80",
    kanji: "香取神道流",
  },
  {
    id: 2,
    title: "Paired Kumitachi",
    desc: "Two-person kata to understand real rhythm: safe entry, line control, and a clean exit—calm and precise.",
    image:
      "https://images.unsplash.com/photo-1520975958225-9b1fcb7a26a3?auto=format&fit=crop&w=1200&q=80",
    kanji: "組太刀",
  },
  {
    id: 3,
    title: "Ma-ai Principle",
    desc: "Ma-ai is the correct distance: not reckless closeness, not useless range—distance that creates results.",
    image:
      "https://images.unsplash.com/photo-1541414771867-7e6c07a93a85?auto=format&fit=crop&w=1200&q=80",
    kanji: "間合",
  },
  {
    id: 4,
    title: "Etiquette & Discipline",
    desc: "Reigi is not decoration—it’s the backbone of training: respect, focus, and responsibility in every motion.",
    image:
      "https://images.unsplash.com/photo-1526481280695-3c687fd643ed?auto=format&fit=crop&w=1200&q=80",
    kanji: "礼儀",
  },
];

function isLikelyEnglish(text?: string) {
  return !!text && /[A-Za-z]/.test(text);
}

function slidePath(id: number) {
  return String(id);
}

export default function Section8({
  exiting,
  messages,
  apiData,
}: {
  exiting: boolean;
  messages?: GlobalMessages;
  apiData?: DojoApiData;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSectionOpen, setIsSectionOpen] = useState(false); 
  const t = messages?.Katuri as any;

  const inferredIsEn = useMemo(() => {
    return (
      isLikelyEnglish(t?.header?.titlePart1) ||
      isLikelyEnglish(t?.header?.titlePart2) ||
      isLikelyEnglish(t?.master?.titlePrefix) ||
      isLikelyEnglish(t?.master?.name)
    );
  }, [t?.header?.titlePart1, t?.header?.titlePart2, t?.master?.titlePrefix, t?.master?.name]);
  const locale = inferredIsEn ? "en" : "fa";

  const SLIDE_DATA = useMemo(() => {
    const longform = KATORI_ARTICLE[inferredIsEn ? "en" : "fa"];
    const fromApi = apiData?.katoriData?.slides?.filter(Boolean).map((s: any, i: number) => ({
      id: s.id ?? i + 1,
      title: i === 0 ? longform.title : s.title ?? "",
      desc: i === 0 ? longform.content.slice(0, 260) + "…" : s.desc ?? s.description ?? "",
      image: s.image ?? s.thumbnail ?? "",
      kanji: s.kanji ?? "",
    }));
    // The public Katori landing section is intentionally a single entry point.
    // The secondary practice cards are managed as articles and should not be
    // rendered as duplicate slider sections here.
    if (fromApi?.length) return fromApi.slice(0, 1) as Slide[];
    const fromJson = t?.slides?.filter(Boolean).map((slide: any, i: number) => i === 0
      ? { ...slide, id: slide.id ?? 1, title: longform.title, desc: longform.content.slice(0, 260) + "…" }
      : slide);
    if (fromJson?.length) return fromJson.slice(0, 1);
    const fallbackSlides = inferredIsEn ? FALLBACK_SLIDES_EN : FALLBACK_SLIDES_FA;
    return fallbackSlides.slice(0, 1).map((slide, i) => i === 0
      ? { ...slide, title: longform.title, desc: longform.content.slice(0, 260) + "…" }
      : slide);
  }, [apiData?.katoriData?.slides, t?.slides, inferredIsEn]);

  

  const masterTitlePrefix = t?.master?.titlePrefix ?? (inferredIsEn ? "Shihan" : "شیهان");
  const masterName = t?.master?.name ?? (inferredIsEn ? "Ashrafi" : "اشرفی");
  const masterQuote =
    t?.master?.quote ??
    (inferredIsEn
      ? "In kenjutsu, speed matters—but precision matters more. Distance and timing decide before strength."
      : "در کن‌جوتسو، سرعت مهم است؛ اما دقت مهم‌تر. فاصله و زمان‌بندی، قبل از قدرت تصمیم می‌گیرند.");
  const masterAlt = t?.master?.imageAlt ?? (inferredIsEn ? "Shihan Kenjutsu" : "شیهان کن‌جوتسو");

  const headerP1 = t?.header?.titlePart1 ?? (inferredIsEn ? "Style" : "سبک");
  const headerP2 = t?.header?.titlePart2 ?? (inferredIsEn ? "Katori" : "کاتوری");
  const floatTop = t?.header?.floatingKanjiTop ?? "香";
  const floatBottom = t?.header?.floatingKanjiBottom ?? "取";
  const headerKanji = t?.header?.headerKanji ?? "剣術";

  return (
    <div className="w-full min-h-full flex flex-col items-center justify-center relative py-16 md:py-0 overflow-hidden" id="katori">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] z-10"></div>

        <motion.div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/caturi_bg.webp')", zIndex: 0 }}
          animate={{ scale: exiting ? 1.1 : 1, opacity: exiting ? 0.5 : 1 }}
          transition={{ duration: 0.8 }}
        />

        <motion.div
          className="hidden md:block absolute top-10 left-10 text-red-950/30 text-9xl font-black select-none z-0 filter blur-sm"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          {floatTop}
        </motion.div>

        <motion.div
          className="hidden md:block absolute bottom-5 right-5 text-red-950/30 text-9xl font-black select-none z-0 filter blur-sm"
          style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          {floatBottom}
        </motion.div>
      </div>

      {/* --- CONTENT WRAPPER --- */}
      <motion.div
        id="main-content-section8"
        layout
        className="w-full flex justify-center overflow-hidden"
        initial={{ height: 0, opacity: 0 }}
        animate={{
          height: (isSectionOpen && !exiting) ? "auto" : 0,
          opacity: (isSectionOpen && !exiting) ? 1 : 0,
        }}
        transition={{ 
          height: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }, 
          opacity: { duration: 0.5, delay: isSectionOpen ? 0.2 : 0 } 
        }}
      >
        <motion.div
          layout
          className="
            relative z-10 
            w-full max-w-5xl 
            flex flex-col md:flex-row 
            bg-[#0a0a0a]/90 backdrop-blur-sm
            border-y-2 md:border-y-0 md:border-x-2 border-[#3a0a0a]
            rounded-xl md:rounded-3xl 
            shadow-[0_10px_60px_-10px_rgba(0,0,0,1),0_0_20px_rgba(139,0,0,0.3)_inset]
            overflow-hidden mx-4 mb-4
          "
          initial={{ opacity: 0, scale: 0.98, y: 40 }}
          animate={{
            opacity: exiting ? 0 : 1,
            scale: exiting ? 0.95 : 1,
            y: exiting ? 40 : 0,
          }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute top-0 w-full h-[3px] bg-gradient-to-r from-transparent via-red-800 to-transparent z-30 shadow-[0_0_10px:red]"></div>

          {/* LEFT */}
          <div className="w-full md:w-2/5 p-8 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#2d0808_0%,#000000_100%)] opacity-80 z-0"></div>
            <div className="absolute right-0 h-full w-[2px] bg-gradient-to-b from-transparent via-red-900/50 to-transparent hidden md:block z-10"></div>

            <motion.h2
              className="relative z-10 text-2xl md:text-3xl font-bold text-red-100/90 mb-8 text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
              style={{ fontFamily: "'Vazirmatn', sans-serif" }}
            >
              <span className="text-red-600">{masterTitlePrefix}</span> {masterName}
            </motion.h2>

            <div className="relative z-10 w-48 h-48 md:w-60 md:h-60 rounded-full group">
              <motion.div
                className="absolute -inset-3 rounded-full border-[3px] border-red-900/60"
                style={{
                  boxShadow:
                    "0 0 20px rgba(139,0,0,0.4), inset 0 0 10px rgba(0,0,0,0.8)",
                }}
                animate={{
                  borderColor: [
                    "rgba(127, 29, 29, 0.6)",
                    "rgba(185, 28, 28, 0.8)",
                    "rgba(127, 29, 29, 0.6)",
                  ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#1a1a1a] relative z-10 bg-black shadow-[0_0_30px:black_inset]">
                <img
                  src="https://bazeh.com/blog/wp-content/uploads/2025/11/Nobutoshi-sensei-doing-iaijutsu-e1433761410130.jpg"
                  alt={masterAlt}
                  className="w-full h-full object-cover grayscale-[30%] contrast-125 group-hover:grayscale-0 transition-all duration-500"
                  onError={(e) => {
                    e.currentTarget.src = "https://picsum.photos/seed/koryu/500/500.jpg";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-950/50 to-transparent mix-blend-overlay"></div>
              </div>
            </div>

            <motion.div
              className="relative z-10 mt-8 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p
                className="text-red-50/70 text-sm md:text-base leading-relaxed italic max-w-xs mx-auto relative px-4 py-2"
                style={{ fontFamily: "'Vazirmatn', sans-serif" }}
              >
                <span className="absolute top-0 left-0 text-2xl text-red-800 opacity-50">
                  "
                </span>
                {masterQuote}
                <span className="absolute bottom-0 right-0 text-2xl text-red-800 opacity-50 translate-y-2">
                  "
                </span>
              </p>
            </motion.div>
          </div>

          {/* RIGHT */}
          <div className="w-full md:w-3/5 p-6 md:p-10 flex flex-col justify-center items-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[#050505] z-0"></div>
            <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')] z-0"></div>

            <div className="w-full relative z-10 flex justify-between items-end mb-8 pb-3 border-b-2 border-red-900/30 shadow-[0_2px_0_black]">
              <h2
                className="text-2xl md:text-3xl font-bold text-red-50"
                style={{ fontFamily: "'Vazirmatn', sans-serif" }}
              >
                <span className="text-red-700">{headerP1}</span> {headerP2}
              </h2>
              <span
                className="text-6xl text-red-950/50 font-black select-none absolute left-0 -bottom-3 -z-10"
                style={{ fontFamily: "'Noto Sans JP', sans-serif" }}
              >
                {headerKanji}
              </span>
            </div>

            <div className="w-full max-w-[280px] sm:max-w-[320px] h-[420px] z-10">
              <Swiper
                key={isSectionOpen ? "open" : "closed"}
                effect={"cards"}
                grabCursor
                modules={[EffectCards]}
                className="mySwiper w-full h-full py-4"
                onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
              >
                {SLIDE_DATA.map((slide: any) => (
                  <SwiperSlide
                    key={slide.id}
                    className="rounded-lg overflow-hidden bg-[#0c0c0c] border-[1px] border-[#2a0a0a] shadow-[0_5px_20px_-5px_rgba(0,0,0,1)]"
                    style={{
                      backgroundImage:
                        "linear-gradient(135deg, #1a0505 0%, #000000 100%)",
                    }}
                  >
                    <Link href={`/${locale}/katori/${slidePath(slide.id)}`} className="block h-full">
                    <div className="h-full flex flex-col relative">
                      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/leather.png')] mix-blend-overlay z-20"></div>

                      <div className="h-[52%] relative group overflow-hidden border-b-2 border-red-900/50">
                        <div
                          className="absolute top-1 right-2 z-10 text-7xl text-red-950/80 font-black drop-shadow-lg select-none opacity-70"
                          style={{
                            fontFamily: "'Noto Sans JP', sans-serif",
                            transform: "rotate(-10deg)",
                          }}
                        >
                          {slide.kanji}
                        </div>

                        <SafeImg
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 brightness-[0.8] contrast-125 sepia-[0.3] saturate-[0.8]"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = `https://picsum.photos/seed/katori${slide.id}/1200/800.jpg`;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0000] via-transparent to-black/40 opacity-90"></div>
                        <div className="absolute bottom-0 inset-x-0 h-4 bg-gradient-to-t from-red-900/40 to-transparent"></div>
                      </div>

                      <div className="h-[48%] p-5 flex flex-col justify-between relative z-10 bg-gradient-to-b from-[#0a0000] to-[#050505]">
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-8 h-8 flex items-center justify-center bg-red-900/20 border border-red-800/60 rounded-sm transform rotate-45">
                              <span className="text-red-500 text-sm font-mono font-bold transform -rotate-45">
                                0{slide.id}
                              </span>
                            </div>
                            <h3
                              className="text-xl font-bold text-red-50/90 tracking-wide"
                              style={{ fontFamily: "'Vazirmatn', sans-serif" }}
                            >
                              {slide.title}
                            </h3>
                          </div>
                          <div className="w-full h-[2px] bg-gradient-to-r from-red-900/80 via-red-700/40 to-transparent mb-3 opacity-70"></div>
                          <p
                            className="text-red-100/60 text-sm leading-7 font-light"
                            style={{ fontFamily: "'Vazirmatn', sans-serif" }}
                          >
                            {slide.desc}
                          </p>
                        </div>

                        <div className="flex gap-2 mt-auto pt-4 items-center justify-end opacity-60">
                          {SLIDE_DATA.map((_: any, i: number) => (
                            <div
                              key={i}
                              className={`h-1.5 rounded-sm transition-all duration-500 ${
                                i === activeIndex
                                  ? "w-8 bg-red-600/80"
                                  : "w-3 bg-red-950"
                              }`}
                              style={{ borderRadius: "2px 8px 4px 6px" }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    </Link>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          <div className="absolute bottom-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-900/80 to-transparent z-30 shadow-[0_0_15px_rgba(139,0,0,0.5)]"></div>
        </motion.div>
      </motion.div>

      {/* Floating Button Area */}
      <div className="w-full fixed bottom-[calc(72px+env(safe-area-inset-bottom))] md:bottom-8 left-0 right-0 flex flex-col items-center justify-end z-50 pointer-events-none">
        {/* Guiding Arrow */}
        <AnimatePresence>
          {!isSectionOpen && !exiting && (
            <motion.div
              className="mb-3 pointer-events-none flex flex-col items-center gap-1"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
            >
              {[0, 1, 2].map((i) => (
                <motion.svg
                  key={i}
                  width="28"
                  height="14"
                  viewBox="0 0 28 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  animate={{ opacity: [0.2, 1, 0.2], y: [0, 4, 0] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.25,
                  }}
                >
                  <path
                    d="M4 3L14 10L24 3"
                    stroke="#dc2626"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll Image Button */}
        <motion.button
          onClick={() => setIsSectionOpen(!isSectionOpen)}
          className="pointer-events-auto relative group flex items-center justify-center outline-none cursor-pointer"
          initial={{ y: 100 }}
          animate={{ y: exiting ? 100 : 0 }}
          transition={{
            delay: 0.5,
            type: "spring",
            stiffness: 100,
            damping: 15,
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          aria-expanded={isSectionOpen}
          aria-controls="main-content-section8"
        >
          <motion.div
            className="relative"
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="absolute inset-0 bg-red-600/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

            <img
              src="/closed_scroll.png"
              alt={isSectionOpen ? "بستن بخش" : "باز کردن بخش"}
              className="w-[420px] md:w-[480px] h-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] transition-all duration-300 group-hover:drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]"
              style={{ opacity: isSectionOpen ? 0.4 : 1 }}
            />
          </motion.div>
        </motion.button>
      </div>
    </div>
  );
}
 
