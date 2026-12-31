export function onMediaChange(query: MediaQueryList, refresh: () => void, signal?: AbortSignal) {
  if (typeof query.addEventListener === "function") {
    query.addEventListener("change", refresh, { signal });
  } else {
    query.addListener(refresh);
    signal?.addEventListener("abort", () => query.removeListener(refresh), { once: true });
  }
}
