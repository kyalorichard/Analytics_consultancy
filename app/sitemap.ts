import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap {
 const configured=process.env.NEXT_PUBLIC_SITE_URL||"https://analytics-consultancy.vercel.app";
 const base=configured.endsWith("/")?configured.slice(0,-1):configured;
 return ["/","/case-studies","/insights","/engagements","/capability-statement","/privacy"].map(path=>({url:base+path,lastModified:new Date(),changeFrequency:path==="/"?"weekly" as const:"monthly" as const,priority:path==="/" ? 1 : 0.7}));
}
