"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { Member } from "@/types/api";
import SafeImg from "./SafeImg";
import ViewportDialog from "./ViewportDialog";

export function isAcademyMember(member: Member) {
  return /اعضا|academy/i.test(member.level);
}

export default function AcademyPlaque({ member, rtl }: { member: Member; rtl: boolean }) {
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null);
  const reducedMotion = useReducedMotion();

  return (
    <div className="relative flex justify-center bg-[#2d160e] px-2 pb-4 pt-5 shadow-[inset_0_-1px_0_#72472a]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-8 border-y border-[#9d693b]/70 bg-gradient-to-b from-[#704026] via-[#482618] to-[#2c150d] shadow-lg" />
      <button
        type="button"
        aria-haspopup="dialog"
        className="relative flex min-h-44 w-full max-w-32 cursor-pointer flex-col items-center rounded-[2px] border border-[#b5844e] bg-[#dbaf77] px-2 pb-4 pt-8 text-[#25130e] shadow-[3px_8px_12px_#170b05,inset_0_0_0_3px_#ad794956] transition-transform hover:translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-200 motion-reduce:transition-none"
        style={{
          backgroundImage: "repeating-linear-gradient(91deg, #75432116 0px, transparent 2px, transparent 7px, #fff2cd26 9px), linear-gradient(100deg,#ad7345,#eed0a0 26%,#e2b67e 77%,#bb8250)",
        }}
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setOrigin({
            x: rect.left + rect.width / 2 - window.innerWidth / 2,
            y: rect.top + rect.height / 2 - window.innerHeight / 2,
          });
        }}
      >
        <span aria-hidden="true" className="absolute top-2 size-2 rounded-full bg-[#543220] shadow-[inset_0_1px_2px_#28140e,0_1px_0_#fff4cc]" />
        <span className="my-auto break-words text-center text-sm font-black leading-6 [overflow-wrap:anywhere] sm:text-base">{member.name}</span>
        {member.code && <span dir="ltr" className="mt-2 border-t border-[#825333]/45 pt-2 font-mono text-[10px] tracking-widest text-[#5c3020]">{member.code}</span>}
      </button>

      {origin && (
        <ViewportDialog
          label={member.name}
          dir={rtl ? "rtl" : "ltr"}
          onClose={() => setOrigin(null)}
          className="h-fit max-h-none w-[calc(100%-2rem)] max-w-lg overflow-visible bg-transparent"
        >
          <motion.div
            initial={reducedMotion ? false : { x: origin.x, y: origin.y, scale: 0.26, opacity: 0.65 }}
            animate={reducedMotion ? undefined : { x: [origin.x, origin.x, 0], y: [origin.y, origin.y + 26, 0], scale: [0.26, 0.26, 1], opacity: 1 }}
            transition={{ duration: 0.43, times: [0, 0.24, 1], ease: "easeOut" }}
            className="relative max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-md border-[6px] border-[#70462c] bg-[#f2d8ae] p-6 text-[#332017] shadow-2xl sm:p-8"
            style={{ backgroundImage: "repeating-linear-gradient(92deg,#7543210b 0px,transparent 3px,transparent 12px),linear-gradient(105deg,#d3a777,#f5dcba 25%,#f0d0a3 74%,#d3a777)" }}
          >
            <button
              type="button"
              autoFocus
              onClick={() => setOrigin(null)}
              aria-label={rtl ? "بستن" : "Close"}
              className="absolute end-3 top-3 grid size-9 cursor-pointer place-items-center rounded-full border border-[#6d4036]/40 bg-[#784235]/10 text-xl hover:bg-[#784235]/20"
            >×</button>
            {member.image && (
              <SafeImg
                src={member.image}
                alt={member.name}
                className="mx-auto mb-4 aspect-[4/5] w-28 border-4 border-[#896343] object-cover shadow-md sm:w-32"
              />
            )}
            <div className="text-center">
              <h3 className="mx-6 text-2xl font-black">{member.name}</h3>
              <p className="mt-2 text-sm text-[#5f3c2b]">{member.level}</p>
              {member.code && <p dir="ltr" className="mt-2 font-mono text-sm font-bold tracking-widest text-[#83281e]">{member.code}</p>}
              {member.bio && <p className="mt-4 whitespace-pre-line border-t border-[#825333]/35 pt-4 text-sm leading-7">{member.bio}</p>}
              {member.tags.length > 0 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {member.tags.map((tag) => <span key={tag} className="rounded border border-[#8e5140]/35 px-2 py-1 text-xs text-[#762b20]">{tag}</span>)}
                </div>
              )}
            </div>
          </motion.div>
        </ViewportDialog>
      )}
    </div>
  );
}
