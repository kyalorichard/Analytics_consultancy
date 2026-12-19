import type {Metadata} from "next";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import SiteFooter from "../../components/SiteFooter";

const siteUrl = "https://www.richardkyalo.com";

export const metadata:Metadata={
  title:"Analytics & Data Science Case Studies | RK Analytics Consultancy",
  description:"Explore documented data analytics, Power BI and dashboard development, AI and machine learning, GIS, remote sensing, livestock research and predictive modelling projects by Richard Kyalo.",
  alternates:{canonical:"/case-studies"},
  keywords:[
    "data analytics case studies",
    "dashboard development projects",
    "AI and machine learning case studies",
    "geospatial analytics projects",
    "GIS and remote sensing",
    "livestock data analytics",
    "predictive modelling",
    "statistical research consultancy"
  ],
  openGraph:{
    title:"Analytics & Data Science Case Studies | Richard Kyalo",
    description:"Applied analytics and research projects across livestock, agriculture, environmental systems, governance and public health.",
    url:"/case-studies",
    siteName:"RK Analytics Consultancy",
    type:"website"
  },
  twitter:{
    card:"summary",
    title:"Analytics & Data Science Case Studies | Richard Kyalo",
    description:"Explore applied analytics, AI, geospatial and research data science projects."
  }
};

const studies=[
{n:"01",type:"RESEARCH SOFTWARE · SMALL RUMINANT SYSTEMS",title:"Small Ruminants Methane Analytics",summary:"A research analytics workflow for exploring methane-emission phenotypes from repeated small-ruminant measurements, with attention to data quality, animal-level variation and reproducible analysis.",problem:"Researchers need to identify interpretable methane phenotypes while accounting for repeated measurements, differences between animals and variation across measurement campaigns.",scope:"Repeated animal-level methane observations and derived phenotype measures, including concentration-based, cumulative and temporal summaries. The workflow is designed to support phenotype validation and discovery.",method:"Data quality assessment, exploratory analysis, phenotype derivation, longitudinal and mixed-effects modelling, regression baselines, grouped validation and machine-learning benchmarking.",outputs:"A modular Python analytics library and companion dashboard workflow for phenotype exploration, validation, model comparison and scientific reporting.",tools:"Python · Streamlit · Statistical modelling · Machine learning · Research software",service:"/services/ai-machine-learning",serviceLabel:"AI & machine learning"},
{n:"02",type:"PHENOTYPIC ANALYTICS · MALI",title:"Indigenous Sheep & Goat Phenotypic Analytics",summary:"A quantitative characterisation of indigenous sheep and goat populations in Mali, combining morphometric analysis, population comparisons and predictive modelling to document phenotypic diversity.",problem:"Livestock improvement and conservation programmes need robust baselines describing population-level variation and identifying measurable traits that support characterisation and management decisions.",scope:"Mali field dataset comprising 372 goats and 102 sheep, with morphometric and body-weight measurements used for species- and population-level analysis.",method:"Descriptive statistics, comparative analysis, principal component analysis, clustering, machine-learning classification and body-weight prediction, supported by statistical interpretation and scientific reporting.",outputs:"A scientific report documenting phenotypic diversity, population differences and analytical evidence to inform future breed characterisation, selection research and potential genomic integration.",tools:"R · Python · Applied statistics · PCA · Clustering · Machine learning",service:"/services/research-statistical-analysis",serviceLabel:"Research & statistical analysis"},
{n:"03",type:"GEOSPATIAL INTELLIGENCE · ABU DHABI",title:"Date-Palm Land Suitability",summary:"A GIS-based multi-criteria assessment with machine-learning extensions to evaluate date-palm suitability across Abu Dhabi under interacting environmental, soil and groundwater conditions.",problem:"Agricultural planning requires spatial evidence that captures the combined influence of environmental constraints and distinguishes suitability patterns across date-palm cultivars.",scope:"Thirteen environmental suitability factors inform the GIS assessment, with farm-level observations used in comparative analysis across nine date-palm cultivars.",method:"Analytical hierarchy process (AHP), GIS-based multi-criteria evaluation, spatial data integration and farm-level machine-learning analysis for cultivar comparison.",outputs:"Spatial suitability assessments and comparative cultivar analysis to support evidence-informed agricultural planning and targeted field assessment.",tools:"GIS · AHP · Remote sensing · Python · Machine learning",service:"/services/geospatial-analytics",serviceLabel:"Geospatial analytics"},
{n:"04",type:"ENVIRONMENTAL MODELLING · CENTRAL ASIA",title:"Soil-Erosion Risk Assessment",summary:"A regional RUSLE assessment of soil-erosion patterns across Uzbekistan and Tajikistan, integrating rainfall, terrain, land cover, soil and hydrological information.",problem:"Cross-country erosion assessment requires consistent spatial inputs, transparent factor estimation and validation to understand where erosion risk is concentrated and which landscape factors contribute most.",scope:"CHIRPS rainfall for 1994–2023, MODIS land-surface information, ALOS PALSAR elevation, harmonised soil data and hydrological layers. Validation used 278 reference points: 130 in Uzbekistan and 148 in Tajikistan.",method:"Derivation and integration of RUSLE rainfall erosivity, soil erodibility, cover-management, support-practice and topographic factors, followed by spatial comparison and reference-point validation.",outputs:"Validation overall accuracy was 67.0% for Uzbekistan (κ = 0.54) and 72.3% for Tajikistan (κ = 0.65). Mean LS-factor values were 1.4 and 18.8, respectively, highlighting the stronger topographic contribution in Tajikistan.",tools:"RUSLE · CHIRPS · MODIS · ALOS PALSAR · GIS · Spatial validation",service:"/services/geospatial-analytics",serviceLabel:"Geospatial analytics"},
{n:"05",type:"DIGITAL DEMOCRACY · EARLY WARNING",title:"EU SEE Early Warning Mechanism Dashboard",summary:"An interactive monitoring and analysis platform developed for the EU SEE initiative, bringing structured event intelligence, geographic exploration and trend analysis into a single dashboard.",problem:"Monitoring digital democracy and civic-space developments requires analysts to organise diverse event reports, examine patterns across countries and time, and distinguish positive and negative developments.",scope:"A structured event dataset explored through region, country, alert type, enabling principle, impact and reporting-period dimensions, with dedicated views for positive and negative events.",method:"A Streamlit and Plotly dashboard supported by data preparation and multilingual text-analysis workflows, including LLM-assisted extraction of actors, subjects, mechanisms, event types and severity.",outputs:"A launched dashboard with overview metrics, event exploration, geographic visualisation and user guidance, supporting evidence-led monitoring and analytical review.",tools:"Python · Streamlit · Plotly · NLP · LLM-assisted extraction · Geospatial visualisation",service:"/services/dashboard-development",serviceLabel:"Dashboard development"},
{n:"06",type:"PREDICTIVE ANALYTICS · UGANDA",title:"Immunisation Defaulter Prediction",summary:"A predictive analytics workflow using longitudinal immunisation programme records to identify patterns associated with missed or delayed follow-up and support programme planning.",problem:"Immunisation teams need to prioritise follow-up for children at risk of missing scheduled doses while working with large, longitudinal service datasets.",scope:"A longitudinal Uganda programme dataset containing approximately 1,048,575 records, prepared for predictive feature engineering and model development.",method:"Data preparation, longitudinal feature engineering, supervised learning and automated model comparison using H2O AutoML, with performance assessment to inform model selection.",outputs:"A predictive modelling workflow with a reported final accuracy of 79.1% on the evaluated dataset. The result should be interpreted alongside class balance, validation design and the operational cost of missed and false alerts.",tools:"Python · H2O AutoML · Longitudinal data · Predictive modelling · Model evaluation",service:"/services/ai-machine-learning",serviceLabel:"AI & machine learning"}
];

const studySlugs:Record<string,string>={"01":"small-ruminants-methane-analytics","02":"indigenous-sheep-goat-phenotypic-analytics-mali","03":"date-palm-land-suitability-abu-dhabi","04":"soil-erosion-risk-assessment-central-asia","05":"eu-see-early-warning-dashboard","06":"immunisation-defaulter-prediction-uganda"};

const caseStudiesJsonLd={
  "@context":"https://schema.org",
  "@type":"CollectionPage",
  name:"Analytics and Data Science Case Studies",
  url:`${siteUrl}/case-studies`,
  description:"Selected applied analytics and research data science case studies by Richard Kyalo.",
  mainEntity:{
    "@type":"ItemList",
    itemListOrder:"https://schema.org/ItemListOrderAscending",
    numberOfItems:studies.length,
    itemListElement:studies.map((study,index)=>({
      "@type":"ListItem",
      position:index+1,
      item:{
        "@type":"CreativeWork",
        name:study.title,
        description:study.summary,
        keywords:study.tools,
        url:`${siteUrl}/case-studies#case-study-${study.n}`
      }
    }))
  }
};

export default function CaseStudies(){return <main className="editorial-page">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(caseStudiesJsonLd)}}/>
  <SiteHeader/>
  <section className="editorial-hero">
    <div className="section-kicker">APPLIED WORK · METHODS · DELIVERABLES</div>
    <h1>Evidence of analytical work.<br/><em>Built around real challenges.</em></h1>
    <p>Selected research and consultancy projects across livestock, agriculture, environmental systems, governance and public health. Each case study connects the challenge and data context to the analytical methods, outputs and documented evidence, without disclosing sensitive client information.</p>
  </section>
  <section className="editorial-content">
    <div className="case-study-portfolio-intro"><div><span>SELECTED PORTFOLIO</span><strong>06</strong><small>documented projects</small></div><p>Each project is presented through its problem context, data scope, analytical methods, outputs and interpretation. Select a study to explore the full technical account.</p></div><div className="case-study-list">{studies.map(s=><article className={`expanded-case portfolio-case portfolio-case-${s.n}`} id={`case-study-${s.n}`} key={s.n}>
      <div className="expanded-case-number">{s.n}</div>
      <div className="portfolio-case-art" aria-hidden="true"><div className="portfolio-art-grid"/><div className="portfolio-art-orbit orbit-a"/><div className="portfolio-art-orbit orbit-b"/><div className="portfolio-art-core"><span>{s.n}</span><small>RK / CASE</small></div><div className="portfolio-art-caption">{s.type.split(" · ")[0]}</div></div>
      <div className="expanded-case-main">
        <span>{s.type}</span>
        <h2><Link href={`/case-studies/${studySlugs[s.n]}`}>{s.title}</Link></h2>
        <p className="expanded-case-summary">{s.summary}</p>
        <details className="portfolio-case-details"><summary>Explore challenge, data, methods &amp; evidence</summary><div className="expanded-case-grid">
          <div><h3>Challenge</h3><p>{s.problem}</p></div>
          <div><h3>Data & analytical scope</h3><p>{s.scope}</p></div>
          <div><h3>Methods & analytical approach</h3><p>{s.method}</p></div>
          <div><h3>Outputs & evidence</h3><p>{s.outputs}</p></div>
        </div></details>
        <div className="expanded-case-tools">{s.tools}</div><p className="case-study-service-link"><Link href={`/case-studies/${studySlugs[s.n]}`}>Read full case study: methods, workflow and results ↗</Link></p>
        <p className="case-study-service-link">Related service: <Link href={s.service}>{s.serviceLabel} ↗</Link></p>
      </div>
    </article>)}</div>
    <p className="editorial-note">Quantitative results are included where documented in the underlying analyses. They should be interpreted in relation to data coverage, validation design and intended use. Client-sensitive information and unpublished materials are excluded.</p>
  </section>
  <section className="editorial-cta">
    <h2>Have a complex analytical challenge?</h2>
    <p>Let's discuss the research question, data context and outputs your organisation needs.</p>
    <Link href="/#contact">Start a conversation ↗</Link>
  </section>
  <SiteFooter/>
</main>}
