import { scenes } from "./scenes";

// This introduction is published both in About and as a blog article.
// The API serves different slugs in each language.
const pathSlugs = new Set(["kaizen-philosophy", "shamshir-va-sonnat", "sword-and-tradition"]);

const covers = new Map([
  ["nazm-sotone-asli-tamrin", "/blog/kenjutsu-history.webp"],
  ["discipline-the-core-of-practice", "/blog/kenjutsu-history.webp"],
  ["ehteram-dar-dojo", "/blog/kenjutsu-training.webp"],
  ["respect-in-the-dojo", "/blog/kenjutsu-training.webp"],
]);

// Only substitute the two known CMS copies. Future uploads should take precedence.
export function articleImage(src?: string | null) {
  if (src?.endsWith("/bhuMZAFDuuJL78GfkGYUKenNaDJwmBxaxqbB6WB4.webp")
    || src?.endsWith("/RapiKesWOnbPSsJTu440ffzCMlL599GXHadA4nC7.webp")) {
    return "/modern-dojo-clean.webp";
  }
  return src || "";
}

export function articlePresentation(
  item: { key?: string; slug?: string | null; title?: string | null; image?: string | null; thumbnail?: string | null },
  locale: string,
) {
  const title = item.title ?? "";
  const image = articleImage(item.image || item.thumbnail) || covers.get(item.slug ?? "") || "";
  if (!pathSlugs.has(item.key ?? "") && !pathSlugs.has(item.slug ?? "")) return { title, image };

  return {
    title: locale === "fa" ? "طریقت ما در مکتب کن‌جوتسو کایزن ریو" : "Our Path in the Kenjutsu Kaizen-Ryu School",
    image: image || scenes.katori,
  };
}
