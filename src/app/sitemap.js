import { LANDING_LANGS, SITE_URL } from "@/lib/constants";
import { getPublishedRestaurantSlugs } from "@/services/restaurantService";

export const revalidate = 86400;

export default async function sitemap() {
  const languages = Object.fromEntries(
    LANDING_LANGS.map((lang) => [lang, `${SITE_URL}/${lang}`]),
  );
  languages["x-default"] = languages.en;

  const slugs = await getPublishedRestaurantSlugs();

  return [
    ...LANDING_LANGS.map((lang) => ({
      url: languages[lang],
      alternates: { languages },
    })),
    ...slugs.map((slug) => ({ url: `${SITE_URL}/${encodeURIComponent(slug)}` })),
  ];
}
