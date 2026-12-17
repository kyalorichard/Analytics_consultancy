"use client";

import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

const GA_ID=process.env.NEXT_PUBLIC_GA_ID;
const CONSENT_KEY="rk-analytics-consent";

export default function GoogleAnalytics(){
  const pathname=usePathname();
  const [consent,setConsent]=useState<"pending"|"granted"|"denied">("pending");
  const firstPageView=useRef(true);

  useEffect(()=>{
    try{
      const saved=window.localStorage.getItem(CONSENT_KEY);
      if(saved==="granted"||saved==="denied")setConsent(saved);
    }catch{
      setConsent("denied");
    }
  },[]);

  useEffect(()=>{
    if(!GA_ID||consent!=="granted")return;
    if(firstPageView.current){
      firstPageView.current=false;
      return;
    }
    if(typeof window.gtag!=="function")return;
    window.gtag("event","page_view",{
      page_path:pathname,
      page_location:window.location.href,
      page_title:document.title
    });
  },[pathname,consent]);

  useEffect(()=>{
    if(!GA_ID||consent!=="granted")return;
    const trackClick=(event:MouseEvent)=>{
      const target=event.target;
      if(!(target instanceof Element)||typeof window.gtag!=="function")return;
      const link=target.closest("a");
      if(!link)return;
      const href=link.getAttribute("href")||"";
      if(href.includes("wa.me")||href.includes("whatsapp.com")){
        window.gtag("event","contact_whatsapp_click",{link_url:link.href});
      }else if(href.startsWith("mailto:")){
        window.gtag("event","contact_email_click");
      }else if(href.startsWith("tel:")){
        window.gtag("event","contact_phone_click");
      }else if(href.startsWith("http")){
        try{
          if(new URL(link.href).origin!==window.location.origin){
            window.gtag("event","outbound_click",{link_url:link.href});
          }
        }catch{}
      }else if(href.includes("#contact")){
        window.gtag("event","contact_cta_click",{link_url:href});
      }
    };
    const trackForm=(event:SubmitEvent)=>{
      const form=event.target;
      if(form instanceof HTMLFormElement&&form.id==="consultancy-enquiry-form"&&typeof window.gtag==="function"){
        window.gtag("event","enquiry_form_attempt",{form_id:form.id});
      }
    };
    let leadTracked=false;
    const enquiryForm=document.getElementById("consultancy-enquiry-form");
    const observer=enquiryForm?new MutationObserver(()=>{
      if(leadTracked||typeof window.gtag!=="function")return;
      if(enquiryForm.querySelector(".form-note")){
        leadTracked=true;
        window.gtag("event","generate_lead",{method:"website_enquiry_form",form_id:"consultancy-enquiry-form"});
      }
    }):null;
    if(enquiryForm&&observer)observer.observe(enquiryForm,{childList:true,subtree:true});
    document.addEventListener("click",trackClick);
    document.addEventListener("submit",trackForm);
    return()=>{
      observer?.disconnect();
      document.removeEventListener("click",trackClick);
      document.removeEventListener("submit",trackForm);
    };
  },[consent]);

  if(!GA_ID)return null;

  const choose=(value:"granted"|"denied")=>{
    try{window.localStorage.setItem(CONSENT_KEY,value);}catch{}
    setConsent(value);
  };

  return (
    <>
      {consent==="granted"&&(
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive"/>
          <Script id="google-analytics-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{});`}
          </Script>
        </>
      )}
      {consent==="pending"&&(
        <aside role="dialog" aria-label="Analytics preferences" style={{position:"fixed",zIndex:1000,bottom:16,left:16,right:16,maxWidth:680,margin:"0 auto",padding:18,background:"#fff",color:"#142236",border:"1px solid #dce4ec",boxShadow:"0 12px 40px #14223622",borderRadius:8}}>
          <p style={{margin:"0 0 12px",fontSize:13,lineHeight:1.6}}>With your permission, this website uses Google Analytics to understand visits and improve its pages. Analytics is optional and does not collect the contents of enquiry messages.</p>
          <div style={{display:"flex",gap:10,flexWrap:"wrap"}}>
            <button type="button" onClick={()=>choose("granted")} style={{padding:"9px 14px",background:"#0b3045",color:"#fff",border:0,borderRadius:4,cursor:"pointer"}}>Accept analytics</button>
            <button type="button" onClick={()=>choose("denied")} style={{padding:"9px 14px",background:"#fff",color:"#0b3045",border:"1px solid #cbd5e1",borderRadius:4,cursor:"pointer"}}>Reject optional analytics</button>
            <a href="/privacy" style={{alignSelf:"center",fontSize:12,color:"#286bb5"}}>Privacy notice</a>
          </div>
        </aside>
      )}
    </>
  );
}
