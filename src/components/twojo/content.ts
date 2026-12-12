import { useTranslation } from "react-i18next";
import de from "./content/de.json";
import en from "./content/en.json";
import fr from "./content/fr.json";
import it from "./content/it.json";

const translations: Record<string, typeof en> = { de, en, fr, it };
export function useTwojoCopy() {
  const { i18n } = useTranslation();
  return translations[i18n.resolvedLanguage?.split("-")[0] ?? "en"] ?? en;
}
