import type { ThemeRegistration } from "shiki";
import { shikiThemes } from "../config/shiki-themes.mjs";

export const commandThemes: { light: ThemeRegistration; dark: ThemeRegistration } = shikiThemes;
