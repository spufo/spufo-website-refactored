import { useTranslation } from "react-i18next";

const permissions = ["location", "photos", "camera"];
const localData = [
  "photos",
  "location",
  "device",
  "language",
  "initials",
  "caseLifetime",
  "caseData",
];

function DisclosureList({
  section,
  items,
}: {
  section: string;
  items: string[];
}) {
  const { t } = useTranslation();
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>
          <strong>{t(`appPrivacy.${section}.${item}.title`)}: </strong>
          {t(`appPrivacy.${section}.${item}.description`)}
        </li>
      ))}
    </ul>
  );
}

export default function AppPrivacy() {
  const { t } = useTranslation();
  return (
    <article className="legal-document">
      <h1>{t("appPrivacy.title")}</h1>
      <p>{t("appPrivacy.subtitle")}</p>
      <h2>{t("appPrivacy.permissions.title")}</h2>
      <DisclosureList section="permissions" items={permissions} />
      <h2>{t("appPrivacy.processing.title")}</h2>
      <p>{t("appPrivacy.processing.description")}</p>
      <h3>{t("appPrivacy.localData.title")}</h3>
      <DisclosureList section="localData" items={localData} />
      <h3>{t("appPrivacy.externalData.title")}</h3>
      <p>
        <strong>{t("appPrivacy.externalData.googleMaps.title")}: </strong>
        {t("appPrivacy.externalData.googleMaps.description")}
      </p>
      <h2>{t("appPrivacy.deletion.title")}</h2>
      <p>{t("appPrivacy.deletion.description")}</p>
    </article>
  );
}
