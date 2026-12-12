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

export function getEnquiry(
  { contact, handover }: ExperienceCopy,
  interest: string | null,
) {
  switch (interest) {
    case "demo":
      return {
        title: contact.demoTitle,
        body: contact.demoBody,
        subject: "SPUFO — Demo request",
      };
    case "integration":
      return {
        title: handover.link,
        body: contact.integrationBody,
        subject: "SPUFO — Integration enquiry",
      };
    default:
      return {
        title: contact.title,
        body: contact.body,
        subject: "SPUFO — Website enquiry",
      };
  }
}

export type Enquiry = ReturnType<typeof getEnquiry>;

export const sections = [
  "overview",
  "field",
  "security",
  "integrations",
  "partnership",
  "faq",
] as const;
