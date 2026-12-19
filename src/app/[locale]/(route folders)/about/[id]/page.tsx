import { articlePresentation } from "@/content/articlePresentation";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { apiFetch } from "../../../../../lib/api";
import { SHIHAN_PROFILE } from "../../../../../content/longformContent";

type Locale = "fa" | "en";
type AboutSection = {
  id: number | string;
  title: string;
  slug?: string | null;
  content?: string | null;
  image?: string | null;
};

function isLocale(value: string): value is Locale {
  return value === "fa" || value === "en";
}

async function getMessages(locale: Locale) {
  const result = locale === "en"
    ? await import("../../../../../messages/en.json")
    : await import("../../../../../messages/fa.json");
  return result.default as any;
}

// The list supplies previews and localized slugs. Only the detail API returns the full text.
const getSection = cache(async (locale: Locale, id: string): Promise<AboutSection | undefined> => {
  const { data } = await apiFetch<{ sections: AboutSection[] }>("/about", locale);
  const sections = Array.isArray(data?.sections) ? data.sections : [];
  const item = sections.find((entry) => String(entry.id) === id);
  if (!item) {
    if (sections.length) return undefined;
    const messages = await getMessages(locale);
    const tabs: AboutSection[] = messages.Section2?.tabs ?? [];
    const tab = tabs.find((entry, index) => String(entry.id ?? index) === id);
    return tab && { ...tab, content: id === "1" ? SHIHAN_PROFILE[locale] : tab.content };
  }

  const presentation = articlePresentation(item, locale);
  if (id === "1") return { id, ...presentation, content: SHIHAN_PROFILE[locale] };

  const detail = item.slug
    ? await apiFetch<AboutSection>(`/about/${encodeURIComponent(item.slug)}`, locale)
    : null;
  const content = String(detail?.data?.id) === id ? detail?.data?.content : null;
  return { id, ...presentation, content: content?.trim() || item.content };
});

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }): Promise<Metadata> {
  const { locale: rawLocale, id } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fa";
  const section = await getSection(locale, id);
  return section ? { title: `${section.title} | ${locale === "fa" ? "درباره ما" : "About us"}` } : {};
}

export default async function AboutSectionPage({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale: rawLocale, id } = await params;
  const locale: Locale = isLocale(rawLocale) ? rawLocale : "fa";
  const isRtl = locale === "fa";
  const section = await getSection(locale, id);
  if (!section) notFound();

  return (
    <div className="relative min-h-screen bg-[#050505] py-20 md:py-28" dir={isRtl ? "rtl" : "ltr"}>
      <div className="fixed inset-0 pointer-events-none bg-cover bg-center opacity-30" style={{ backgroundImage: "url('/about_bg-clean.webp')" }} />
      <main className="relative z-10 mx-auto w-full max-w-4xl px-4">
        <Link href={`/${locale}`} className="mb-8 inline-flex items-center gap-2 rounded-lg border border-red-900/50 bg-black/60 px-4 py-2 text-sm text-red-300 hover:bg-red-950/50">
          {isRtl ? "بازگشت به صفحه اصلی" : "Back to home"}
        </Link>
        <article className="overflow-hidden rounded-3xl border border-red-900/30 bg-[#0a0a0a]/90 shadow-[0_0_70px_-20px_rgba(0,0,0,0.9)]">
          {section.image ? <img src={section.image} alt={section.title} className="h-64 w-full object-cover opacity-80" /> : null}
          <div className="p-7 md:p-12">
            <div className="mb-6 flex items-center gap-4">
              <h1 className="text-3xl font-bold leading-relaxed text-red-100 md:text-5xl">{section.title}</h1>
            </div>
            <p className="whitespace-pre-line text-base leading-loose text-gray-300 md:text-lg">
              {section.content || (isRtl ? "متن کامل بارگیری نشد. لطفاً صفحه را دوباره بارگذاری کنید." : "The full text could not be loaded. Please reload this page.")}
            </p>
          </div>
        </article>
      </main>
    </div>
  );
}
