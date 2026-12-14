/** Serve only versioned promo files from the site's existing R2 binding. */
type R2Object = { size: number; httpEtag: string };
type R2ObjectBody = R2Object & { body: ReadableStream };
type Bucket = {
  head(key: string): Promise<R2Object | null>;
  get(key: string, options?: { range: { offset: number; length: number } }): Promise<R2ObjectBody | null>;
};
type Context = {
  request: Request;
  params: { path?: string | string[] };
  env?: { HOT_UPDATE_R2?: Bucket };
};

const FILE_TYPES = {
  "video.mp4": "video/mp4",
  "cover.webp": "image/webp",
  "captions.vtt": "text/vtt; charset=utf-8",
} as const;
const PATH = /^(v\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?|promo-\d+)\/(video\.mp4|cover\.webp|captions\.vtt)$/;
const CACHE_CONTROL = "public, max-age=31536000, immutable";

function notFound(): Response {
  return new Response("Not found", { status: 404, headers: { "Cache-Control": "no-store" } });
}

export async function onRequestGet({ request, params, env }: Context): Promise<Response> {
  const path = Array.isArray(params.path) ? params.path.join("/") : (params.path ?? "");
  const match = PATH.exec(path);
  const bucket = env?.HOT_UPDATE_R2;
  if (!match || !bucket) return notFound();

  const type = FILE_TYPES[match[2] as keyof typeof FILE_TYPES];
  const key = `media/promo/${path}`;
  const head = request.method === "HEAD";
  const range = !head && type === "video/mp4" && /^bytes=(\d*)-(\d*)$/i.exec(request.headers.get("Range") ?? "");
  const requestedRange = range && (range[1] || range[2]) ? range : null;
  const conditional = request.headers.get("If-None-Match");
  const metadata = head || requestedRange || conditional ? await bucket.head(key) : await bucket.get(key);
  if (!metadata) return notFound();

  const headers = new Headers({
    "Content-Type": type,
    "Cache-Control": CACHE_CONTROL,
    "Content-Length": String(metadata.size),
    ETag: metadata.httpEtag,
    "Access-Control-Allow-Origin": "*",
    "X-Content-Type-Options": "nosniff",
  });
  if (type === "video/mp4") headers.set("Accept-Ranges", "bytes");
  if (conditional?.split(",").some((tag) => tag.trim() === "*" || tag.trim().replace(/^W\//, "") === metadata.httpEtag)) {
    headers.delete("Content-Length");
    return new Response(null, { status: 304, headers });
  }
  if (head) return new Response(null, { headers });

  const ifRange = request.headers.get("If-Range");
  if (requestedRange && (!ifRange || ifRange === metadata.httpEtag)) {
    const [, first, last] = requestedRange;
    const start = first ? Number(first) : Math.max(metadata.size - Number(last), 0);
    const end = first && last ? Math.min(Number(last), metadata.size - 1) : metadata.size - 1;
    if (!Number.isSafeInteger(start) || start >= metadata.size || start > end) {
      return new Response(null, { status: 416, headers: {
        "Accept-Ranges": "bytes",
        "Cache-Control": "no-store",
        "Content-Range": `bytes */${metadata.size}`,
      } });
    }
    const length = end - start + 1;
    const object = await bucket.get(key, { range: { offset: start, length } });
    if (!object) return notFound();
    headers.set("Content-Range", `bytes ${start}-${end}/${metadata.size}`);
    headers.set("Content-Length", String(length));
    return new Response(object.body, { status: 206, headers });
  }

  const object = "body" in metadata ? metadata as R2ObjectBody : await bucket.get(key);
  return object ? new Response(object.body, { headers }) : notFound();
}

export const onRequestHead = onRequestGet;
