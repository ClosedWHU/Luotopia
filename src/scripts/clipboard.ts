// execCommand also serves embedded browsers without the Clipboard API.
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const area = document.createElement("textarea");
    const focused = document.activeElement;
    area.value = text;
    area.readOnly = true;
    area.style.position = "fixed";
    area.style.top = "-1000px";
    document.body.appendChild(area);
    try {
      area.select();
      return document.execCommand("copy");
    } finally {
      area.remove();
      if (focused instanceof HTMLElement) focused.focus();
    }
  } catch {
    return false;
  }
}
