import { postData } from "@/helpers/api";
import { baseUrl } from "@/helpers/constant";

export async function GET() {
  try {
    // Fetch data
    const data = await postData("layout/sitemap");

    if (!data || typeof data !== "object") {
      throw new Error("Invalid API response: expected an object");
    }

    // Destructure with safe defaults
    const {
      menus = [],
      categories = [],
      authors = [],
      posts = [],
      topics = [],
    } = data;

    // Helper: join URL parts safely
    const joinUrl = (...parts) =>
      parts
        .filter(Boolean)
        .map((part, i) => {
          const safePart = String(part || "");
          return i === 0
            ? safePart.trim().replace(/\/+$/, "")
            : safePart.trim().replace(/^\/+|\/+$/g, "");
        })
        .join("/");

    // Helper: format date for sitemap (fallback to now)
    const formatDate = (dateString) => {
      const date = new Date(dateString);
      if (isNaN(date)) return new Date().toISOString().split(".")[0] + "+00:00";
      return date.toISOString().split(".")[0] + "+00:00";
    };

    // Helper: format a single sitemap entry
    const formatUrl = (
      url,
      lastmod,
      changefreq = "daily",
      priority = 0.8
    ) => `
  <url>
    <loc>${url}</loc>
    <lastmod>${formatDate(lastmod)}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;

    const now = new Date();
    const urls = [];

    // Homepage
    urls.push(formatUrl(baseUrl, now, "daily", 1.0));

    // Menus
    menus.forEach((menu) => {
      if (menu?.url) {
        urls.push(formatUrl(joinUrl(baseUrl, menu.url), menu.meta?.updatedDate || now));
      }
    });

    // Categories
    categories.forEach((cat) => {
      if (cat?.url && cat?.menu?.url) {
        urls.push(formatUrl(joinUrl(baseUrl, cat.menu.url, cat.url), cat.meta?.updatedDate || now));
      }
    });

    // Authors
    authors.forEach((author) => {
      if (author?.url) {
        urls.push(formatUrl(joinUrl(baseUrl, "author", author.url), author.meta?.updatedDate || now));
      }
    });

    // Posts
    posts.forEach((post) => {
      if (post?.url && post?.category?.menu?.url && post?.category?.url) {
        urls.push(formatUrl(
          joinUrl(baseUrl, post.category.menu.url, post.category.url, post.url),
          post.meta?.updatedDate || now
        ));
      }
    });

    // Topics
    topics.forEach((topic) => {
      if (topic?.url) {
        urls.push(formatUrl(joinUrl(baseUrl, "topic", topic.url), topic.meta?.updatedDate || now));
      }
    });

    // Final XML
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${urls.join("")}
</urlset>`;

    return new Response(xml, {
      headers: {
        "Content-Type": "application/xml",
      },
    });

  } catch (error) {
    console.error("Sitemap generation failed:", error);

    return new Response("Sitemap generation failed", {
      status: 500,
      headers: { "Content-Type": "text/plain" },
    });
  }
}
