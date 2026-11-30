import { onPageSetup } from "./page-lifecycle";

onPageSetup((signal) => {
  document.querySelectorAll<HTMLDialogElement>("[data-shot-dialog]").forEach((dialog) => {
    const preview = dialog.querySelector<HTMLImageElement>("[data-shot-preview]")!;
    const body = dialog.querySelector<HTMLElement>(".lt-shot-dialog-body")!;
    const stage = dialog.querySelector<HTMLElement>("[data-shot-stage]")!;
    const title = dialog.querySelector<HTMLElement>("[data-shot-title]")!;
    const zoom = dialog.querySelector<HTMLButtonElement>("[data-shot-zoom]")!;
    type Point = { x: number; y: number };
    type PageScroll = { start(): void; stop(): void; isStopped: boolean };
    let scrollOwner: PageScroll | undefined;
    let resumeScroll = false;
    let locked = false;
    let previousOverflow = "";
    let trigger: HTMLAnchorElement | undefined;
    let scale: number | null = null;
    const pointers = new Map<number, Point>();
    let gestureStart: { distance: number; scale: number; anchor: Point } | null = null;

    function resetPointers() {
      const ids = Array.from(pointers.keys());
      pointers.clear();
      gestureStart = null;
      body.removeAttribute("data-dragging");
      for (const id of ids) {
        if (body.hasPointerCapture(id)) body.releasePointerCapture(id);
      }
    }

    function resize(requested: number | null, anchor?: Point, destination = anchor) {
      if (!dialog.open || !preview.naturalWidth) return;
      const bounds = body.getBoundingClientRect();
      const before = preview.getBoundingClientRect();
      const x = anchor?.x ?? bounds.left + body.clientWidth / 2;
      const y = anchor?.y ?? bounds.top + body.clientHeight / 2;
      const imageX = (x - before.left) / before.width;
      const imageY = (y - before.top) / before.height;
      const fit = Math.min(body.clientWidth / preview.naturalWidth, body.clientHeight / preview.naturalHeight, 1);
      const next = Math.max(fit, Math.min(4, requested ?? fit));
      scale = next > fit + 0.0001 ? next : null;
      const width = preview.naturalWidth * next;
      const height = preview.naturalHeight * next;
      stage.style.width = `${Math.max(body.clientWidth, width)}px`;
      stage.style.height = `${Math.max(body.clientHeight, height)}px`;
      preview.style.width = `${width}px`;
      preview.style.height = `${height}px`;
      dialog.dataset.zoomed = String(scale !== null);
      zoom.setAttribute("aria-pressed", String(scale !== null));
      if (scale !== null && pointers.size) body.setAttribute("data-dragging", "");
      else body.removeAttribute("data-dragging");
      if (scale === null) {
        body.scrollLeft = 0;
        body.scrollTop = 0;
      } else {
        const after = preview.getBoundingClientRect();
        body.scrollLeft += after.left + imageX * width - (destination?.x ?? x);
        body.scrollTop += after.top + imageY * height - (destination?.y ?? y);
      }
    }

    function gesture() {
      const points = Array.from(pointers.values());
      const a = points[0];
      const b = points[1] ?? a;
      return { center: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, distance: Math.hypot(a.x - b.x, a.y - b.y) };
    }
    function captureGesture() {
      gestureStart = null;
      if (!pointers.size || !preview.naturalWidth) return;
      const current = gesture();
      const box = preview.getBoundingClientRect();
      gestureStart = {
        distance: current.distance,
        scale: box.width / preview.naturalWidth,
        anchor: { x: (current.center.x - box.left) / box.width, y: (current.center.y - box.top) / box.height },
      };
    }
    preview.addEventListener("load", () => { resize(null); captureGesture(); }, { signal });
    body.addEventListener("wheel", (event) => {
      event.preventDefault();
      if (!preview.naturalWidth || !event.deltaY) return;
      resetPointers();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? body.clientHeight : 1);
      resize(preview.getBoundingClientRect().width / preview.naturalWidth * Math.exp(-delta * 0.002), { x: event.clientX, y: event.clientY });
    }, { passive: false, signal });
    body.addEventListener("pointerdown", (event) => {
      if (event.button !== 0 || (event.pointerType === "mouse" && scale === null)) return;
      event.preventDefault();
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      body.setPointerCapture(event.pointerId);
      captureGesture();
      if (scale !== null) body.setAttribute("data-dragging", "");
    }, { signal });
    body.addEventListener("pointermove", (event) => {
      if (!pointers.has(event.pointerId)) return;
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      if (!gestureStart) return;
      const current = gesture();
      const box = preview.getBoundingClientRect();
      const start = gestureStart;
      const ratio = start.distance > 0 && current.distance > 0 ? current.distance / start.distance : 1;
      resize(start.scale * ratio, { x: box.left + start.anchor.x * box.width, y: box.top + start.anchor.y * box.height }, current.center);
    }, { signal });
    function releasePointer(event: PointerEvent) {
      if (!pointers.delete(event.pointerId)) return;
      if (!pointers.size) body.removeAttribute("data-dragging");
      if (body.hasPointerCapture(event.pointerId)) body.releasePointerCapture(event.pointerId);
      captureGesture();
    }
    body.addEventListener("pointerup", releasePointer, { signal });
    body.addEventListener("pointercancel", releasePointer, { signal });
    body.addEventListener("lostpointercapture", releasePointer, { signal });

    function unlock() {
      resetPointers();
      if (!locked) return;
      locked = false;
      document.documentElement.style.overflow = previousOverflow;
      if (resumeScroll) scrollOwner?.start();
      scrollOwner = undefined;
    }
    document.querySelectorAll<HTMLAnchorElement>("[data-image-lightbox]").forEach((link) => {
      if (link.dataset.imageLightbox !== dialog.id) return;
      link.addEventListener("click", (event) => {
        if (typeof dialog.showModal !== "function" || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        trigger = link;
        stage.removeAttribute("style");
        preview.removeAttribute("style");
        if (preview.src !== link.href) preview.src = link.href;
        preview.alt = link.closest("figure")?.querySelector("figcaption")?.textContent?.trim() || link.querySelector("img")?.alt || "";
        title.textContent = preview.alt;
        scale = null;
        delete dialog.dataset.zoomed;
        zoom.setAttribute("aria-pressed", "false");
        dialog.showModal();
        resize(null);
        previousOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";
        scrollOwner = (window as unknown as { ltLenis?: PageScroll }).ltLenis;
        resumeScroll = !!scrollOwner && !scrollOwner.isStopped;
        scrollOwner?.stop();
        locked = true;
      }, { signal });
    });
    dialog.querySelector("[data-shot-close]")!.addEventListener("click", () => dialog.close(), { signal });
    dialog.addEventListener("close", () => {
      unlock();
      if (!signal.aborted && trigger?.isConnected) trigger.focus({ preventScroll: true });
      trigger = undefined;
    }, { signal });
    let downOnBackdrop = false;
    dialog.addEventListener("pointerdown", (event) => { downOnBackdrop = event.target === dialog; }, { signal });
    dialog.addEventListener("click", (event) => {
      if (downOnBackdrop && event.target === dialog) dialog.close();
      downOnBackdrop = false;
    }, { signal });
    zoom.addEventListener("click", () => { resetPointers(); resize(scale === null ? 1 : null); }, { signal });
    window.addEventListener("resize", () => { resetPointers(); resize(scale); }, { signal });
    signal.addEventListener("abort", () => {
      if (dialog.open) dialog.close();
      unlock();
    }, { once: true });
  });
});
