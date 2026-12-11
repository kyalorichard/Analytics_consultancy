import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {\n  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://analytics-consultancy.vercel.app"),
  title: {
    default: "Richard Kyalo | Independent Data Science Consultancy",
    template: "%s | Richard Kyalo"
  },
  description: "Independent data science consultancy delivering advanced statistical analytics, machine learning, geospatial intelligence, data engineering and research-led digital solutions.",
  keywords: [
    "Richard Kyalo",
    "Data Science Consultancy",
    "Statistical Analytics",
    "Machine Learning",
    "Artificial Intelligence",
    "Geospatial Analytics",
    "Remote Sensing",
    "Data Engineering",
    "Research Analytics",
    "MLOps"
  ],
  applicationName: "RK Analytics Consultancy",\n  category: "professional services",
  creator: "Richard Kyalo",
  openGraph: {
    title: "Richard Kyalo | Data Science, AI & Advanced Analytics",
    description: "Turning complex data into intelligent decisions through research-led analytics, AI and scalable digital solutions.",
    type: "website",\n    siteName: "RK Analytics Consultancy",\n    url: "/",
    locale: "en"
  },
  twitter: {
    card: "summary_large_image",
    title: "Richard Kyalo | Data Science & AI Consultancy",
    description: "Research-led data science, advanced analytics and geospatial intelligence."
  },
  alternates: { canonical: "/" },\n  robots: {
    index: true,
    follow: true,
    googleBot: {index: true, follow: true, "max-image-preview": "large"}
  }
};

\nexport const viewport = { themeColor: "#082b3d" };\n\nexport default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"ProfessionalService","name":"RK Analytics Consultancy","description":"Research-led consultancy in statistical analytics, data science, artificial intelligence, geospatial intelligence, data engineering and digital decision-support solutions.","founder":{"@type":"Person","name":"Richard Kyalo"},"areaServed":"International","serviceType":["Analytics and research consultancy","AI and predictive intelligence","Geospatial and environmental intelligence","Data engineering and digital solutions"]})}} /></body></html>;
}
