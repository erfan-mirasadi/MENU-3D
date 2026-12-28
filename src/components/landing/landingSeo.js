import { LANDING_LANGS, SITE_URL } from "@/lib/constants";

const META = {
  en: {
    ogLocale: "en_US",
    title: "3D QR Menu for Restaurants & Cafés | Menu 3D",
    description:
      "A digital QR menu with real 3D scans of your dishes. Guests see them on their own table and order by phone. Waiter, kitchen and till know instantly.",
  },
  tr: {
    ogLocale: "tr_TR",
    title: "Restoran ve Kafeler için 3D QR Menü | Menu 3D",
    description:
      "Yemekleri gerçek 3D taramalarla gösteren dijital QR menü. Misafir yemeği masasında görür, telefonundan sipariş verir; garson, mutfak ve kasa anında görür.",
  },
  fa: {
    ogLocale: "fa_IR",
    title: "منوی QR سه‌بعدی برای رستوران و کافه | Menu 3D",
    description:
      "منوی دیجیتال با QR کد و اسکن سه‌بعدی واقعی غذاها. مشتری غذا را روی میز خودش می‌بیند و با گوشی سفارش می‌دهد؛ گارسون، آشپزخانه و صندوق همان لحظه خبردار می‌شوند.",
  },
  ar: {
    ogLocale: "ar_AE",
    title: "قائمة طعام QR ثلاثية الأبعاد للمطاعم والمقاهي | Menu 3D",
    description:
      "قائمة رقمية عبر رمز QR بمسح ثلاثي الأبعاد حقيقي للأطباق. يرى الضيف الطبق على طاولته ويطلبه من هاتفه، فيصل الطلب فوراً إلى النادل والمطبخ والصندوق.",
  },
  de: {
    ogLocale: "de_DE",
    title: "3D-QR-Speisekarte für Restaurants & Cafés | Menu 3D",
    description:
      "Digitale QR-Speisekarte mit echten 3D-Scans der Gerichte. Gäste sehen sie auf dem eigenen Tisch und bestellen per Handy. Service, Küche und Kasse sehen es sofort.",
  },
  ru: {
    ogLocale: "ru_RU",
    title: "3D QR-меню для ресторанов и кафе | Menu 3D",
    description:
      "Электронное QR-меню с настоящими 3D-сканами блюд. Гость видит блюдо на своём столе и заказывает с телефона, а официант, кухня и касса узнают об этом сразу.",
  },
};

export function getLandingMetadata(lang) {
  const { title, description, ogLocale } = META[lang];

  return {
    title,
    description,
    robots: { "max-image-preview": "large" },
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(LANDING_LANGS.map((code) => [code, `/${code}`])),
        "x-default": "/en",
      },
    },
    openGraph: {
      title,
      description,
      url: `/${lang}`,
      siteName: "Menu 3D",
      locale: ogLocale,
      type: "website",
      images: [{ url: "/landing/og.jpg", width: 1200, height: 630, alt: title }],
    },
  };
}

export function getLandingJsonLd(lang) {
  const organizationId = `${SITE_URL}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "Menu 3D",
        url: SITE_URL,
        logo: `${SITE_URL}/logo-web.png`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+90-507-354-2097",
          contactType: "sales",
          availableLanguage: LANDING_LANGS,
        },
      },
      {
        "@type": "WebSite",
        name: "Menu 3D",
        url: SITE_URL,
        inLanguage: LANDING_LANGS,
        publisher: { "@id": organizationId },
      },
      {
        "@type": "WebPage",
        url: `${SITE_URL}/${lang}`,
        name: META[lang].title,
        inLanguage: lang,
        // Search results crop their thumbnail to a square, which og.jpg would not survive.
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/landing/pizza-square.jpg`,
          width: 1200,
          height: 1200,
        },
      },
      {
        "@type": "SoftwareApplication",
        name: "Menu 3D",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: `${SITE_URL}/${lang}`,
        description: META[lang].description,
        inLanguage: lang,
        image: `${SITE_URL}/landing/og.jpg`,
        publisher: { "@id": organizationId },
      },
    ],
  };
}
