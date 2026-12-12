import { useTranslation } from "react-i18next";

export default function Impressum() {
  const { t } = useTranslation();
  return (
    <article className="legal-document">
      <h1>{t("impressum.publisher")}</h1>
      <p>{t("impressum.operatedBy")}</p>
      <h2>{t("impressum.companyName")}</h2>
      <address>
        {t("impressum.addressLine1")}
        <br />
        {t("impressum.addressLine2")}
        <br />
        {t("impressum.street")}
        <br />
        {t("impressum.cityCode")}
      </address>
      <p>
        {t("impressum.email")}:{" "}
        <a href="mailto:contact@spufo.ch">contact@spufo.ch</a>
      </p>
      <p>{t("impressum.commercialRegister")}: CHE-461.740.370</p>
    </article>
  );
}
