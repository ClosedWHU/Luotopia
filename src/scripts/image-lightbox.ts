import { setupImageLightbox } from "@closedwhu/luotopia-webkit/marketing";
import type Lenis from "lenis";
import { onPageSetup } from "./page-lifecycle";

onPageSetup((signal) => {
  const getScroll = () => (window as Window & { ltLenis?: Lenis }).ltLenis;
  document.querySelectorAll<HTMLDialogElement>("[data-shot-dialog]").forEach((dialog) => {
    setupImageLightbox(dialog, signal, getScroll);
  });
});
