"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu } from "react-icons/fi";
import { BlogIcon, sectionIcons, type SectionNavProps } from "./sectionIcons";

export default function SideNavigation({ sections, currentIndex, onSectionChange, locale }: SectionNavProps) {
  const rtl = locale === "fa";
  const [open, setOpen] = useState(false);
  const label = rtl ? "منوی بخش‌ها" : "Section menu";
  const row = "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm transition-colors hover:bg-white/10 focus-visible:outline-red-400";

  return (
    <aside
      dir={rtl ? "rtl" : "ltr"}
      className={`fixed inset-y-0 start-0 z-30 hidden md:flex items-center pointer-events-none transition-transform duration-300 motion-reduce:transition-none ${
        open ? "translate-x-0" : rtl ? "translate-x-full" : "-translate-x-full"
      }`}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setOpen(true); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") setOpen(false); }}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.querySelector("button")?.focus();
          setOpen(false);
        }
      }}
    >
      <div className="absolute start-full inset-y-16 w-4 pointer-events-auto flex items-center">
        <button
          type="button"
          className="shrink-0 rounded-e-lg border border-red-900/50 bg-black/80 text-red-200 p-2 py-4 hover:text-white"
          aria-label={label}
          aria-expanded={open}
          aria-controls="section-menu"
          onClick={() => setOpen(!open)}
        >
          <FiMenu size={19} aria-hidden />
        </button>
      </div>
      <nav
        id="section-menu"
        aria-label={label}
        inert={!open}
        className="pointer-events-auto flex flex-col gap-1 rounded-e-2xl border border-red-900/40 bg-black/90 p-3 shadow-xl backdrop-blur-md max-h-[calc(100dvh-2rem)] overflow-y-auto"
      >
        {sections.map((section, index) => {
          const Icon = sectionIcons[section.id];
          const active = currentIndex === index;
          return (
            <button
              key={section.id}
              type="button"
              aria-current={active ? "page" : undefined}
              onClick={() => { onSectionChange(index); setOpen(false); }}
              className={`${row} ${active ? "bg-red-900/60 text-white" : "text-gray-200"}`}
            >
              <Icon size={20} aria-hidden />
              {section.title}
            </button>
          );
        })}
        <Link href={`/${locale}/blog`} className={`${row} text-sky-200 border-t border-white/10`}>
          <BlogIcon size={20} aria-hidden />
          {rtl ? "وبلاگ" : "Blog"}
        </Link>
      </nav>
    </aside>
  );
}
