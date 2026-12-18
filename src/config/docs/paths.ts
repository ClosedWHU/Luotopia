import { getCollection } from "astro:content";
import { PUBLISHED_LOCALES } from "../../i18n/locales";
import { routeKeyForPath } from "../../i18n/routes";
import { docRoute } from "./navigation";

// Both the article and its Markdown endpoint enumerate the same collection.
export async function docsPaths() {
  const entries = await getCollection("docs");
  const ids = new Set(entries.map((entry) => entry.id));
  const slugs = new Set(entries.map((entry) => docRoute(entry).slug));
  for (const slug of slugs) {
    if (!routeKeyForPath(`/docs/${slug}`)) throw new Error(`Unregistered documentation route: ${slug}`);
    for (const locale of PUBLISHED_LOCALES) {
      const id = `${locale.code.toLowerCase()}/${slug}`;
      if (!ids.has(id)) throw new Error(`Missing documentation translation: ${id}`);
    }
  }
  return entries.map((entry) => {
    const { locale, slug } = docRoute(entry);
    return { params: { lang: locale.path || undefined, slug }, props: { entry } };
  });
}
