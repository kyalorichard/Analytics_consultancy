import type {Metadata} from "next";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

export const metadata:Metadata={
  title:"Opportunities to Work Together | RK Analytics Consultancy",
  description:"Explore consultancy assignments, technical advisory, research collaboration and analytical capacity development with RK Analytics."
};

const models=[
  {n:"01",label:"PROJECT-BASED",title:"Consultancy assignments",for:"For organisations with a defined analytical or technical requirement.",detail:"A focused assignment built around a clearly defined challenge, practical deliverables and an agreed schedule.",includes:["Problem definition and scope","Data and methodological assessment","Analysis, modelling or digital development","Documented outputs and handover"]},
  {n:"02",label:"SPECIALIST SUPPORT",title:"Technical advisory",for:"For teams that need specialist input, review or ongoing technical guidance.",detail:"Independent technical support to strengthen research design, analytical decisions, data architecture and model quality.",includes:["Methods and study-design review","Data strategy and architecture advice","Model and analytical quality review","Technical mentoring and recommendations"]},
  {n:"03",label:"JOINT RESEARCH",title:"Research collaboration",for:"For universities, research institutions and multidisciplinary programmes.",detail:"Collaborative work that connects research questions with robust quantitative methods, interpretation and scientific outputs.",includes:["Research question and protocol development","Statistical and computational analysis","Reproducible analytical workflows","Interpretation and manuscript or report support"]},
  {n:"04",label:"TEAM DEVELOPMENT",title:"Training & capacity development",for:"For organisations seeking to strengthen internal analytical capability.",detail:"Practical learning and knowledge transfer that help teams apply data science, statistical methods and geospatial tools with confidence.",includes:["Needs assessment and learning objectives","Applied workshops and practical exercises","Reusable code and learning materials","Follow-up technical support"]}
];

const steps=[
  {n:"01",title:"Start a conversation",text:"Describe the challenge, organisational context and the decision or output you need to support."},
  {n:"02",title:"Shape the engagement",text:"Agree the scope, work plan, responsibilities, deliverables, timeline and commercial terms."},
  {n:"03",title:"Deliver with clarity",text:"Work through transparent milestones, technical review and a documented handover."}
];

export default function Engagements(){
  return <main className="editorial-page opportunities-page">
    <SiteHeader/>
    <section className="editorial-hero opportunities-hero">
      <div className="opportunity-hero-inner">
        <div className="section-kicker">WORKING WITH RK ANALYTICS <span> / </span> OPPORTUNITIES</div>
        <h1>Good work starts with<br/><em>the right collaboration.</em></h1>
        <p>Bring a research question, an analytical challenge or a capability gap. We will shape a practical engagement around your context, data and intended outcomes.</p>
        <div className="opportunity-hero-actions">
          <Link href="/?engagement=Consultancy%20assignments#contact" className="opportunity-primary-link">Start a conversation <span aria-hidden="true">↗</span></Link>
          <a href="#engagement-options" className="opportunity-secondary-link">Explore ways to work together <span aria-hidden="true">↓</span></a>
        </div>
        <div className="opportunity-proofline">
          <span><b>04</b> engagement pathways</span>
          <span><b>01</b> tailored scope</span>
          <span><b>01</b> shared outcome</span>
        </div>
      </div>
      <div className="opportunity-hero-mark" aria-hidden="true"><span>RK</span><i>DATA · RESEARCH · IMPACT</i></div>
    </section>

    <section className="editorial-content opportunities-content" id="engagement-options">
      <div className="opportunity-section-intro">
        <div><span className="opportunity-overline">FIND THE RIGHT FIT</span><h2>Four ways to work together</h2></div>
        <p>Engagements are flexible by design. Select the model that best reflects your need; the final scope is agreed together after an initial discussion.</p>
      </div>
      <div className="engagement-detail-grid">
        {models.map(m=><article className="engagement-detail opportunity-card" key={m.n}>
          <div className="opportunity-card-top"><span className="opportunity-number">{m.n}</span><span className="opportunity-label">{m.label}</span></div>
          <h2>{m.title}</h2>
          <strong>{m.for}</strong>
          <p>{m.detail}</p>
          <div className="opportunity-includes-heading">WHAT THIS CAN INCLUDE</div>
          <ul>{m.includes.map(x=><li key={x}><span aria-hidden="true">✓</span>{x}</li>)}</ul>
          <Link href={`/?engagement=${encodeURIComponent(m.title)}#contact`} className="opportunity-card-link">Discuss this opportunity <span aria-hidden="true">↗</span></Link>
        </article>)}
      </div>

      <section className="engagement-process opportunity-process">
        <div className="opportunity-section-intro process-intro"><div><span className="opportunity-overline">A CLEAR PATH FROM IDEA TO DELIVERY</span><h2>How we get started</h2></div><p>A straightforward process keeps expectations aligned and the work focused on useful outcomes.</p></div>
        <ol>{steps.map(s=><li key={s.n}><span className="opportunity-step-number">{s.n}</span><strong>{s.title}</strong><span>{s.text}</span></li>)}</ol>
      </section>
      <p className="opportunity-note">Every engagement is scoped to its context. Timelines, deliverables and fees are confirmed in a proposal before work begins.</p>
    </section>

    <section className="editorial-cta opportunity-cta">
      <span className="opportunity-overline">LET'S EXPLORE THE POSSIBILITIES</span>
      <h2>Have a challenge worth solving?</h2>
      <p>Share a short outline of what you are working on. We can discuss the most useful way to proceed.</p>
      <Link href="/?engagement=Consultancy%20assignments#contact">Discuss a potential engagement <span aria-hidden="true">↗</span></Link>
    </section>
    <SiteFooter/>
  </main>;
}
