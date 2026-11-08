import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://rayanzaib.vercel.app";

  const caseStudySlugs = [
    "medmaster-ai",
    "social-umbralea",
    "ao-spicy-grill",
    "excel-learning-hub",
    "shopify-custom-ecommerce",
  ];

  const caseStudyUrls = caseStudySlugs.map((slug) => ({
    url: `${baseUrl}/work/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 1.0,
    },
    ...caseStudyUrls,
  ];
}
