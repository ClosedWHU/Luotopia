/**
 * Country is only an early hint. The Google image probe always has the final
 * say, even if the trace request finishes later. This is a connectivity hint,
 * not proof that every Google service is available.
 */
export function observeGoogleAccess(
  signal: AbortSignal,
  onChange: (available: boolean) => void,
): void {
  if (signal.aborted) return;
  const trace = new AbortController();
  const image = new Image();
  let settled = false;
  let previous = false;

  function publish(available: boolean) {
    if (signal.aborted || previous === available) return;
    previous = available;
    onChange(available);
  }

  function cleanup() {
    window.clearTimeout(traceTimer);
    window.clearTimeout(googleTimer);
    trace.abort();
    image.onload = null;
    image.onerror = null;
    image.removeAttribute("src");
    signal.removeEventListener("abort", cleanup);
  }

  function finish(available: boolean) {
    if (settled || signal.aborted) return;
    settled = true;
    cleanup();
    publish(available);
  }

  const traceTimer = window.setTimeout(() => trace.abort(), 3000);
  const googleTimer = window.setTimeout(() => finish(false), 3500);
  signal.addEventListener("abort", cleanup, { once: true });

  void fetch("/cdn-cgi/trace", { signal: trace.signal, credentials: "omit" })
    .then(async (response) => {
      if (!response.ok) return;
      const match = (await response.text()).match(/^loc=([A-Z]{2})\r?$/m);
      if (!settled && match) publish(match[1] !== "CN" && match[1] !== "XX");
    })
    .catch(() => { /* Keep the default until the Google probe settles. */ });

  image.onload = () => finish(true);
  // A failed image load is ambiguous (blocked, filtered or offline). Wait for
  // the shared deadline; only a successful image can settle the probe early.
  image.onerror = () => {};
  image.src = `https://www.google.com/favicon.ico?connectivity=${Date.now()}`;
}
