import { notFound } from "next/navigation";
import ClientWrapper from "./ClientWrapper.jsx";
import {
  getRestaurantMenu,
  getRestaurantMetadata,
  getRestaurantViewport,
} from "../restaurantMenu";
import { LanguageProvider } from "@/context/LanguageContext.jsx";

export async function generateViewport({ params }) {
  const { slug } = await params;
  return getRestaurantViewport(decodeURIComponent(slug));
}

// A table link places orders for that table, so only the guest menu at /[slug] belongs in search.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const metadata = await getRestaurantMetadata(decodeURIComponent(slug));
  return { ...metadata, alternates: undefined, robots: { index: false } };
}

export default async function Page({ params }) {
  const { slug, table_id } = await params;
  const menu = await getRestaurantMenu(decodeURIComponent(slug));
  if (!menu) notFound();

  return (
    <LanguageProvider
      dbSettings={{
        supported_languages: menu.restaurant.supported_languages,
        default_language: menu.restaurant.default_language,
      }}
    >
      <ClientWrapper
        restaurant={menu.restaurant}
        categories={menu.categories}
        tableId={decodeURIComponent(table_id)}
        featuredProducts={menu.visibleProducts}
      />
    </LanguageProvider>
  );
}
