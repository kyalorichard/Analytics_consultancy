import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Richard Kyalo | Data Science, AI & Advanced Analytics",
  description: "Independent data science consultancy delivering artificial intelligence, advanced analytics, geospatial intelligence and scalable digital solutions.",
  keywords: ["Data Science", "Artificial Intelligence", "Machine Learning", "Geospatial Analytics", "Statistical Modelling", "Data Engineering"],
  openGraph: {
    title: "Richard Kyalo | Data Science & AI Consultancy",
    description: "Turning complex data into intelligent decisions.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}