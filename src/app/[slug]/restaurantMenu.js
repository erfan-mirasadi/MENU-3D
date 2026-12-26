import { cache } from "react";
import { SITE_URL } from "@/lib/constants";
import { getCategories } from "@/services/categoryService";
import { getProducts } from "@/services/productService";
import { getRestaurantBySlug } from "@/services/restaurantService";

export const TEMPLATE_COLORS = {
  modern: "#1F1D2B",
  classic: "#FDFBF7",
  minimal: "#FFFFFF",
  immersive: "#0f0f0f",
  "three-d": "#000000",
};

// Cached per request, so the page, its metadata and its viewport share one round of queries.
export const getRestaurantMenu = cache(async (slug) => {
  const restaurant = await getRestaurantBySlug(slug);
  if (!restaurant) return null;

  const [categories, allProducts] = await Promise.all([
    getCategories(restaurant.id),
    getProducts(restaurant.id),
  ]);
  const visibleProducts = allProducts.filter(
    (product) => product.is_available !== false,
  );

  return {
    restaurant,
    visibleProducts,
    categories: categories.map((category) => ({
      ...category,
      products: visibleProducts.filter(
        (product) => product.category_id === category.id,
      ),
    })),
  };
});

const localize = (text, lang) =>
  text && typeof text === "object"
    ? text[lang] || Object.values(text)[0]
    : text || undefined;

export async function getRestaurantViewport(slug) {
  const menu = await getRestaurantMenu(slug);
  return menu
    ? { themeColor: TEMPLATE_COLORS[menu.restaurant.template_style] }
    : {};
}

export async function getRestaurantMetadata(slug) {
  const menu = await getRestaurantMenu(slug);
  if (!menu) return {};

  const { restaurant, categories, visibleProducts } = menu;
  const dishes = categories
    .flatMap(({ products }) => products)
    .slice(0, 6)
    .map(({ title }) => localize(title, restaurant.default_language));
  const title = `${restaurant.name} | Menu 3D`;
  const description = [`${restaurant.name} menu`, dishes.join(", ")]
    .filter(Boolean)
    .join(": ");
  const url = `/${encodeURIComponent(restaurant.slug)}`;

  return {
    title,
    description,
    robots: { index: restaurant.is_active && visibleProducts.length > 0 },
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Menu 3D",
      type: "website",
      images: [restaurant.logo || "/landing/og.jpg"],
    },
  };
}

export function getRestaurantJsonLd({ restaurant, categories }) {
  const lang = restaurant.default_language;

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurant.name,
    url: `${SITE_URL}/${encodeURIComponent(restaurant.slug)}`,
    image: restaurant.logo || undefined,
    hasMenu: {
      "@type": "Menu",
      inLanguage: lang,
      hasMenuSection: categories
        .filter(({ products }) => products.length > 0)
        .map(({ title, products }) => ({
          "@type": "MenuSection",
          name: localize(title, lang),
          hasMenuItem: products.map((product) => ({
            "@type": "MenuItem",
            name: localize(product.title, lang),
            description: localize(product.description, lang),
            image: product.image_url || undefined,
            offers: {
              "@type": "Offer",
              price: product.price,
              priceCurrency: "TRY",
            },
          })),
        })),
    },
  };
}
