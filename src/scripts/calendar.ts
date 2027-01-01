import { onPageSetup } from "./page-lifecycle";
import { observeGoogleAccess } from "./google-access";

interface YearOption {
  label: string;
  value: string;
  disabled?: boolean;
}

interface YearPicker {
  readonly value: string;
  setOptions(options: YearOption[], selectedIndex?: number): void;
  setValue(nextValue: string): void;
  setDisabled(predicate: (value: string) => boolean): void;
  close(): void;
}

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

  const pickers: YearPicker[] = [];
  function closeOtherPickers(active?: YearPicker) {
    for (const picker of pickers) {
      if (picker !== active) picker.close();
    }
  }

  function createYearPicker(root: HTMLElement, onChange: () => void): YearPicker {
    const trigger = root.querySelector<HTMLButtonElement>("button.lt-cal-trigger")!;
    const valueEl = root.querySelector<HTMLElement>("[data-cal-value]")!;
    const panel = root.querySelector<HTMLElement>(".lt-cal-panel")!;
    const listbox = root.querySelector<HTMLElement>('[role="listbox"]')!;
    let options: YearOption[] = [];
    let currentValue = "";
    let open = false;

    function enabledButtons(): HTMLButtonElement[] {
      return Array.from(listbox.querySelectorAll<HTMLButtonElement>(".lt-cal-option:not(:disabled)"));
    }

    function syncSelectionDom() {
      const selected = options.find((opt) => opt.value === currentValue) ?? options[0];
      currentValue = selected ? selected.value : "";
      valueEl.textContent = selected ? selected.label : "";
      const buttons = Array.from(listbox.querySelectorAll<HTMLButtonElement>(".lt-cal-option"));
      buttons.forEach((btn) => {
        const isSelected = btn.dataset.value === currentValue;
        btn.setAttribute("aria-selected", String(isSelected));
        const existingTick = btn.querySelector(".lt-cal-tick");
        if (isSelected && !existingTick) {
          const tick = document.createElement("span");
          tick.className = "lt-cal-tick";
          tick.setAttribute("aria-hidden", "true");
          btn.appendChild(tick);
        } else if (!isSelected && existingTick) {
          existingTick.remove();
        }
      });
    }

    function focusOption(btn: HTMLButtonElement | undefined) {
      if (!btn) return;
      btn.focus({ preventScroll: true });
      const top = btn.offsetTop;
      const bottom = top + btn.offsetHeight;
      if (top < listbox.scrollTop) {
        listbox.scrollTop = top;
      } else if (bottom > listbox.scrollTop + listbox.clientHeight) {
        listbox.scrollTop = bottom - listbox.clientHeight;
      }
    }

    function setOpen(nextOpen: boolean, restoreFocus = false) {
      if (open === nextOpen) return;
      if (nextOpen) closeOtherPickers(api);
      open = nextOpen;
      root.dataset.open = String(open);
      trigger.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      if (open) {
        const enabled = enabledButtons();
        const activeBtn = enabled.find((btn) => btn.dataset.value === currentValue) ?? enabled[0];
        focusOption(activeBtn);
      } else if (restoreFocus) {
        trigger.focus({ preventScroll: true });
      }
    }

    function choose(nextValue: string) {
      const changed = nextValue !== currentValue;
      currentValue = nextValue;
      syncSelectionDom();
      setOpen(false, true);
      if (changed) onChange();
    }

    trigger.addEventListener("click", () => {
      if (!options.length) return;
      setOpen(!open);
    }, { signal });

    trigger.addEventListener("keydown", (event) => {
      if (!options.length) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        setOpen(true);
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false, true);
      }
    }, { signal });

    listbox.addEventListener("click", (event) => {
      const btn = (event.target as Element).closest<HTMLButtonElement>(".lt-cal-option");
      if (!btn || btn.disabled) return;
      choose(btn.dataset.value!);
    }, { signal });

    listbox.addEventListener("keydown", (event) => {
      const enabled = enabledButtons();
      if (!enabled.length) return;
      const idx = enabled.indexOf(document.activeElement as HTMLButtonElement);
      if (event.key === "ArrowDown") {
        event.preventDefault();
        focusOption(enabled[(idx + 1) % enabled.length]);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        focusOption(enabled[(idx - 1 + enabled.length) % enabled.length]);
      } else if (event.key === "Home") {
        event.preventDefault();
        focusOption(enabled[0]);
      } else if (event.key === "End") {
        event.preventDefault();
        focusOption(enabled[enabled.length - 1]);
      } else if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false, true);
      } else if (event.key === "Tab") {
        setOpen(false, false);
      }
    }, { signal });

    const api: YearPicker = {
      get value() {
        return currentValue;
      },
      setOptions(nextOptions, selectedIndex = 0) {
        options = nextOptions.slice();
        listbox.textContent = "";
        options.forEach((opt) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.setAttribute("role", "option");
          btn.className = "lt-cal-option state-layer";
          btn.dataset.value = opt.value;
          btn.disabled = Boolean(opt.disabled);
          if (opt.disabled) btn.setAttribute("aria-disabled", "true");
          const labelSpan = document.createElement("span");
          labelSpan.className = "truncate";
          labelSpan.textContent = opt.label;
          btn.appendChild(labelSpan);
          listbox.appendChild(btn);
        });
        const chosen = options[selectedIndex] ?? options[0];
        currentValue = chosen ? chosen.value : "";
        syncSelectionDom();
      },
      setValue(nextValue) {
        if (!options.some((opt) => opt.value === nextValue)) return;
        currentValue = nextValue;
        syncSelectionDom();
      },
      setDisabled(predicate) {
        const buttons = Array.from(listbox.querySelectorAll<HTMLButtonElement>(".lt-cal-option"));
        options.forEach((opt, index) => {
          const disabled = predicate(opt.value);
          opt.disabled = disabled;
          const btn = buttons[index];
          if (btn) {
            btn.disabled = disabled;
            if (disabled) btn.setAttribute("aria-disabled", "true");
            else btn.removeAttribute("aria-disabled");
          }
        });
      },
      close() {
        setOpen(false, false);
      },
    };

    pickers.push(api);
    return api;
  }

  page.querySelectorAll<HTMLElement>("[data-cal-label]").forEach((label) => {
    label.addEventListener("click", () => {
      const target = document.getElementById(label.dataset.calLabel!) as HTMLButtonElement | null;
      target?.focus();
      target?.click();
    }, { signal });
  });

  document.addEventListener("pointerdown", (event) => {
    const target = event.target;
    if (!(target instanceof Node)) return;
    const inside = (target instanceof Element ? target : target.parentElement)?.closest("[data-cal-picker], [data-cal-label]");
    if (!inside) closeOtherPickers();
  }, { signal });

  const status = page.querySelector<HTMLElement>("#calendar-years-status")!;
  const retry = page.querySelector<HTMLButtonElement>("#calendar-retry")!;
  const content = page.querySelector<HTMLElement>("#calendar-years-content")!;
  const yearDownload = page.querySelector<HTMLAnchorElement>("#calendar-year-download")!;
  const range = page.querySelector<HTMLAnchorElement>("#calendar-range")!;

  const yearPicker = createYearPicker(page.querySelector<HTMLElement>('[data-cal-picker="year"]')!, updateYear);
  const startPicker = createYearPicker(page.querySelector<HTMLElement>('[data-cal-picker="start"]')!, updateRange);
  const endPicker = createYearPicker(page.querySelector<HTMLElement>('[data-cal-picker="end"]')!, updateRange);

  content.addEventListener("click", (event) => {
    if ((event.target as Element).closest('[role="tab"]')) closeOtherPickers();
  }, { signal });

  function updateYear() {
    yearDownload.href = `${origin}/${yearPicker.value}.ics`;
    yearDownload.setAttribute("aria-label", `${yearDownload.textContent!.trim()} · ${yearLabel(yearPicker.value)} · ICS`);
  }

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
    const startYear = Number(startPicker.value);
    endPicker.setDisabled((val) => Number(val) <= startYear);
    if (Number(endPicker.value) <= startYear) {
      endPicker.setValue(String(startYear + 1));
    }
    range.href = `${origin}/api/${startPicker.value}-${endPicker.value}.ics`;
  }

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
      yearPicker.setOptions(
        years.slice().reverse().map((year) => ({ label: yearLabel(year), value: year })),
        0,
      );
      updateYear();
      startPicker.setOptions(
        years.map((year) => ({ label: yearLabel(year), value: year.slice(0, 4) })),
        0,
      );
      endPicker.setOptions(
        years.map((year) => ({ label: yearLabel(year), value: year.slice(5) })),
        years.length - 1,
      );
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
  return () => {
    closeOtherPickers();
    embeddedFrame?.remove();
  };
});
