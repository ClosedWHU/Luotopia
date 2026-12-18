import type { APIRoute, GetStaticPaths } from "astro";
import { pathOf, urlOfSlug } from "../../../../config/docs/navigation";
import { docsPaths } from "../../../../config/docs/paths";

export const getStaticPaths: GetStaticPaths = docsPaths;

export const GET: APIRoute = ({ props, site }) => {
  const { entry } = props;
  const source = new URL(urlOfSlug(pathOf(entry)), site);
  return new Response(`# ${entry.data.title}\n\nSource: ${source}\n\n${entry.body ?? ""}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
