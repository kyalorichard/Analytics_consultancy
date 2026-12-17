import type {Metadata} from "next";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export const metadata:Metadata={
  title:"Privacy Notice | RK Analytics Consultancy",
  description:"Read how RK Analytics Consultancy collects, uses, stores and protects personal information submitted through this website, including your privacy choices and data protection rights.",
  alternates:{canonical:"/privacy"},
  openGraph:{
    title:"Privacy Notice | RK Analytics Consultancy",
    description:"How RK Analytics Consultancy handles website enquiries, optional analytics and personal information.",
    url:"https://www.richardkyalo.com/privacy",
    siteName:"RK Analytics Consultancy",
    type:"website"
  },
  robots:{index:true,follow:true}
};

const sections=[
  {id:"controller",title:"1. Who is responsible for your information",body:"This website is operated by Richard Kyalo trading as RK Analytics Consultancy (“we”, “us” or “our”). We are responsible for deciding how personal information submitted through this website is used. For privacy questions or requests, use the contact form linked at the end of this notice and identify your message as a privacy request."},
  {id:"information",title:"2. Information we collect",body:"When you submit an enquiry, we collect the information you choose to provide, which may include your name, email address, organisation, area of interest and message. Please do not include passwords, payment-card details, government identification numbers, health information or other sensitive personal information unless we have specifically requested it through an appropriate secure channel.\n\nWhen you visit the website, basic technical information may also be processed by the website infrastructure for delivery, security, troubleshooting and abuse prevention. This can include request and device information such as browser details, timestamps and network information. Rate-limiting controls may use a salted, one-way hash derived from a network address rather than intentionally storing the raw address in the enquiry record."},
  {id:"purposes",title:"3. How and why we use information",body:"We use enquiry information to receive and assess your request, communicate with you, prepare a response or proposal, manage a potential consultancy engagement, and maintain appropriate business records. Technical information is used to operate, secure and troubleshoot the website and reduce spam or misuse. We do not publish enquiry submissions or sell personal information."},
  {id:"legal-basis",title:"4. Legal grounds for processing",body:"Depending on the circumstances and applicable law, we process enquiry information because it is necessary to take steps at your request before a possible engagement, to pursue legitimate interests in operating and securing the consultancy website and responding to business enquiries, or to meet a legal obligation. Optional website analytics are processed only after you choose to accept them. Where consent is the basis, you can withdraw it at any time using the analytics preference controls described below."},
  {id:"analytics",title:"5. Optional website analytics and your choices",body:"This website uses Google Analytics to understand website visits and improve its pages. Google Analytics is not loaded unless you select “Accept analytics” in the website preference prompt. You can reject optional analytics and continue using the website. If you accept, analytics may record page views and interaction events such as contact-link clicks, outbound-link clicks, enquiry-form attempts and successful enquiry submissions. Enquiry message contents and form field values are not sent as analytics event data. Your choice is stored in your browser using local storage. Clearing your browser storage may reset that choice; if the preference prompt appears again, you can make a new selection.\n\nTo change your choice, clear the website’s local storage entry named rk-analytics-consent in your browser and reload the site. The preference prompt will then appear again. Choosing “Reject optional analytics” prevents optional Google Analytics from loading."},
  {id:"sharing",title:"6. Service providers and disclosures",body:"We use service providers to operate the website and handle enquiries. Enquiry records are stored in a private Supabase database, and email notifications relating to enquiries are sent using Resend. If you accept optional analytics, Google Analytics processes the analytics data described above. These providers process information to provide their services and are subject to their own terms and privacy documentation. We may also disclose information where required by law or where reasonably necessary to protect the website, our rights or the rights of others. We do not sell personal information."},
  {id:"transfers",title:"7. Processing in other countries",body:"Our service providers may process or store information in countries other than the country from which you access this website. Where applicable data-protection law requires safeguards for an international transfer, we will use an appropriate transfer mechanism or other safeguard required by that law. You can contact us through the website to ask about the service providers involved in a particular enquiry."},
  {id:"retention",title:"8. How long we keep information",body:"We keep enquiry information only for as long as reasonably necessary to respond to and manage the enquiry, administer a resulting or potential professional engagement, maintain appropriate business and legal records, resolve disputes, and protect the website against misuse. We periodically review information and delete or anonymise it when it is no longer needed, unless a longer period is required or permitted by law. Technical and analytics information is retained according to the relevant service settings and provider retention controls."},
  {id:"security",title:"9. How we protect information",body:"We use service providers and technical controls intended to limit access to enquiry information and protect the confidentiality and integrity of the website and its records. No website, database, email transmission or internet service can be guaranteed to be completely secure. Please share only information relevant to your enquiry and avoid sending sensitive information through the general contact form."},
  {id:"rights",title:"10. Your privacy rights",body:"Depending on the law that applies to you, you may have the right to be informed about the use of your information, request access to it, ask for inaccurate information to be corrected, request deletion, object to or request restriction of certain processing, request a copy in a portable format, or withdraw consent where processing is based on consent. These rights may be subject to legal conditions and exceptions. To make a request, use the contact form below and explain what you need. We may need to verify your identity before acting on a request. You may also have the right to complain to your relevant data-protection authority."},
  {id:"third-party",title:"11. Links to other websites",body:"This website may link to third-party websites and services. Those websites operate under their own privacy notices and practices. We are not responsible for how third parties collect or use information on their own websites, so please review their notices before providing information to them."},
  {id:"children",title:"12. Children",body:"This consultancy website is intended for professional and organisational audiences and is not directed at children. Please do not submit personal information about a child through the enquiry form."},
  {id:"changes",title:"13. Changes to this notice",body:"We may update this notice when our website, service providers or data-handling practices change, or when required by law. The latest version will be published on this page with its revision date."}
];

export default function PrivacyPage(){
  return (
    <>
      <SiteHeader/>
      <main className="privacy-page">
        <div className="privacy-container">
          <Link className="privacy-back" href="/">← Back to website</Link>
          <p className="section-kicker">RK ANALYTICS CONSULTANCY · WEBSITE POLICIES</p>
          <h1>Privacy notice</h1>
          <p className="privacy-intro">This notice explains what personal information we collect through this website, why we use it, which service providers help us process it, and the choices and rights available to you.</p>
          <p className="privacy-updated">Last updated: 17 December 2026</p>
          <nav aria-label="Privacy notice contents" className="privacy-contents">
            <strong>On this page</strong>
            <ol>{sections.map(section=><li key={section.id}><a href={`#${section.id}`}>{section.title.replace(/^\d+\. /,"")}</a></li>)}</ol>
          </nav>
          {sections.map(section=><section className="privacy-section" id={section.id} key={section.id}>
            <h2>{section.title}</h2>
            {section.body.split("\n\n").map((paragraph,index)=><p key={index}>{paragraph}</p>)}
          </section>)}
          <section className="privacy-section" id="contact-privacy">
            <h2>14. Contact us about privacy</h2>
            <p>For questions, access or correction requests, deletion requests, objections or other privacy concerns, contact Richard Kyalo through the <Link href="/#contact">website enquiry form</Link>. Please put “Privacy request” in the subject or first line of your message. We will use the details you provide to respond to your request.</p>
            <p>If you are in Kenya and believe your personal information has been handled in a way that breaches applicable data-protection law, you may also contact the <a href="https://www.odpc.go.ke/" target="_blank" rel="noopener noreferrer">Office of the Data Protection Commissioner (ODPC)</a>.</p>
          </section>
          <p className="privacy-note">This notice describes the website practices currently represented in the published application. It is general privacy information, not legal advice. The applicable legal requirements depend on the circumstances and the jurisdictions involved.</p>
          <div className="privacy-footer-link"><Link href="/#contact">Contact the consultancy ↗</Link></div>
        </div>
      </main>
      <SiteFooter/>
    </>
  );
}
