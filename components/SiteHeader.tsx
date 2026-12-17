"use client";

import {useEffect,useState} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {CalendarDays,Menu,X} from "lucide-react";
import GoogleTranslate from "./GoogleTranslate";

const navigation=[
  {label:"Home",href:"/",kind:"route"},
  {label:"Solutions",href:"/#solutions",kind:"anchor"},
  {label:"Who we support",href:"/#audiences",kind:"anchor"},
  {label:"Services",href:"/services",kind:"route"},
  {label:"Portfolio",href:"/#work",kind:"anchor"},
  {label:"Insights",href:"/insights",kind:"route"},
  {label:"About",href:"/#about",kind:"anchor"},
  {label:"Engagements",href:"/engagements",kind:"route"}
] as const;

export default function SiteHeader(){
  const [menuOpen,setMenuOpen]=useState(false);
  const pathname=usePathname();
  useEffect(()=>{setMenuOpen(false);},[pathname]);
  return <header className="site-header" onKeyDown={event=>{if(event.key==="Escape")setMenuOpen(false);}}>
    <Link href="/" className="brand" aria-label="RK Analytics Consultancy home" onClick={()=>setMenuOpen(false)}>
      <img className="brand-logo" src="/rk-logo.svg" alt="RK Analytics Consultancy"/>
    </Link>
    <nav id="primary-navigation" aria-label="Main navigation" className={menuOpen?"nav nav-open":"nav"} aria-hidden={!menuOpen && typeof window !== "undefined" && window.matchMedia("(max-width: 900px)").matches}>
      {navigation.map(item=><Link key={item.href} href={item.href} onClick={()=>setMenuOpen(false)} aria-current={(item.kind==="route"&&pathname===item.href)||(item.label==="Portfolio"&&pathname==="/case-studies")?"page":undefined}>{item.label}</Link>)}
      <Link className="nav-cta" href="/contact" onClick={()=>setMenuOpen(false)}>Book a consultation <CalendarDays size={15}/></Link>
    </nav>
    <GoogleTranslate/>
    <button type="button" className="menu-toggle" onClick={()=>setMenuOpen(value=>!value)} aria-label={menuOpen?"Close navigation menu":"Open navigation menu"} aria-expanded={menuOpen} aria-controls="primary-navigation">{menuOpen?<X/>:<Menu/>}</button>
  </header>;
}
