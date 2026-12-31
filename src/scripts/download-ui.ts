/** Keep the native download and its streaming progress. Browsers don't expose
 * a download-start event to the page, so allow a retry after a short delay. */
export function setupDownloadFeedback(root: HTMLElement, label: string, signal: AbortSignal) {
  const pending = new Map<string, number>();

  function syncLinks() {
    for (const link of root.querySelectorAll<HTMLAnchorElement>('a[download]')) {
      const status = link.querySelector('.lt-download-pending');
      if (pending.has(link.href)) {
        if (status) continue;
        const indicator = document.createElement('span');
        indicator.className = 'lt-download-pending text-label-medium';
        indicator.setAttribute('role', 'status');
        link.setAttribute('aria-disabled', 'true');
        link.setAttribute('aria-busy', 'true');
        link.prepend(indicator);
        indicator.textContent = label;
      } else if (status) {
        status.remove();
        link.removeAttribute('aria-disabled');
        link.removeAttribute('aria-busy');
      }
    }
  }

  // Architecture and release selectors can replace the links during a request.
  const observer = new MutationObserver(syncLinks);
  function activate(event: MouseEvent) {
    const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[download]');
    if (!link || event.defaultPrevented || event.button > 1) return;
    const url = link.href;
    if (pending.has(url)) {
      event.preventDefault();
      return;
    }
    pending.set(url, window.setTimeout(() => {
      pending.delete(url);
      if (!pending.size) observer.disconnect();
      syncLinks();
    }, 10_000));
    syncLinks();
    observer.observe(root, { childList: true, subtree: true });
  }
  root.addEventListener('click', activate, { signal });
  root.addEventListener('auxclick', activate, { signal });
  signal.addEventListener('abort', () => {
    observer.disconnect();
    pending.forEach(timer => window.clearTimeout(timer));
    pending.clear();
    syncLinks();
  }, { once: true });
}

export function escapeHtml(value: string): string {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function formatSize(bytes: number): string {
  if (!bytes && bytes !== 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function formatDate(iso: string, locale: string): string {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleDateString(locale || undefined, { year: "numeric", month: "short", day: "numeric" });
  } catch {
    return iso.slice(0, 10);
  }
}

export function releaseBadgeHtml(text: string, prerelease: boolean): string {
  return `<span class="inline-block px-2.5 py-0.5 rounded-sm text-label-medium ${prerelease ? "bg-error-container text-on-error-container" : "bg-primary-container text-on-primary-container"}">${escapeHtml(text)}</span>`;
}

export function fillTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{([a-zA-Z][a-zA-Z0-9]*)\}/g, (match, name: string) =>
    Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match);
}
