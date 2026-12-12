import { useEffect } from "react";

interface PageMeta {
  title: string;
  description: string;
  icon: string;
  image: string;
  color: string;
}

export function usePageMeta({
  title,
  description,
  icon,
  image,
  color,
}: PageMeta) {
  useEffect(() => {
    document.title = title;
    const tags: Record<string, string> = {
      title,
      description,
      "theme-color": color,
      "og:title": title,
      "og:description": description,
      "og:image": new URL(image, document.baseURI).href,
      "twitter:title": title,
      "twitter:description": description,
      "twitter:image": new URL(image, document.baseURI).href,
    };
    for (const [key, value] of Object.entries(tags)) {
      const kind = key.includes(":") ? "property" : "name";
      document
        .querySelector(`meta[${kind}="${key}"]`)
        ?.setAttribute("content", value);
    }
    document.querySelector('link[rel="icon"]')?.setAttribute("href", icon);
  }, [title, description, icon, image, color]);
}
