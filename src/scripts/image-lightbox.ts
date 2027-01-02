import { setupImageLightbox } from "@closedwhu/luotopia-webkit/marketing";
import { onPageSetup } from "./page-lifecycle";

onPageSetup((signal) => {
  document.querySelectorAll<HTMLDialogElement>("[data-shot-dialog]").forEach((dialog) => {
    setupImageLightbox(dialog, signal);
  });
});
