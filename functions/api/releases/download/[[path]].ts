/**
 * Release downloads on Cloudflare Pages: the shared handler from
 * `functions/lib/release-download.ts`, with the body handed to the runtime at a
 * declared size.
 *
 * A stream whose length the runtime cannot measure is sent chunked, with any
 * Content-Length removed. MirrorDock's CDN re-chunks its bodies, so the size
 * only exists as the header the handler learned from a HEAD; FixedLengthStream
 * is what turns that header into a real Content-Length for the client. It is a
 * global of this runtime, not a module: there is no `cloudflare:streams` to
 * import, and a Pages deployment that tries to import one is rejected at
 * deploy time. ESA and EdgeOne bundle the core directly and never see this.
 */

import { onRequestGet as coreGet, onRequestHead as coreHead, type DownloadContext } from "../../../lib/release-download";

declare const FixedLengthStream: new (length: number) => { readable: ReadableStream; writable: WritableStream };

function withDeclaredLength(response: Response): Response {
  const length = Number(response.headers.get("Content-Length") ?? NaN);
  if (typeof FixedLengthStream === "undefined" || !response.body || !Number.isSafeInteger(length) || length < 0) {
    return response;
  }
  const { readable, writable } = new FixedLengthStream(length);
  // Not awaited: the response pulls the readable side, which drives the pipe.
  // A body shorter or longer than declared errors the stream, as it should.
  response.body.pipeTo(writable).catch(() => {});
  return new Response(readable, response);
}

export async function onRequestGet(context: DownloadContext): Promise<Response> {
  return withDeclaredLength(await coreGet(context));
}

export async function onRequestHead(context: DownloadContext): Promise<Response> {
  return coreHead(context);
}
