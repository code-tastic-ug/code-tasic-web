import Head from "next/head";
import { useTranslation } from "react-i18next";
import { SITE } from "@/lib/site";

export default function SiteHead({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  const { t } = useTranslation();
  const pageTitle = title ?? t("meta.title");
  const pageDescription = description ?? t("meta.description");

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDescription} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDescription} />
      <meta property="og:image" content={`${SITE.url}/api/og`} />
      <meta property="og:url" content={SITE.url} />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
}
