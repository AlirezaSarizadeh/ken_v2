"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { homeBackground } from "@/content/homeBackground";
import { membersBackground } from "@/content/membersBackground";
import type { DojoApiData } from "@/types/api";
import type { GlobalMessages } from "../../../types/messages";
import Section8 from "../sections/Katuri";
import Section7, { type MemberGroup } from "../sections/Members";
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

export default function DojoPageClient({
  messages,
  apiData,
  initialMemberGroup,
}: {
  messages: GlobalMessages;
  apiData?: DojoApiData;
  initialMemberGroup?: MemberGroup;
}) {
  // --- Data Configuration (FROM JSON) ---
  const SECTIONS = useMemo(() => {
    const s = messages?.Home?.sections;

    return [
      {
        id: 1,
        component: Section1,
        background: homeBackground,
        title: s?.academy?.title ?? "آکادمی کن‌جوتسو",
      },
      {
        id: 8,
        component: Section8,
        background: "/menu-scenes/katori.webp",
        title: s?.katuri?.title ?? "کاتوری",
      },
      {
        id: 2,
        component: Section2,
        background: "/menu-scenes/aboutus.webp",
        title: s?.about?.title ?? "درباره ما",
      },
      {
        id: 4,
        component: Section4,
        background: "/menu-scenes/course.webp",
        title: s?.courses?.title ?? "دوره‌ها",
      },
      {
        id: 5,
        component: Section5,
        background: "/menu-scenes/gallery.webp",
        title: s?.gallery?.title ?? "گالری",
      },
      {
        id: 6,
        component: Section6,
        background: "/menu-scenes/shop.webp",
        title: s?.store?.title ?? "فروشگاه",
      },
      {
        id: 7,
        component: Section7,
        background: membersBackground,
        title: s?.members?.title ?? "اعضا",
      },
      {
        id: 3,
        component: Section3,
        background: "/menu-scenes/contactus.webp",
        title: s?.contact?.title ?? "تماس با ما",
      },
    ];
  }, [messages]);

  const [currentIndex, setCurrentIndex] = useState(() =>
    initialMemberGroup ? SECTIONS.findIndex((section) => section.id === 7) : 0
  );
  const [transition, setTransition] = useState<{ target: number; src: string } | null>(null);
  const cutting = transition !== null;
  const exiting = transition !== null && transition.target !== currentIndex;
  const [isMobile, setIsMobile] = useState(false);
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

  const startTransition = useCallback(
    (nextIndex: number) => {
      if (nextIndex === currentIndex || transition || !SECTIONS[nextIndex]) return;

      // Clip IDs stay stable when the menu order or locale changes.
      const from = SECTIONS[currentIndex].id;
      const to = SECTIONS[nextIndex].id;
      const homeAndMembers = (from === 1 && to === 7) || (from === 7 && to === 1);
      const version = homeAndMembers ? 4 : from === 7 || to === 7 ? 3 : 2;
      setTransition({
        target: nextIndex,
        src: `/transitions_mp4/${from}_to_${to}.mp4?v=${version}`,
      });
    },
    [currentIndex, transition, SECTIONS],
  );

  const showDestination = useCallback(() => {
    if (transition) setCurrentIndex(transition.target);
  }, [transition]);

  const finishTransition = useCallback(() => {
    showDestination();
    setTransition(null);
  }, [showDestination]);

  const handleNext = useCallback(() => {
    if (currentIndex < SECTIONS.length - 1) startTransition(currentIndex + 1);
  }, [currentIndex, startTransition, SECTIONS.length]);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) startTransition(currentIndex - 1);
  }, [currentIndex, startTransition]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (cutting) return;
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
  }, [handleNext, handlePrev, cutting, startTransition]);

  const activeSection = SECTIONS[currentIndex];
  const ActiveComponent = activeSection.component;

  return (
    <main className="w-screen h-[100dvh] relative overflow-hidden bg-black text-white flex flex-col font-sans">
      <img
        src={activeSection.background}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      />
      {transition && (
        <link rel="preload" as="image" href={SECTIONS[transition.target].background} />
      )}
      <AnimatePresence>
        {transition && (
          <CutVideo
            key={transition.src}
            src={transition.src}
            onCovered={showDestination}
            onFinish={finishTransition}
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 flex-1 w-full h-full overflow-y-auto overflow-x-hidden no-scrollbar">
        <div className="min-h-full w-full flex flex-col items-center justify-center pb-40 md:pb-0 md:py-0 px-4 md:px-0">
          <ActiveComponent
            exiting={exiting}
            messages={messages}
            apiData={apiData}
            initialMemberGroup={initialMemberGroup}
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
