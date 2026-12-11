"use client";

import { useState } from "react";
import {
  ArrowUpRight, BrainCircuit, ChartNoAxesCombined, Globe2, Layers3,
  Menu, X, Database, FlaskConical, Microscope, Code2, Mail,
  Linkedin, Github, ChevronRight, Sparkles, Workflow, MapPinned
} from "lucide-react";

const services = [
  { icon: BrainCircuit, number: "01", title: "Artificial Intelligence & Machine Learning", desc: "Predictive modelling, classification, forecasting and explainable AI systems that translate complex patterns into operational intelligence.", tags: ["Predictive AI", "AutoML", "Explainable AI"] },
  { icon: ChartNoAxesCombined, number: "02", title: "Advanced Statistical Analytics", desc: "Experimental design, statistical inference, longitudinal analysis, mixed-effects models and rigorous evidence generation.", tags: ["Statistical modelling", "Causal analysis", "Research methods"] },
  { icon: MapPinned, number: "03", title: "Geospatial & Earth Observation", desc: "Spatial statistics, remote sensing, environmental modelling and geographic decision-support systems.", tags: ["GIS", "Remote sensing", "Spatial AI"] },
  { icon: Database, number: "04", title: "Data Engineering & Infrastructure", desc: "Reliable data pipelines, reproducible workflows, cloud data architectures and analytics-ready data products.", tags: ["ETL / ELT", "Cloud data", "Automation"] },
  { icon: Workflow, number: "05", title: "Business Intelligence & Dashboards", desc: "Interactive dashboards, monitoring systems and decision-support products designed around real organisational needs.", tags: ["Power BI", "Python apps", "Decision support"] },
  { icon: Sparkles, number: "06", title: "NLP, LLMs & Intelligent Applications", desc: "Text analytics, information extraction, retrieval-augmented generation and domain-specific AI assistants.", tags: ["NLP", "LLM applications", "Automation"] }
];

const projects = [
  { category: "Research software", title: "Methane Phenotype Analytics", desc: "A research-oriented analytics platform for exploring methane phenotypes, repeated measurements, statistical associations and machine-learning workflows.", stack: "Python · Streamlit · Statistical modelling", no: "01" },
  { category: "Geospatial intelligence", title: "Environmental & Land Suitability Modelling", desc: "Integrated GIS and machine-learning approaches for environmental assessment, land suitability and evidence-led spatial planning.", stack: "GIS · Remote sensing · Machine learning", no: "02" },
  { category: "Applied machine learning", title: "Livestock Phenotypic Analytics", desc: "Multivariate statistics and machine learning to investigate animal populations, morphometric variation and data-driven classification.", stack: "Python · Scikit-learn · Statistical learning", no: "03" },
  { category: "Digital intelligence", title: "Early Warning & Text Analytics", desc: "A multilingual analytical workflow for structuring event information, identifying patterns and supporting evidence-based monitoring.", stack: "NLP · LLMs · Data visualisation", no: "04" }
];

const capabilities = ["Python & R", "Machine Learning", "Statistical Modelling", "Geospatial Analytics", "Remote Sensing", "Data Engineering", "Power BI", "SQL & Databases", "NLP & LLMs", "Cloud Architecture"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", organisation: "", service: "AI & Machine Learning", message: "" });
  const [sent, setSent] = useState(false);
  const nav = [{ label: "Services", href: "#services" }, { label: "Portfolio", href: "#work" }, { label: "Approach", href: "#approach" }, { label: "About", href: "#about" }, { label: "Contact", href: "#contact" }];
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent("Consultancy enquiry — " + form.service);
    const body = encodeURIComponent("Name: " + form.name + "\nEmail: " + form.email + "\nOrganisation: " + form.organisation + "\nService: " + form.service + "\n\n" + form.message);
    window.location.href = "mailto:contact@richardkyalo.com?subject=" + subject + "&body=" + body;
    setSent(true);
  };
  return (
    <main>
      <header className="site-header">
        <a href="#" className="brand" aria-label="Richard Kyalo home"><span className="brand-mark">RK<span>.</span></span><span className="brand-name">RICHARD KYALO<small>DATA · AI · INNOVATION</small></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>{nav.map(n => <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)}>{n.label}</a>)}<a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Start a conversation <ArrowUpRight size={15}/></a></nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero">
        <div className="hero-grid"></div><div className="hero-glow"></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow light"><span></span> INDEPENDENT DATA SCIENCE CONSULTANCY</div>
            <h1>Turning complex data into <em>intelligent decisions.</em></h1>
            <p className="hero-lede">Advanced analytics, artificial intelligence and scalable digital solutions for research, business and development.</p>
            <div className="hero-actions"><a className="button button-primary" href="#services">Explore capabilities <ArrowUpRight size={17}/></a><a className="button button-ghost" href="#work">View selected work <ChevronRight size={17}/></a></div>
            <div className="hero-note"><span className="note-line"></span><span>Evidence-led thinking. Practical innovation. Measurable value.</span></div>
          </div>
          <div className="hero-visual" aria-label="Abstract data intelligence visual">
            <div className="orbit orbit-one"></div><div className="orbit orbit-two"></div><div className="orbit orbit-three"></div>
            <div className="core"><div className="core-inner"><BrainCircuit size={48} strokeWidth={1.15}/><span>DATA<br/>INTELLIGENCE</span></div></div>
            <div className="float-card card-a"><span className="float-icon"><ChartNoAxesCombined size={17}/></span><span>Predictive modelling<small>From signals to foresight</small></span></div>
            <div className="float-card card-b"><span className="float-icon"><Globe2 size={17}/></span><span>Spatial intelligence<small>Context at every scale</small></span></div>
            <div className="float-card card-c"><span className="float-icon"><Database size={17}/></span><span>Data foundations<small>Reliable by design</small></span></div>
            <div className="visual-caption">ANALYTICS · MODELLING · IMPACT</div>
          </div>
          <div className="hero-bottom"><span>INDEPENDENT CONSULTANCY</span><span>RESEARCH · BUSINESS · DEVELOPMENT</span><span>BASED IN EAST AFRICA · WORKING GLOBALLY</span></div>
        </div>
      </section>

      <section className="intro section-pad"><div className="container intro-grid"><div className="section-kicker">01 / THE OPPORTUNITY</div><div><h2>Better questions.<br/><span>Stronger evidence.</span></h2><p className="intro-text">Data creates value when it is transformed into knowledge people can act on. I work across the analytical lifecycle — from research design and data engineering to advanced modelling, visualisation and deployment — to help organisations make confident, evidence-informed decisions.</p><a className="text-link" href="#approach">Discover the approach <ArrowUpRight size={16}/></a></div></div></section>

      <section className="services section-pad" id="services"><div className="container"><div className="section-head"><div><div className="section-kicker">02 / WHAT I DO</div><h2>Technical depth.<br/><span>Applied outcomes.</span></h2></div><p>Specialist analytical capabilities shaped around the questions, constraints and decisions that matter to your organisation.</p></div><div className="service-grid">{services.map(s => {const Icon=s.icon; return <article className="service-card" key={s.number}><div className="service-top"><span>{s.number}</span><Icon size={24} strokeWidth={1.5}/></div><h3>{s.title}</h3><p>{s.desc}</p><div className="tag-row">{s.tags.map(t=><span key={t}>{t}</span>)}</div></article>})}</div></div></section>

      <section className="work section-pad" id="work"><div className="container"><div className="section-head"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Research meets<br/><span>real-world complexity.</span></h2></div><p>A selection of analytical themes and digital solutions demonstrating the intersection of scientific rigour, computational methods and practical application.</p></div><div className="project-grid">{projects.map(p=><article className="project-card" key={p.no}><div className="project-visual"><span className="project-number">{p.no}</span><div className="project-art"><div className="art-ring"></div><div className="art-ring ring-two"></div><div className="art-core"><Layers3 size={28}/></div><div className="art-bars"><i></i><i></i><i></i><i></i><i></i></div></div><span className="project-category">{p.category}</span></div><div className="project-content"><h3>{p.title}</h3><p>{p.desc}</p><div className="project-stack">{p.stack}</div></div></article>)}</div><p className="portfolio-note">Project descriptions are representative summaries. Detailed case studies, verified metrics and publication links will be added as materials are approved for public release.</p></div></section>

      <section className="approach section-pad" id="approach"><div className="container approach-grid"><div><div className="section-kicker">04 / HOW I WORK</div><h2>Rigour from<br/><span>question to impact.</span></h2><p className="approach-lede">Every engagement is built around a clear problem, a transparent analytical process and outputs designed for use.</p><div className="capability-cloud">{capabilities.map(c=><span key={c}>{c}</span>)}</div></div><div className="steps"><div className="step"><span>01</span><div><h3>Understand the decision</h3><p>Clarify objectives, stakeholders, data realities and what a useful answer looks like.</p></div><FlaskConical/></div><div className="step"><span>02</span><div><h3>Build the evidence base</h3><p>Assess data quality, establish reproducible workflows and select appropriate methods.</p></div><Database/></div><div className="step"><span>03</span><div><h3>Analyse and validate</h3><p>Apply statistical and computational methods, test assumptions and communicate uncertainty.</p></div><ChartNoAxesCombined/></div><div className="step"><span>04</span><div><h3>Deliver for real use</h3><p>Translate findings into reports, dashboards, models and maintainable digital products.</p></div><Code2/></div></div></div></section>

      <section className="about section-pad" id="about"><div className="container about-grid"><div className="about-monogram"><div>RK<span>.</span></div><span>DATA SCIENCE<br/>· ANALYTICS · AI</span></div><div><div className="section-kicker">05 / ABOUT</div><h2>Independent expertise.<br/><span>Collaborative by nature.</span></h2><p>Richard Kyalo is a data scientist and applied researcher specialising in spatial statistics, machine learning and data-driven research. His work brings together quantitative methods, geospatial intelligence and digital tools to address complex challenges across agriculture, climate resilience, livestock systems, public health and development.</p><p>With experience spanning research institutions, international development and analytical consulting, the focus is on building solutions that are scientifically defensible, technically robust and useful to decision-makers.</p><div className="about-links"><a href="#contact">Discuss a collaboration <ArrowUpRight size={15}/></a><a href="https://github.com/kyalorichard" target="_blank" rel="noreferrer">GitHub <Github size={15}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <Linkedin size={15}/></a></div></div></div></section>

      <section className="contact section-pad" id="contact"><div className="container contact-grid"><div className="contact-copy"><div className="section-kicker light">06 / LET'S WORK TOGETHER</div><h2>Have a complex<br/>question? <em>Let's solve it.</em></h2><p>Whether you are shaping a research programme, strengthening analytical capacity or building an intelligent digital solution, start with a conversation.</p><a className="contact-email" href="mailto:contact@richardkyalo.com"><Mail size={18}/> contact@richardkyalo.com <ArrowUpRight size={16}/></a><span className="contact-small">Email address shown as a provisional contact point — confirm before launch.</span></div><form className="contact-form" onSubmit={submit}><div className="form-heading">Tell me about your project <span>FIELDS MARKED * ARE REQUIRED</span></div><div className="form-row"><label>Your name *<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name"/></label><label>Work email *<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="name@organisation.com"/></label></div><label>Organisation<input value={form.organisation} onChange={e=>setForm({...form,organisation:e.target.value})} placeholder="Company or institution"/></label><label>Area of interest<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option>AI & Machine Learning</option><option>Advanced Statistical Analytics</option><option>Geospatial & Earth Observation</option><option>Data Engineering</option><option>Dashboards & Business Intelligence</option><option>NLP & LLM Applications</option><option>Research collaboration</option><option>Other</option></select></label><label>Brief project outline *<textarea required rows={4} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="What challenge are you looking to address?"/></label><button className="button button-primary form-submit" type="submit">Prepare enquiry <ArrowUpRight size={16}/></button>{sent&&<span className="form-note">Your email application should open with the enquiry details. Configure the confirmed contact address before launch.</span>}</form></div></section>

      <footer className="footer"><div className="container footer-main"><a href="#" className="brand footer-brand"><span className="brand-mark">RK<span>.</span></span><span className="brand-name">RICHARD KYALO<small>DATA · AI · INNOVATION</small></span></a><p>Turning complex data into intelligent decisions.</p><div className="footer-social"><a href="https://github.com/kyalorichard" aria-label="GitHub"><Github/></a><a href="https://www.linkedin.com/" aria-label="LinkedIn"><Linkedin/></a><a href="mailto:contact@richardkyalo.com" aria-label="Email"><Mail/></a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Richard Kyalo. All rights reserved.</span><span>Independent Data Science Consultancy</span><a href="#">Back to top ↑</a></div></footer>
    </main>
  );
}