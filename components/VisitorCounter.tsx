"use client";

import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
import {Eye} from "lucide-react";

export default function VisitorCounter(){
  const pathname=usePathname();
  const [total,setTotal]=useState<number|null>(null);
  const [available,setAvailable]=useState(true);
  const lastPath=useRef<string|null>(null);

  useEffect(()=>{
    if(!pathname||lastPath.current===pathname)return;
    lastPath.current=pathname;
    const controller=new AbortController();
    fetch("/api/visitor-count",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:"{}",
      cache:"no-store",
      signal:controller.signal
    }).then(async response=>{
      if(!response.ok)throw new Error("Visitor count unavailable");
      const data=await response.json();
      if(typeof data.total==="number"&&Number.isFinite(data.total))setTotal(data.total);
      else throw new Error("Invalid visitor count");
    }).catch(error=>{
      if(error.name!=="AbortError")setAvailable(false);
    });
    return ()=>controller.abort();
  },[pathname]);

  if(!available||total===null)return null;
  return <div className="visitor-counter" aria-live="polite" aria-label={`Total website page views: ${total.toLocaleString()}`}>
    <Eye size={14} aria-hidden="true"/>
    <span>Website visits</span>
    <strong>{total.toLocaleString()}</strong>
  </div>;
}
