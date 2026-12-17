import {redirect} from "next/navigation";
export const metadata={title:"Contact | RK Analytics Consultancy",description:"Discuss a data analytics, AI, dashboard, geospatial or research consultancy project.",alternates:{canonical:"/contact"}};
export default function ContactPage({searchParams}:{searchParams?:{service?:string}}){
 const service=searchParams?.service;
 redirect(service?"/?service="+encodeURIComponent(service)+"#contact":"/#contact");
}
