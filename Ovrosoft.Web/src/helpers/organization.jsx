// components/JsonLdOrganization.tsx
export default function JsonLdOrganization() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": "Gotokal",
        "url": "https://gotokal.com",
        "logo": "https://gotokal.com/logo.png",
        "foundingDate": "2023-01-01",
        "founders": [
            { "@type": "Person", "name": "Shahin Khalifa" }
        ],
        "contactPoint": [
            {
                "@type": "ContactPoint",
                "telephone": "+8801711519594",
                "contactType": "customer support",
                "areaServed": "BD",
                "availableLanguage": ["English", "Bangla"]
            }
        ],
        "sameAs": [
            "https://www.facebook.com/GotokalCom",
            "https://www.youtube.com/@gotokal",
            "https://www.linkedin.com/company/gotokal"
        ],
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Dhaka, Bangladesh",
            "addressLocality": "Dhaka",
            "postalCode": "1212",
            "addressCountry": "BD"
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
