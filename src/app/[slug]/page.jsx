import { notFound } from "next/navigation";
import ClientWrapper from "./[table_id]/ClientWrapper.jsx";
import {
  getRestaurantJsonLd,
  getRestaurantMenu,
  getRestaurantMetadata,
  getRestaurantViewport,
} from "./restaurantMenu";
import { LanguageProvider } from "@/context/LanguageContext.jsx";
import LandingPage from "@/components/landing/LandingPage";
import {
  getLandingJsonLd,
  getLandingMetadata,
} from "@/components/landing/landingSeo";
import JsonLd from "@/components/shared/JsonLd";
import { LANDING_LANGS } from "@/lib/constants";

const readSlug = async (params) => decodeURIComponent((await params).slug);

export async function generateViewport({ params }) {
  const slug = await readSlug(params);
  return LANDING_LANGS.includes(slug)
    ? { themeColor: "#000000" }
    : getRestaurantViewport(slug);
}

export async function generateMetadata({ params }) {
  const slug = await readSlug(params);
  return LANDING_LANGS.includes(slug)
    ? getLandingMetadata(slug)
    : getRestaurantMetadata(slug);
}

export default async function Page({ params }) {
  const slug = await readSlug(params);

  if (LANDING_LANGS.includes(slug)) {
    return (
      <>
        <JsonLd data={getLandingJsonLd(slug)} />
        <LandingPage lang={slug} />
      </>
    );
  }

  const menu = await getRestaurantMenu(slug);
  if (!menu) notFound();

  return (
    <LanguageProvider
      dbSettings={{
        supported_languages: menu.restaurant.supported_languages,
        default_language: menu.restaurant.default_language,
      }}
    >
      <JsonLd data={getRestaurantJsonLd(menu)} />
      <ClientWrapper
        restaurant={menu.restaurant}
        categories={menu.categories}
        tableId={null}
        featuredProducts={menu.visibleProducts}
        isGuestMode={true}
      />
    </LanguageProvider>
  );
}
