"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import type { GalleryItem } from "@/types/api";
import SafeImg from "./SafeImg";
import ViewportDialog from "./ViewportDialog";

type AlbumImage = {
  image: string | null;
  alt?: string | null;
  title?: string | null;
};

const buttonClass = "min-h-10 rounded-lg border border-white/15 bg-white/5 px-3 text-sm text-white transition hover:bg-white/10 disabled:opacity-35";

export default function GalleryLightbox({
  item,
  locale,
  onClose,
  onPreviousAlbum,
  onNextAlbum,
}: {
  item: GalleryItem;
  locale: "fa" | "en";
  onClose: () => void;
  onPreviousAlbum?: () => void;
  onNextAlbum?: () => void;
}) {
  const [images, setImages] = useState<AlbumImage[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [index, setIndex] = useState(0);
  const fa = locale === "fa";
  const title = item.title || (fa ? "آلبوم گالری" : "Gallery album");

  useEffect(() => {
    if (!item.slug) return;
    let active = true;
    apiFetch<{ images: AlbumImage[] }>(`/gallery/${encodeURIComponent(item.slug)}`, locale).then(({ data }) => {
      if (!active) return;
      if (Array.isArray(data?.images)) setImages(data.images);
      else setFailed(true);
    });
    return () => { active = false; };
  }, [item.slug, locale]);

  const photos: { src: string; alt: string }[] = [];
  const cover = item.image || item.thumbnail;
  if (cover) photos.push({ src: cover, alt: title });
  const seen = new Set(cover ? [cover] : []);
  for (const photo of images ?? []) {
    if (!photo.image || seen.has(photo.image)) continue;
    photos.push({ src: photo.image, alt: photo.alt || photo.title || title });
    seen.add(photo.image);
  }
  const current = photos[index];
  const loading = Boolean(item.slug && images === null && !failed);

  return (
    <ViewportDialog
      label={title}
      dir={fa ? "rtl" : "ltr"}
      className="h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-xl border border-red-900/35 bg-[#0a0a0a] text-white shadow-2xl"
      onClose={onClose}
    >
      <div>
        <div className="flex items-start justify-between gap-3 p-4">
          <div className="min-w-0">
            <h3 className="break-words text-lg font-bold">{title}</h3>
            {item.description && <p className="mt-1 text-sm text-gray-400">{item.description}</p>}
          </div>
          <button type="button" className={buttonClass} onClick={onClose}>{fa ? "بستن" : "Close"}</button>
        </div>

        <div className="flex min-h-40 w-full items-center justify-center bg-black">
          <SafeImg
            src={current?.src}
            alt={current?.alt || title}
            className="max-h-[65dvh] w-full object-contain"
          />
        </div>

        {loading && <p className="p-3 text-center text-sm text-gray-300" role="status">{fa ? "در حال دریافت عکس‌های آلبوم…" : "Loading album photos…"}</p>}
        {failed && <p className="p-3 text-center text-sm text-gray-300" role="status">{fa ? "عکس‌های داخل آلبوم بارگیری نشدند. آلبوم را دوباره باز کنید." : "Album photos could not load. Reopen the album to try again."}</p>}

        {photos.length > 1 && (
          <div className="flex items-center justify-center gap-2 p-3 sm:gap-4">
            <button type="button" className={buttonClass} disabled={index === 0} onClick={() => setIndex(index - 1)}>
              {fa ? "عکس قبلی" : "Previous photo"}
            </button>
            <select
              aria-label={fa ? "شمارهٔ عکس" : "Photo number"}
              dir="ltr"
              value={index}
              onChange={(event) => setIndex(Number(event.target.value))}
              className="min-h-10 rounded-lg border border-white/15 bg-neutral-900 px-2 text-sm tabular-nums text-white"
            >
              {photos.map((photo, i) => <option key={photo.src} value={i}>{i + 1} / {photos.length}</option>)}
            </select>
            <button type="button" className={buttonClass} disabled={index === photos.length - 1} onClick={() => setIndex(index + 1)}>
              {fa ? "عکس بعدی" : "Next photo"}
            </button>
          </div>
        )}

        {(onPreviousAlbum || onNextAlbum) && (
          <div className="flex flex-wrap justify-between gap-2 border-t border-white/10 px-4 py-2">
            <button type="button" className={buttonClass} disabled={!onPreviousAlbum} onClick={onPreviousAlbum}>{fa ? "آلبوم قبلی" : "Previous album"}</button>
            <button type="button" className={buttonClass} disabled={!onNextAlbum} onClick={onNextAlbum}>{fa ? "آلبوم بعدی" : "Next album"}</button>
          </div>
        )}
      </div>
    </ViewportDialog>
  );
}
