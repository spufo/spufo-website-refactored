import { ArrowUpRight, Play } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useTwojoCopy } from "./content";

const articles = [
  {
    id: "featured",
    credit: "SRF Schweizer Radio und Fernsehen",
    date: "2025-02-14",
    image: "srf",
    url: "https://www.srf.ch/play/tv/10-vor-10/video/die-idee-digitale-spurensicherung?urn=urn%3Asrf%3Avideo%3Ac1ddc7ab-205d-40b5-931c-b6d1425b371d",
  },
  {
    id: "news",
    credit: "20 Minuten",
    date: "2024-11-20",
    image: "team_2",
    url: "https://www.20min.ch/story/spufo-app-schweizer-innovation-in-der-spurensicherung-103223322",
  },
  {
    id: "campus",
    credit: "Hochschule Luzern",
    date: "2024-10-08",
    image: "team",
    url: "https://hub.hslu.ch/informatik/neue-tatort-app-sichert-fingerabdruecke-fuer-die-polizei/",
  },
] as const;

export default function Blog() {
  const { blog } = useTwojoCopy();
  const { i18n } = useTranslation();
  const locale = i18n.resolvedLanguage;
  const format = useMemo(
    () =>
      new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }),
    [locale],
  );
  return (
    <section className="journal section-wrap" aria-labelledby="journal-heading">
      <div className="journal-heading">
        <h1 id="journal-heading" className="studio-title">
          {blog.title}
        </h1>
        <p>{blog.description}</p>
      </div>
      {articles.map(({ id, url, credit, date, image }) => (
        <article className="journal-story" key={id}>
          <a href={url} target="_blank" rel="noopener noreferrer">
            <img
              src={`/assets/images/${image}.jpg`}
              alt=""
              loading={id === "featured" ? "eager" : "lazy"}
            />
            <div>
              <p className="eyebrow section-label">
                {credit}
                <time dateTime={date}>{format.format(new Date(date))}</time>
              </p>
              <h2>{blog[id].title}</h2>
              <p>{blog[id].body}</p>
              <span className="underlined-link">
                {id === "featured" ? (
                  <>
                    <Play size={16} />
                    {blog.watch}
                  </>
                ) : (
                  blog.read
                )}
                <ArrowUpRight size={17} />
              </span>
            </div>
          </a>
        </article>
      ))}
    </section>
  );
}
