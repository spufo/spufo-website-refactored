import { useTranslation } from "react-i18next";
import en from "./content/en.json";
import de from "./content/de.json";
import fr from "./content/fr.json";
import it from "./content/it.json";

export type ExperienceCopy = typeof en;
const translations: Record<string, ExperienceCopy> = { en, de, fr, it };

export function useExperienceCopy(): ExperienceCopy {
  const { i18n } = useTranslation();
  return translations[i18n.resolvedLanguage?.split("-")[0] ?? "en"] ?? en;
}

export const capabilityRoutes = [
  "/spufo/evidence-collection",
  "/spufo/image-editing",
  "/spufo/quality-assessment",
  "/spufo/export",
] as const;
