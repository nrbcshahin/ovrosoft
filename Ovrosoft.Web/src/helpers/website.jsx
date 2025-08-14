// components/JsonLdWebsite.tsx
export default function JsonLdWebsite() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://gotokal.com",
    "name": "Gotokal",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://gotokal.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
