import { onPageSetup } from "./page-lifecycle";
import { observeGoogleAccess } from "./google-access";

onPageSetup((signal) => {
  const page = document.getElementById("lt-calendar");
  if (!page) return;
  const origin = page.dataset.origin!;
  const yearLabel = (year: string) => page.dataset.yearLabel!.replace("{year}", year);
  const subscription = page.querySelector<HTMLInputElement>("#calendar-subscription")!;
  const copyStatus = page.querySelector<HTMLElement>("#calendar-copy-status")!;
  page.querySelector("#calendar-copy")!.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(subscription.value);
      if (!signal.aborted) copyStatus.textContent = page.dataset.copySuccess!;
    } catch {
      if (signal.aborted) return;
      subscription.focus();
      subscription.select();
      copyStatus.textContent = page.dataset.copyFailure!;
    }
  }, { signal });

  const previewFrame = page.querySelector<HTMLElement>("#calendar-preview-frame")!;
  let embeddedFrame: HTMLIFrameElement | undefined;
  observeGoogleAccess(signal, (available) => {
    if (signal.aborted) return;
    if (!available) {
      embeddedFrame?.remove();
      embeddedFrame = undefined;
      return;
    }
    if (!embeddedFrame) {
      const frame = document.createElement("iframe");
      frame.src = previewFrame.dataset.embedUrl!;
      frame.title = previewFrame.dataset.frameTitle!;
      frame.loading = "lazy";
      frame.className = "mt-3 w-full rounded-control";
      frame.style.height = "70vh";
      frame.style.minHeight = "420px";
      frame.style.maxHeight = "700px";
      frame.style.border = "0";
      previewFrame.appendChild(frame);
      embeddedFrame = frame;
    }
  });

  const status = page.querySelector<HTMLElement>("#calendar-years-status")!;
  const retry = page.querySelector<HTMLButtonElement>("#calendar-retry")!;
  const content = page.querySelector<HTMLElement>("#calendar-years-content")!;
  const yearSelect = page.querySelector<HTMLSelectElement>("#calendar-year")!;
  const yearDownload = page.querySelector<HTMLAnchorElement>("#calendar-year-download")!;
  const start = page.querySelector<HTMLSelectElement>("#calendar-start")!;
  const end = page.querySelector<HTMLSelectElement>("#calendar-end")!;
  const range = page.querySelector<HTMLAnchorElement>("#calendar-range")!;

  function updateYear() {
    yearDownload.href = `${origin}/${yearSelect.value}.ics`;
    yearDownload.setAttribute("aria-label", `${yearDownload.textContent!.trim()} · ${yearLabel(yearSelect.value)} · ICS`);
  }
  yearSelect.addEventListener("change", updateYear, { signal });

  page.querySelectorAll<HTMLElement>("[data-calendar-gallery]").forEach((gallery) => {
    const slides = Array.from(gallery.querySelectorAll<HTMLAnchorElement>("[data-calendar-slide]"));
    const previous = gallery.querySelector<HTMLButtonElement>("[data-calendar-prev]");
    const next = gallery.querySelector<HTMLButtonElement>("[data-calendar-next]");
    const counter = gallery.querySelector<HTMLElement>("[data-calendar-counter]");
    let index = 0;
    function show(selected: number) {
      index = selected;
      slides.forEach((slide, i) => { slide.hidden = i !== index; });
      previous!.disabled = index === 0;
      next!.disabled = index === slides.length - 1;
      counter!.textContent = `${index + 1} / ${slides.length}`;
    }
    previous?.addEventListener("click", () => show(index - 1), { signal });
    next?.addEventListener("click", () => show(index + 1), { signal });
  });

  function updateRange() {
    // The API includes whole academic years: y1 >= start and y2 <= end.
    for (const option of Array.from(end.options)) {
      option.disabled = Number(option.value) <= Number(start.value);
    }
    if (Number(end.value) <= Number(start.value)) {
      end.value = String(Number(start.value) + 1);
    }
    range.href = `${origin}/api/${start.value}-${end.value}.ics`;
  }
  start.addEventListener("change", updateRange, { signal });
  end.addEventListener("change", updateRange, { signal });

  async function loadYears() {
    retry.hidden = true;
    status.textContent = page.dataset.loading!;
    try {
      const response = await fetch(`${origin}/years.json`, { signal, credentials: "omit" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data.years) || data.years.length === 0 ||
        !data.years.every((year: unknown) => typeof year === "string" &&
          /^\d{4}-\d{4}$/.test(year) && Number(year.slice(5)) === Number(year.slice(0, 4)) + 1)) {
        throw new Error("Invalid calendar years");
      }
      if (signal.aborted) return;
      const years = Array.from(new Set<string>(data.years)).sort();
      yearSelect.textContent = "";
      for (const year of years.slice().reverse()) {
        yearSelect.add(new Option(yearLabel(year), year));
      }
      updateYear();
      start.textContent = "";
      end.textContent = "";
      for (const year of years) {
        start.add(new Option(yearLabel(year), year.slice(0, 4)));
        end.add(new Option(yearLabel(year), year.slice(5)));
      }
      end.selectedIndex = end.options.length - 1;
      updateRange();
      status.textContent = "";
      content.hidden = false;
    } catch {
      if (signal.aborted) return;
      status.textContent = page.dataset.loadError!;
      retry.hidden = false;
    }
  }
  retry.addEventListener("click", loadYears, { signal });
  void loadYears();
  return () => embeddedFrame?.remove();
});
