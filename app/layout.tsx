import type {Metadata} from "next";
import "./globals.css";
import GoogleAnalytics from "../components/GoogleAnalytics";

const siteUrl=(process.env.NEXT_PUBLIC_SITE_URL||"https://www.richardkyalo.com").replace(/\/+$/,"");

export const metadata:Metadata={
  metadataBase:new URL(siteUrl),
  title:{
    default:"RK Analytics Consultancy | Data Science, AI & Research Analytics",
    template:"%s | Richard Kyalo"
  },
  description:"Independent data science consultancy providing statistical analysis, machine learning, geospatial analytics, data engineering, dashboards and research-led AI solutions for organisations across Africa and internationally.",
  keywords:[
    "Richard Kyalo","data science consultancy Africa","data analytics consultant",
    "statistical analysis consultancy","machine learning consultancy",
    "geospatial analytics","GIS and remote sensing consultancy",
    "agricultural data analytics","livestock analytics","research data management",
    "data engineering","Power BI dashboards","MLOps","AI consultancy"
  ],
  applicationName:"RK Analytics Consultancy",
  category:"professional services",
  creator:"Richard Kyalo",
  authors:[{name:"Richard Kyalo",url:siteUrl}],
  openGraph:{
    title:"RK Analytics Consultancy | Data Science, AI & Research Analytics",
    description:"Research-led statistical analytics, AI, geospatial intelligence and digital solutions for research institutions, development organisations and businesses.",
    type:"website",
    siteName:"RK Analytics Consultancy",
    url:siteUrl,
    locale:"en"
  },
  twitter:{
    card:"summary",
    title:"RK Analytics Consultancy | Data Science & AI",
    description:"Research-led data science, statistical analytics, geospatial intelligence and AI consultancy."
  },
  alternates:{canonical:"/"},
  verification:{
    google:process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
  },
  robots:{
    index:true,
    follow:true,
    googleBot:{
      index:true,
      follow:true,
      "max-image-preview":"large",
      "max-snippet":-1,
      "max-video-preview":-1
    }
  }
};

export const viewport={themeColor:"#0b3045"};

const structuredData={
  "@context":"https://schema.org",
  "@graph":[
    {
      "@type":"ProfessionalService",
      "@id":siteUrl+"/#consultancy",
      name:"RK Analytics Consultancy",
      url:siteUrl,
      description:"Independent research-led consultancy in statistical analytics, data science, artificial intelligence, geospatial intelligence, data engineering and digital decision-support solutions.",
      founder:{"@id":siteUrl+"/#richard-kyalo"},
      areaServed:"Worldwide",
      serviceType:[
        "Statistical analysis and research consultancy",
        "Data science and machine learning",
        "Artificial intelligence and NLP",
        "Geospatial analytics and remote sensing",
        "Data engineering and business intelligence",
        "Dashboards and digital decision-support systems",
        "MLOps and research software"
      ]
    },
    {
      "@type":"Person",
      "@id":siteUrl+"/#richard-kyalo",
      name:"Richard Kyalo",
      jobTitle:"Data Scientist and Independent Analytics Consultant",
      url:siteUrl,
      sameAs:["https://github.com/kyalorichard"]
    },
    {
      "@type":"WebSite",
      "@id":siteUrl+"/#website",
      url:siteUrl,
      name:"RK Analytics Consultancy",
      publisher:{"@id":siteUrl+"/#consultancy"},
      inLanguage:"en"
    }
  ]
};

export default function RootLayout({children}:{children:React.ReactNode}){
  const jsonLd=JSON.stringify(structuredData).replace(/</g,"\\u003c");
  return (
    <html lang="en">
      <body>
        {children}
        <GoogleAnalytics/>
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd}}/>
      </body>
    </html>
  );
}
