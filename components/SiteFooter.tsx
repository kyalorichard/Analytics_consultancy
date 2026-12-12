import Link from "next/link";
import {Github,Mail} from "lucide-react";
import VisitorCounter from "./VisitorCounter";

export default function SiteFooter(){
  return <footer className="footer">
    <div className="container footer-main">
      <Link href="/" className="brand footer-brand" aria-label="RK Analytics Consultancy home"><img className="brand-logo" src="/rk-logo-footer.svg" alt="RK Analytics Consultancy"/></Link>
      <p>Turning complex data into intelligent decisions.</p>
      <nav className="footer-links" aria-label="Footer resources">
        <Link href="/case-studies">Case studies</Link><Link href="/insights">Research insights</Link><Link href="/engagements">Engagement models</Link><Link href="/capability-statement" download>Capability statement</Link><Link href="/privacy">Privacy notice</Link>
      </nav>
      <div className="footer-social"><a href="https://github.com/kyalorichard" aria-label="GitHub" target="_blank" rel="noreferrer"><Github/></a><Link href="/#contact" aria-label="Go to enquiry form"><Mail/></Link></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Richard Kyalo. All rights reserved.</span><VisitorCounter/><span>Independent Data Science Consultancy</span><Link href="/">Back to home ↑</Link></div>
  </footer>;
}
