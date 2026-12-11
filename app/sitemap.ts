import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap {
 const base=(process.env.NEXT_PUBLIC_SITE_URL||"https://analytics-consultancy.vercel.app").replace(/\\/$/,"");
 return ["/","/case-studies","/insights","/engagements","/privacy"].map(path=>({url:base+path,lastModified:new Date(),changeFrequency:path==="/"?"weekly" as const:"monthly" as const,priority:path==="/" ? 1 : 0.7}));
}
