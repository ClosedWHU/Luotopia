import { PUBLISHED_LOCALES } from "../../i18n/locales";
import { routeUrl, useTranslations } from "../../i18n/ui";
import type { CollectionEntry } from "astro:content";
/*
 * The sidebar structure is generated (migrated from the old Docusaurus
 * sidebars*.ts + _category_.json; provenance in the file header). This module
 * turns that structure plus the live collection into render-ready navigation:
 * `autogenerate` directives resolve against the entries' own
 * `sidebar.order` / `sidebar.label` frontmatter, so dropping a file into a
 * leaf directory is all it takes to list it.
 */
// @ts-expect-error -- untyped generated ESM
import { userSidebar, clientSidebar } from "./sidebar.mjs";

export interface DocsLink {
  kind: "link";
  /** Full site slug, e.g. `en/docs/user/accounts`. */
  slug: string;
  label: string;
  url: string;
}
export interface DocsGroup {
  kind: "group";
  label: string;
  items: DocsNavEntry[];
}
export type DocsNavEntry = DocsLink | DocsGroup;

export interface DocsTopic {
  id: string;
  label: string;
  /** Material symbol name (src/components/Icon.astro). */
  icon: string;
  blurb: string;
  url: string;
  structure: unknown[];
}

export function docsTopics(locale: string): DocsTopic[] {
  const t = useTranslations(locale);
  return [
    {
      id: "user",
      label: t("docs.user"),
      icon: "menu_book",
      blurb: t("docs.userBlurb"),
      url: routeUrl(locale, "docsUser"),
      structure: userSidebar,
    },
    {
      id: "client",
      label: t("docs.client"),
      icon: "code",
      blurb: t("docs.clientBlurb"),
      url: routeUrl(locale, "docsClient"),
      structure: clientSidebar,
    },
  ];
}

type DocEntry = CollectionEntry<"docs">;

const locales = new Map(PUBLISHED_LOCALES.map((locale) => [locale.code.toLowerCase(), locale]));

export function docRoute(entry: DocEntry) {
  const [directory, topic, ...parts] = entry.id.split("/");
  const locale = locales.get(directory);
  if (!locale || !["user", "client"].includes(topic)) {
    throw new Error(`Unknown documentation path: ${entry.id}`);
  }
  const slug = [topic, ...parts].join("/");
  return { locale, topic, slug };
}

export function pathOf(entry: DocEntry): string {
  const { locale, slug } = docRoute(entry);
  return [locale.path, "docs", slug].filter(Boolean).join("/");
}

export function urlOfSlug(slug: string): string {
  return "/" + slug + "/";
}

export function markdownUrlOf(entry: DocEntry): string {
  return `${urlOfSlug(pathOf(entry))}index.md`;
}

function linkOf(entry: DocEntry): DocsLink {
  const slug = pathOf(entry);
  return {
    kind: "link",
    slug,
    label: entry.data.sidebar?.label ?? entry.data.title,
    url: urlOfSlug(slug),
  };
}

/**
 * Resolve one topic's generated structure into nav entries.
 * Missing targets (a sidebar string with no matching file) are dropped with a
 * warning — the build should not die on a stale generated list, but the
 * console keeps it visible.
 */
export function resolveTopicNav(topic: DocsTopic, entries: DocEntry[]): DocsNavEntry[] {
  const byPath = new Map<string, DocEntry>();
  for (const entry of entries) {
    byPath.set(docRoute(entry).slug, entry);
  }
  const directChildren = (dir: string): DocEntry[] =>
    entries
      .filter((e) => {
        const p = docRoute(e).slug;
        // The glob loader strips /index, so the overview has the directory ID.
        return p === dir || (p.startsWith(dir + "/") && !p.slice(dir.length + 1).includes("/"));
      })
      .sort(
        (a, b) =>
          (a.data.sidebar?.order ?? 999) - (b.data.sidebar?.order ?? 999) ||
          pathOf(a).localeCompare(pathOf(b)),
      );

  const resolve = (items: unknown[]): DocsNavEntry[] => {
    const out: DocsNavEntry[] = [];
    for (const item of items) {
      if (typeof item === "string") {
        const entry = byPath.get(item.replace(/\/index$/, ""));
        if (entry) out.push(linkOf(entry));
        else console.warn(`[docs-nav] sidebar entry not found: ${item}`);
        continue;
      }
      const record = item as Record<string, unknown>;
      if ("autogenerate" in record) {
        const dir = (record.autogenerate as { directory: string }).directory;
        for (const entry of directChildren(dir)) out.push(linkOf(entry));
        continue;
      }
      if ("items" in record) {
        out.push({
          kind: "group",
          label: String(record.label ?? ""),
          items: resolve(record.items as unknown[]),
        });
        continue;
      }
      console.warn("[docs-nav] unrecognized sidebar item:", JSON.stringify(item));
    }
    return out;
  };

  return resolve(topic.structure);
}

/** Depth-first link order of a resolved nav — the prev/next sequence. */
export function flattenNav(items: DocsNavEntry[]): DocsLink[] {
  const out: DocsLink[] = [];
  for (const item of items) {
    if (item.kind === "link") out.push(item);
    else out.push(...flattenNav(item.items));
  }
  return out;
}
