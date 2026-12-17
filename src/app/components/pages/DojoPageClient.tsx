"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import type { DojoApiData } from "@/types/api";
import type { GlobalMessages } from "../../../types/messages";
import Section8 from "../sections/Katuri";
import Section7 from "../sections/Members";
// Components
import Section1 from "../sections/Section1";
import Section2 from "../sections/Section2";
import Section3 from "../sections/Section3";
import Section4 from "../sections/Section4";
import Section5 from "../sections/Section5";
import Section6 from "../sections/Store";
import AuthModal from "../ui/AuthModal";
import LanguageSwitcher from "../ui/LanguageSwitcher";
import MobileBottomNav from "../ui/navigation/MobileBottomNav";
import SideNavigation from "../ui/navigation/SideNavigation";
import CutVideo from "../ui/sections/CutVideo";

const TRANSITION_VIDEOS: Record<string, string> = {
  // Section 1 - Academy
  "1-2": "/transitions_mp4/1_to_2.mp4",
  "1-3": "/transitions_mp4/1_to_3.mp4",
  "1-4": "/transitions_mp4/1_to_4.mp4",
  "1-5": "/transitions_mp4/1_to_5.mp4",
  "1-6": "/transitions_mp4/1_to_6.mp4",
  "1-7": "/transitions_mp4/1_to_7.mp4",
  "1-8": "/transitions_mp4/1_to_8.mp4",

  // Section 2 - About
  "2-1": "/transitions_mp4/2_to_1.mp4",
  "2-3": "/transitions_mp4/2_to_3.mp4",
  "2-4": "/transitions_mp4/2_to_4.mp4",
  "2-5": "/transitions_mp4/2_to_5.mp4",
  "2-6": "/transitions_mp4/2_to_6.mp4",
  "2-7": "/transitions_mp4/2_to_7.mp4",
  "2-8": "/transitions_mp4/2_to_8.mp4",

  // Section 3 - Contact
  "3-1": "/transitions_mp4/3_to_1.mp4",
  "3-2": "/transitions_mp4/3_to_2.mp4",
  "3-4": "/transitions_mp4/3_to_4.mp4",
  "3-5": "/transitions_mp4/3_to_5.mp4",
  "3-6": "/transitions_mp4/3_to_6.mp4",
  "3-7": "/transitions_mp4/3_to_7.mp4",
  "3-8": "/transitions_mp4/3_to_8.mp4",

  // Section 4 - Courses
  "4-1": "/transitions_mp4/4_to_1.mp4",
  "4-2": "/transitions_mp4/4_to_2.mp4",
  "4-3": "/transitions_mp4/4_to_3.mp4",
  "4-5": "/transitions_mp4/4_to_5.mp4",
  "4-6": "/transitions_mp4/4_to_6.mp4",
  "4-7": "/transitions_mp4/4_to_7.mp4",
  "4-8": "/transitions_mp4/4_to_8.mp4",

  // Section 5 - gallery
  "5-1": "/transitions_mp4/5_to_1.mp4",
  "5-2": "/transitions_mp4/5_to_2.mp4",
  "5-3": "/transitions_mp4/5_to_3.mp4",
  "5-4": "/transitions_mp4/5_to_4.mp4",
  "5-5": "/transitions_mp4/5_to_5.mp4",
  "5-6": "/transitions_mp4/5_to_6.mp4",
  "5-7": "/transitions_mp4/5_to_7.mp4",
  "5-8": "/transitions_mp4/5_to_8.mp4",

  // Section 6 - store
  "6-1": "/transitions_mp4/6_to_1.mp4",
  "6-2": "/transitions_mp4/6_to_2.mp4",
  "6-3": "/transitions_mp4/6_to_3.mp4",
  "6-4": "/transitions_mp4/6_to_4.mp4",
  "6-5": "/transitions_mp4/6_to_5.mp4",
  "6-6": "/transitions_mp4/6_to_6.mp4",
  "6-7": "/transitions_mp4/6_to_7.mp4",
  "6-8": "/transitions_mp4/6_to_8.mp4",

  // Section 7 - members
  "7-1": "/transitions_mp4/7_to_1.mp4",
  "7-2": "/transitions_mp4/7_to_2.mp4",
  "7-3": "/transitions_mp4/7_to_3.mp4",
  "7-4": "/transitions_mp4/7_to_4.mp4",
  "7-5": "/transitions_mp4/7_to_5.mp4",
  "7-6": "/transitions_mp4/7_to_6.mp4",
  "7-7": "/transitions_mp4/7_to_7.mp4",
  "7-8": "/transitions_mp4/7_to_8.mp4",

  // Section 8 - katuri
  "8-1": "/transitions_mp4/8_to_1.mp4",
  "8-2": "/transitions_mp4/8_to_2.mp4",
  "8-3": "/transitions_mp4/8_to_3.mp4",
  "8-4": "/transitions_mp4/8_to_4.mp4",
  "8-5": "/transitions_mp4/8_to_5.mp4",
  "8-6": "/transitions_mp4/8_to_6.mp4",
  "8-7": "/transitions_mp4/8_to_7.mp4",
  "8-8": "/transitions_mp4/8_to_8.mp4",
};

export default function DojoPageClient({
  messages,
  apiData,
}: {
  messages: GlobalMessages;
  apiData?: DojoApiData;
}) {
  // --- Data Configuration (FROM JSON) ---
  const SECTIONS = useMemo(() => {
    const s = messages?.Home?.sections;

    return [
      {
        id: 1,
        component: Section1,
        video: "/transitions_mp4/video3.mp4",
        title: s?.academy?.title ?? "آکادمی کن‌جوتسو",
      },
      {
        id: 8,
        component: Section8,
        video: "/transitions_mp4/video2.mp4",
        title: s?.katuri?.title ?? "کاتوری",
      },
      {
        id: 2,
        component: Section2,
        video: "/transitions_mp4/video2.mp4",
        title: s?.about?.title ?? "درباره ما",
      },
      {
        id: 4,
        component: Section4,
        video: "/transitions_mp4/video3.mp4",
        title: s?.courses?.title ?? "دوره‌ها",
      },
      {
        id: 5,
        component: Section5,
        video: "/transitions_mp4/video2.mp4",
        title: s?.gallery?.title ?? "گالری",
      },
      {
        id: 6,
        component: Section6,
        video: "/transitions_mp4/video2.mp4",
        title: s?.store?.title ?? "فروشگاه",
      },
      {
        id: 7,
        component: Section7,
        video: "/transitions_mp4/video2.mp4",
        title: s?.members?.title ?? "اعضا",
      },
      {
        id: 3,
        component: Section3,
        video: "/transitions_mp4/video3.mp4",
        title: s?.contact?.title ?? "تماس با ما",
      },
    ];
  }, [messages]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [cutting, setCutting] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [videoSrc, setVideoSrc] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  const [transitionId, setTransitionId] = useState(0);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const { isLoggedIn, user } = useAuth();
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale === "en" ? "en" : "fa";

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // iOS Safari fallback: prime video playback on the first user gesture.
  // Programmatic play() calls that happen later (triggered via setTimeout
  // chains in startTransition, not directly inside a click handler) are
  // blocked by iOS's autoplay gesture policy unless the page has already
  // successfully played a muted video during a real user interaction.
  const videoUnlockedRef = useRef(false);

  useEffect(() => {
    if (videoUnlockedRef.current) return;

    const unlock = () => {
      if (videoUnlockedRef.current) return;
      videoUnlockedRef.current = true;

      const v = document.createElement("video");
      v.muted = true;
      v.playsInline = true;
      // Must point at a real transition asset — a 404 resource rejects
      // play() immediately and never actually warms the media engine.
      v.src = "/transitions_mp4/ctu_to_gallery.mp4";
      const p = v.play();
      if (p !== undefined) {
        p.then(() => {
          v.pause();
          if (process.env.NODE_ENV === "development") {
            console.log("[iOS unlock] priming play() succeeded");
          }
        }).catch((err: unknown) => {
          if (process.env.NODE_ENV === "development") {
            console.log("[iOS unlock] priming play() rejected —", err);
          }
        });
      }

      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("click", unlock);
    };

    window.addEventListener("touchstart", unlock, { passive: true });
    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("click", unlock);

    return () => {
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("click", unlock);
    };
  }, []);

  const startTransition = useCallback(
    (nextIndex: number) => {
      if (nextIndex === currentIndex || cutting || exiting) return;

      const fromSection = SECTIONS[currentIndex];
      const toSection = SECTIONS[nextIndex];

      const key = `${fromSection.id}-${toSection.id}`;
      const customTransitionVideo = TRANSITION_VIDEOS[key];

      const selectedVideoSrc = customTransitionVideo ?? toSection.video;

      setExiting(true);
      setVideoSrc(selectedVideoSrc);
      setTransitionId((prev) => prev + 1);

      setTimeout(() => {
        setCutting(true);
        setTimeout(() => {
          setCurrentIndex(nextIndex);
          setExiting(false);
        }, 300);
      }, 500);
    },
    [currentIndex, cutting, exiting, SECTIONS],
  );

  const handleNext = useCallback(() => {
    if (currentIndex < SECTIONS.length - 1) startTransition(currentIndex + 1);
  }, [currentIndex, startTransition, SECTIONS.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) startTransition(currentIndex - 1);
  }, [currentIndex, startTransition]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (cutting || exiting) return;
      const tag = (
        document.activeElement as HTMLElement | null
      )?.tagName?.toLowerCase();
      if (
        tag === "input" ||
        tag === "textarea" ||
        tag === "select" ||
        (document.activeElement as HTMLElement | null)?.isContentEditable
      )
        return;

      switch (e.key) {
        case "ArrowDown":
        case "ArrowLeft":
          handleNext();
          break;
        case "ArrowUp":
        case "ArrowRight":
          handlePrev();
          break;
        default:
          if (e.key >= "1" && e.key <= "8")
            startTransition(parseInt(e.key) - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, cutting, exiting, startTransition]);

  const activeSection = SECTIONS[currentIndex];
  const ActiveComponent = activeSection.component;

  return (
    <main className="w-screen h-[100dvh] relative overflow-hidden bg-black text-white flex flex-col font-sans">
      {/* Video Overlay (Cinematic Cut) */}
      <AnimatePresence mode="wait">
        {cutting && (
          <div className="absolute inset-0 z-50 pointer-events-none bg-black">
            <CutVideo
              key={transitionId}
              src={videoSrc}
              onFinish={() => setCutting(false)}
            />
          </div>
        )}
      </AnimatePresence>

      {/* Content Layer — z-10 keeps it above position:fixed section backgrounds on iOS Safari */}
      <div className="relative z-10 flex-1 w-full h-full overflow-y-auto overflow-x-hidden no-scrollbar">
        <div className="min-h-full w-full flex flex-col items-center justify-center pb-40 md:pb-0 md:py-0 px-4 md:px-0">
          <ActiveComponent
            exiting={exiting}
            messages={messages}
            apiData={apiData}
          />
        </div>
      </div>

      {/* UI Overlay Layer */}
      <div className="absolute inset-0 z-20 pointer-events-none flex flex-col justify-between">
        {/* Top row: switcher (left) + header info (right) */}
        <div className="w-full p-4 md:p-6 flex items-start justify-between">
          {/* Language Switcher + Auth Button */}
          <motion.div
            className="pointer-events-auto flex items-center gap-2"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <LanguageSwitcher compact={isMobile} />
            <button
              onClick={() => setAuthModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 backdrop-blur-md border border-red-900/30 text-sm font-bold text-red-400 hover:bg-red-900/20 transition-all duration-200"
            >
              {isLoggedIn ? (
                <>
                  <span className="w-5 h-5 rounded-full bg-red-700/50 flex items-center justify-center text-xs text-white font-bold">
                    {user?.name?.[0]?.toUpperCase() ?? "U"}
                  </span>
                  <span className="hidden md:inline text-xs text-red-300 max-w-[80px] truncate">
                    {user?.name ?? ""}
                  </span>
                </>
              ) : (
                <>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
                    />
                  </svg>
                  <span className="hidden md:inline text-xs">
                    {locale === "fa" ? "ورود" : "Login"}
                  </span>
                </>
              )}
            </button>
          </motion.div>

          {/* Header Info - Hidden on mobile */}
          <motion.header
            className="hidden md:flex justify-end items-start"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="bg-black/60 backdrop-blur-md border border-red-900/30 p-4 rounded-xl flex items-center gap-4 shadow-lg shadow-red-900/10">
              <div>
                <h1
                  className="text-red-500 font-bold uppercase tracking-widest text-sm md:text-lg"
                  style={{ fontFamily: "'Vazirmatn', sans-serif" }}
                >
                  {activeSection.title}
                </h1>
              </div>
            </div>
          </motion.header>

        </div>
      </div>

      {/* Side Navigation (Desktop Only) */}
      <SideNavigation
        sections={SECTIONS}
        currentIndex={currentIndex}
        onSectionChange={startTransition}
        locale={locale}
      />

      {/* Bottom Navigation (Mobile Only — app-style tab bar) */}
      <MobileBottomNav
        sections={SECTIONS}
        currentIndex={currentIndex}
        onSectionChange={startTransition}
        locale={locale}
      />

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        locale={locale}
      />
    </main>
  );
}
