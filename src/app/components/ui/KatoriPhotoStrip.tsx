"use client";

import Image, { type StaticImageData } from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import ViewportDialog from "./ViewportDialog";

type Photo = { image: StaticImageData; alt: string };

const buttonClass = "min-h-10 rounded-lg border border-white/15 bg-white/5 px-3 text-white hover:bg-white/10 disabled:opacity-40";
const maxZoom = 3;

function PhotoZoom({ photo, rtl, onClose }: { photo: Photo; rtl: boolean; onClose: () => void }) {
  const [zoom, setZoom] = useState(1);
  const viewport = useRef<HTMLElement>(null);
  const anchor = useRef({ x: 0.5, y: 0.5 });
  const ratio = photo.image.width / photo.image.height;
  const percentage = new Intl.NumberFormat(rtl ? "fa" : "en", { style: "percent" }).format(zoom);

  function changeZoom(nextZoom: number) {
    const pane = viewport.current;
    if (pane) {
      anchor.current = {
        x: (pane.scrollLeft + pane.clientWidth / 2) / pane.scrollWidth,
        y: (pane.scrollTop + pane.clientHeight / 2) / pane.scrollHeight,
      };
    }
    setZoom(nextZoom);
  }

  useLayoutEffect(() => {
    const pane = viewport.current;
    if (pane) {
      pane.scrollLeft = pane.scrollWidth * anchor.current.x - pane.clientWidth / 2;
      pane.scrollTop = pane.scrollHeight * anchor.current.y - pane.clientHeight / 2;
    }
  }, [zoom]);

  return (
    <ViewportDialog
      label={photo.alt}
      dir={rtl ? "rtl" : "ltr"}
      className="h-fit max-h-[calc(100dvh-1rem)] w-[calc(100%-1rem)] max-w-6xl overflow-y-auto rounded-xl border border-red-900/35 bg-[#0a0a0a] text-white shadow-2xl sm:w-[calc(100%-2rem)]"
      onClose={onClose}
    >
      <header className="flex items-center justify-between gap-3 p-3 sm:p-4">
        <p className="min-w-0 text-sm leading-6 text-gray-200">{photo.alt}</p>
        <button type="button" className={`${buttonClass} shrink-0 text-sm`} onClick={onClose}>
          {rtl ? "بستن" : "Close"}
        </button>
      </header>

      <figure
        ref={viewport}
        dir="ltr"
        tabIndex={0}
        aria-label={rtl ? "تصویر بزرگ‌شده" : "Enlarged photo"}
        className="m-0 h-[min(68dvh,48rem)] w-full overflow-auto overscroll-contain bg-black [container-type:size] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-red-400"
      >
        <div className="grid min-h-full min-w-full w-max place-items-center">
          <Image
            src={photo.image}
            alt={photo.alt}
            unoptimized
            loading="eager"
            draggable={false}
            className="block h-auto max-w-none"
            style={{ width: `calc(min(100cqw, 100cqh * ${ratio}) * ${zoom})` }}
          />
        </div>
      </figure>

      <div className="flex items-center justify-center gap-2 p-3" dir="ltr">
        <button type="button" className={buttonClass} aria-label={rtl ? "کوچک‌نمایی" : "Zoom out"} disabled={zoom === 1} onClick={() => changeZoom(zoom - 0.5)}>−</button>
        <button type="button" className={`${buttonClass} min-w-20 text-sm tabular-nums`} aria-label={rtl ? "بازنشانی زوم" : "Reset zoom"} onClick={() => changeZoom(1)}>{percentage}</button>
        <button type="button" className={buttonClass} aria-label={rtl ? "بزرگ‌نمایی بیشتر" : "Zoom in"} disabled={zoom === maxZoom} onClick={() => changeZoom(zoom + 0.5)}>+</button>
      </div>
    </ViewportDialog>
  );
}

export default function KatoriPhotoStrip({ photos, rtl, dir }: { photos: readonly Photo[]; rtl: boolean; dir?: "ltr" | "rtl" }) {
  const [active, setActive] = useState<Photo | null>(null);

  return (
    <>
      <ul dir={dir} className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {photos.map((photo) => (
          <li key={photo.image.src}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={rtl ? `بزرگ‌نمایی عکس، ${photo.alt}` : `Enlarge photo: ${photo.alt}`}
              onClick={() => setActive(photo)}
              className="group relative block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl border border-red-900/35 bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
            >
              <Image
                src={photo.image}
                alt={photo.alt}
                fill
                sizes="(min-width: 896px) 248px, (min-width: 640px) 28vw, 88vw"
                className="object-contain"
              />
              <span aria-hidden="true" className="absolute bottom-2 end-2 grid size-8 place-items-center rounded-full bg-black/75 text-white group-hover:bg-black">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4">
                  <circle cx="10.5" cy="10.5" r="6.5" />
                  <path d="m16 16 4 4M7.5 10.5h6M10.5 7.5v6" strokeLinecap="round" />
                </svg>
              </span>
            </button>
          </li>
        ))}
      </ul>
      {active && <PhotoZoom photo={active} rtl={rtl} onClose={() => setActive(null)} />}
    </>
  );
}
