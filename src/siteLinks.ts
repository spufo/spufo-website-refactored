export const siteLinks = {
  spufo: {
    name: "SPUFO",
    home: "/spufo",
    privacy: "/privacy",
    imprint: "/impressum",
    appPrivacy: "/spufo/datenschutz_app",
  },
  twojo: {
    name: "Twojo",
    home: "/twojo",
    privacy: "/twojo/privacy",
    imprint: "/twojo/impressum",
    appPrivacy: null,
  },
} as const;

export type Site = keyof typeof siteLinks;
