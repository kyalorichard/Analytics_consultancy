import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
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
  applicationName: "Richard Kyalo – Independent Consultancy",
  creator: "Richard Kyalo",
  openGraph: {
    title: "Richard Kyalo | Data Science, AI & Advanced Analytics",
    description: "Turning complex data into intelligent decisions through research-led analytics, AI and scalable digital solutions.",
    type: "website",
    locale: "en"
  },
  twitter: {
    card: "summary_large_image",
    title: "Richard Kyalo | Data Science & AI Consultancy",
    description: "Research-led data science, advanced analytics and geospatial intelligence."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {index: true, follow: true, "max-image-preview": "large"}
  }
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
