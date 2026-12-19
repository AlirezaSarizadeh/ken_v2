import { articlePresentation } from "@/content/articlePresentation";
import { apiFetch } from "@/lib/api";
import { getBlogPosts } from "./blogApi";

export type AboutSection = {
  id: number | string;
  key?: string;
  title: string;
  slug?: string | null;
  short_description?: string | null;
  content?: string | null;
  image?: string | null;
};

// About and Blog use different IDs and localized slugs for the same articles.
const blogIdBySection = new Map([
  [1, 7], // Founder
  [2, 4], // Training and advancement
  [3, 3], // History
  [4, 2], // Modern Kenjutsu
  [5, 1], // Ethical charter
  [6, 6], // Our path
]);

export async function getAboutSections(locale: string) {
  const [about, posts] = await Promise.all([
    apiFetch<{ sections: AboutSection[] }>("/about", locale),
    getBlogPosts(locale),
  ]);
  if (!Array.isArray(about.data?.sections)) return about;

  const sections = about.data.sections.map((section) => {
    const blogId = blogIdBySection.get(Number(section.id));
    const post = posts.find((article) => article.id === blogId);
    const fallback = articlePresentation(section, locale);
    return {
      ...section,
      title: post?.title || fallback.title,
      image: post?.image || fallback.image,
    };
  });
  return { data: { sections }, error: null };
}
