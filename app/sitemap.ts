import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap {
 const base="https://rk-analytics-consultancy.vercel.app";
 return ["/","/case-studies","/insights","/engagements","/privacy"].map(path=>({url:base+path,lastModified:new Date(),changeFrequency:path==="/"?"weekly":"monthly",priority:path==="/" ? 1 : 0.7}));
}
