import type {MetadataRoute} from "next";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.richardkyalo.com").replace(/\/+$/, "");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: siteUrl + "/services", changeFrequency: "monthly", priority: 0.95 },
    { url: siteUrl + "/services/data-analytics", changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/services/dashboard-development", changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/services/ai-machine-learning", changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/services/geospatial-analytics", changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/services/data-engineering", changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/services/mlops", changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/services/research-statistical-analysis", changeFrequency: "monthly", priority: 0.85 },
    { url: siteUrl + "/case-studies", changeFrequency: "monthly", priority: 0.9 },
    ...["small-ruminants-methane-analytics","indigenous-sheep-goat-phenotypic-analytics-mali","date-palm-land-suitability-abu-dhabi","soil-erosion-risk-assessment-central-asia","eu-see-early-warning-dashboard","immunisation-defaulter-prediction-uganda"].map(slug => ({ url: siteUrl + "/case-studies/" + slug, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: siteUrl + "/contact", changeFrequency: "yearly", priority: 0.5 },
    { url: siteUrl + "/engagements", changeFrequency: "monthly", priority: 0.9 },
    { url: siteUrl + "/insights", changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl + "/insights/power-bi-dashboard-development", changeFrequency: "monthly", priority: 0.75 },
    { url: siteUrl + "/insights/ai-machine-learning-from-model-to-production", changeFrequency: "monthly", priority: 0.75 },
    { url: siteUrl + "/insights/geospatial-analytics-gis-remote-sensing", changeFrequency: "monthly", priority: 0.75 },
    { url: siteUrl + "/capability-statement", changeFrequency: "monthly", priority: 0.7 },
    { url: siteUrl + "/privacy", changeFrequency: "yearly", priority: 0.2 }
  ];
}
