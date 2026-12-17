import type {MetadataRoute} from "next";

const siteUrl=(process.env.NEXT_PUBLIC_SITE_URL||"https://www.richardkyalo.com").replace(/\/+$/,"");

export default function sitemap():MetadataRoute.Sitemap{
  return [
    {url:siteUrl,changeFrequency:"weekly",priority:1},
    {url:siteUrl+"/case-studies",changeFrequency:"monthly",priority:0.9},
    {url:siteUrl+"/engagements",changeFrequency:"monthly",priority:0.9},
    {url:siteUrl+"/insights",changeFrequency:"monthly",priority:0.8},
    {url:siteUrl+"/capability-statement",changeFrequency:"monthly",priority:0.7},
    {url:siteUrl+"/privacy",changeFrequency:"yearly",priority:0.2}
  ];
}
