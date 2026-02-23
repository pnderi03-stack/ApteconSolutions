export default function StructuredData() {
    const organizationSchema = {
        "@context": "https://schema.org",
        "@type": "ArchitectureOrganization",
        "name": "Aptecon Solutions",
        "url": "https://apteconsolutions.com",
        "logo": "https://apteconsolutions.com/logo.png",
        "description": "Leading architecture firm specializing in innovative design and sustainable building solutions across East Africa",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Aptecon Solutions Building, Westlands",
            "addressLocality": "Nairobi",
            "addressCountry": "KE"
        },
        "telephone": "+254700123456",
        "email": "info@apteconsolutions.com",
        "sameAs": [
            "https://facebook.com/apteconsolutions",
            "https://twitter.com/apteconsolutions",
            "https://linkedin.com/company/apteconsolutions",
            "https://instagram.com/apteconsolutions"
        ],
        "priceRange": "$$-$$$",
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "127"
        }
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
    )
}