import type {Metadata} from "next";
import "./globals.css";
import GoogleAnalytics from "../components/GoogleAnalytics";

const siteUrl=(process.env.NEXT_PUBLIC_SITE_URL||"https://www.richardkyalo.com").replace(/\/+$/, "");

export const metadata:Metadata={
  metadataBase:new URL(siteUrl),
  title:{
    default:"Data Science Consultant | AI, Analytics & Geospatial Consultancy",
    template:"%s | Richard Kyalo"
  },
  description:"Independent data science consultancy led by Richard Kyalo, providing AI and machine learning, statistical analysis, Power BI dashboards, geospatial analytics, remote sensing and data engineering for research, development and business organisations.",
  keywords:[
    "Richard Kyalo","data science consultant","data science consultancy Africa",
    "AI consultant","machine learning consultant","data analytics consultant",
    "statistical analysis consultancy","Power BI dashboard developer",
    "dashboard development consultancy","geospatial analytics consultant",
    "GIS consultancy","remote sensing consultant","spatial statistics",
    "data engineering consultant","MLOps consultancy",
    "agricultural data analytics","livestock analytics","research analytics"
  ],
  applicationName:"RK Analytics Consultancy",
  category:"professional services",
  creator:"Richard Kyalo",
  authors:[{name:"Richard Kyalo",url:siteUrl}],
  openGraph:{
    title:"Data Science Consultant | AI, Analytics & Geospatial Consultancy | Richard Kyalo",
    description:"Research-led data science, AI and machine learning, statistical analysis, Power BI dashboards, geospatial intelligence and data engineering for organisations in Africa and internationally.",
    type:"website",
    siteName:"RK Analytics Consultancy",
    url:siteUrl,
    locale:"en"
  },
  twitter:{
    card:"summary",
    title:"Data Science Consultant | AI & Analytics | Richard Kyalo",
    description:"Independent consultancy for data science, AI, statistical analysis, dashboards, GIS, remote sensing and data engineering."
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
      description:"Independent research-led data science consultancy providing AI and machine learning, statistical analytics, Power BI dashboards, geospatial intelligence, remote sensing, data engineering and MLOps.",
      founder:{"@id":siteUrl+"/#richard-kyalo"},
      areaServed:["Africa","Worldwide"],
      serviceType:[
        "Data science consultancy",
        "Artificial intelligence and machine learning consultancy",
        "Data analytics and statistical analysis",
        "Power BI dashboard development and business intelligence",
        "Geospatial analytics, GIS and remote sensing",
        "Data engineering and API integration",
        "MLOps and machine learning deployment",
        "Research analytics and scientific reporting"
      ]
    },
    {
      "@type":"Person",
      "@id":siteUrl+"/#richard-kyalo",
      name:"Richard Kyalo",
      jobTitle:"Data Scientist and Independent Analytics Consultant",
      url:siteUrl,
      knowsAbout:[
        "Data science",
        "Artificial intelligence and machine learning",
        "Spatial statistics and geospatial analytics",
        "Remote sensing",
        "Statistical analysis",
        "Data engineering",
        "Business intelligence and dashboard development",
        "MLOps"
      ],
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
