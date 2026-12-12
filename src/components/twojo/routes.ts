import { siteLinks } from "../../siteLinks";

export const services = ["mobile", "application", "interactive"] as const;
export type Service = (typeof services)[number];
export const twojoPages = [
  { key: "studio", path: siteLinks.twojo.home },
  { key: "team", path: "/about" },
  { key: "blog", path: "/blog" },
  { key: "project", path: "/twojo/contact" },
  { key: "privacy", path: siteLinks.twojo.privacy },
  { key: "legal", path: siteLinks.twojo.imprint },
  ...services.map((key) => ({ key, path: "/" + key })),
] as const;
export type CompanyPage = (typeof twojoPages)[number]["key"];
