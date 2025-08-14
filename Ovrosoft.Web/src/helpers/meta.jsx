import { postData } from "./api";
import { baseUrl, imageUrl } from "./constant";

export async function getMeta(url, req, param) {
  let meta = {
    title: "Gotokal - Your Trusted Source",
    description: "Read latest news and articles from Gotokal.",
    keywords: "",
    updatedDate: new Date().toISOString(),
    image: "default-image.jpg",
    imageAlt: "Gotokal featured image",
    locale: "en_US",
    authorName: "Gotokal",
    license: "https://gotokal.com/license",
    publisherLogo: "https://gotokal.com/favicon.ico",
    siteUrl: "https://gotokal.com",
  };

  const response = await postData(url, req);

  if (response.success && response.meta) {
    meta = {
      ...meta,
      ...response.meta,
      keywords: response.meta.keywords || response.meta.keyword || meta.keywords,
      imageAlt: response.meta.imageAlt || response.meta.title || meta.imageAlt,
      locale: response.meta.locale || meta.locale,
      authorName: response.meta.authorName || meta.authorName,
    };
  }


  const fullImageUrl = imageUrl + "780X450/" + meta.image;
  const canonicalUrl = param.url || meta.siteUrl;
  const publishedDate = new Date(meta.updatedDate).toISOString();

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    generator: "Gotokal",
    applicationName: "Gotokal",
    category: "Magazine",
    referrer: "origin-when-cross-origin",
    authors: [{ name: meta.authorName }],
    creator: meta.authorName,
    publisher: "Gotokal",
    verification: {
      google: "OfT36FeskWtOrxqVQyKGgqA-uXdRPy14lN6i8yZD7Mc",
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonicalUrl,
      type: param.type || "website",
      locale: meta.locale,
      siteName: "Gotokal",
      publishedTime: publishedDate,
      authors: [meta.authorName],
      images: [
        {
          url: fullImageUrl,
          width: 780,
          height: 450,
          alt: meta.imageAlt,
        },
        {
          url: fullImageUrl,
          width: 1200,
          height: 630,
          alt: meta.imageAlt,
        },
        {
          url: fullImageUrl,
          width: 1800,
          height: 1600,
          alt: meta.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      url: canonicalUrl,
      creator: "@Gotokal",
      images: [fullImageUrl],
      imageAlt: meta.imageAlt,
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: "/favicon.ico",
      shortcut: "/favicon.ico",
      apple: "/favicon.ico",
    },
    metadataBase: new URL(baseUrl)
  };
}
