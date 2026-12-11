export const runtime = "nodejs";

function esc(value: string) {
  return value.replace(/[^\x20-\x7E]/g, "-").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}
function text(x: number, y: number, value: string, size = 10, bold = false, color = "0.09 0.20 0.27") {
  return `BT ${color} rg /${bold ? "F2" : "F1"} ${size} Tf 1 0 0 1 ${x} ${y} Tm (${esc(value)}) Tj ET\n`;
}
function wrapped(x: number, y: number, value: string, max = 88, size = 9, leading = 14) {
  const words = value.split(/\s+/); let line = ""; let out = "";
  for (const word of words) {
    const next = line ? line + " " + word : word;
    if (next.length > max && line) { out += text(x, y, line, size); y -= leading; line = word; }
    else line = next;
  }
  if (line) out += text(x, y, line, size);
  return { stream: out, y: y - leading };
}
function heading(y: number, title: string) {
  return `0.09 0.55 0.34 rg 54 ${y-4} 4 17 re f\n` + text(68, y, title.toUpperCase(), 12, true, "0.03 0.17 0.24");
}
function pageOne() {
  let s = "0.03 0.17 0.24 rg 0 0 595 842 re f\n";
  s += "0.64 0.93 0.22 rg 54 765 48 4 re f\n";
  s += text(54, 735, "RK ANALYTICS CONSULTANCY", 10, true, "0.64 0.93 0.22");
  s += text(54, 665, "Turning complex data", 30, true, "1 1 1");
  s += text(54, 626, "into intelligent decisions.", 30, true, "1 1 1");
  s += text(54, 580, "CAPABILITY STATEMENT", 11, true, "0.64 0.93 0.22");
  let y = 545;
  let r = wrapped(54, y, "Research-led analytics, artificial intelligence and geospatial intelligence for complex organisational and development challenges.", 78, 12, 19); s += r.stream; y = r.y - 18;
  s += "0.08 0.29 0.35 rg 54 380 487 96 re f\n";
  s += text(72, 448, "CORE CAPABILITIES", 9, true, "0.64 0.93 0.22");
  s += text(72, 419, "STATISTICAL ANALYTICS   |   DATA SCIENCE & AI", 11, true, "1 1 1");
  s += text(72, 395, "GEOSPATIAL INTELLIGENCE   |   DIGITAL SOLUTIONS", 11, true, "1 1 1");
  s += text(54, 340, "WHO WE ARE", 12, true, "0.64 0.93 0.22");
  r = wrapped(54, 315, "RK Analytics Consultancy is an independent, research-led data science consultancy led by Richard Kyalo. It brings together advanced statistical methods, machine learning, geospatial analysis and digital delivery to help organisations make better use of data, strengthen research and develop practical decision-support solutions.", 91, 9, 15); s += r.stream;
  s += text(54, 195, "OUR VALUE", 12, true, "0.64 0.93 0.22");
  s += text(54, 169, "Scientific rigour", 10, true, "1 1 1");
  s += text(54, 151, "Transparent methods, validation and reproducible analysis.", 9, false, "0.88 0.93 0.94");
  s += text(310, 169, "Practical delivery", 10, true, "1 1 1");
  s += text(310, 151, "From research design to models, dashboards and handover.", 9, false, "0.88 0.93 0.94");
  s += text(54, 105, "Research institutions  |  Development organisations  |  Public sector  |  Businesses", 8, false, "0.88 0.93 0.94");
  return s;
}
function pageTwo() {
  let s = "0.96 0.98 0.97 rg 0 0 595 842 re f\n";
  s += text(54, 790, "CONSULTANCY SOLUTIONS", 22, true, "0.03 0.17 0.24");
  s += text(54, 764, "Specialist support organised around your organisation's challenge.", 10);
  const blocks = [
    ["01  ANALYTICS & RESEARCH CONSULTANCY","Research design, statistical analysis, experimental methods, longitudinal and repeated-measures modelling, statistical inference and scientific reporting."],
    ["02  AI & PREDICTIVE INTELLIGENCE","Machine learning, predictive modelling, forecasting, model evaluation, explainable AI, natural language processing and LLM-assisted analytical workflows."],
    ["03  GEOSPATIAL & ENVIRONMENTAL INTELLIGENCE","GIS, remote sensing, Earth observation, spatial statistics, environmental modelling, land suitability assessment and climate-related analysis."],
    ["04  DATA ENGINEERING & DIGITAL SOLUTIONS","Data preparation and integration, reproducible pipelines, analytical automation, interactive dashboards, data products and model lifecycle workflows."]
  ];
  let y = 710;
  for (const [h,b] of blocks) {
    s += "1 1 1 rg 54 "+(y-70)+" 487 88 re f\n0.84 0.90 0.88 RG 54 "+(y-70)+" 487 88 re S\n";
    s += text(70,y,h,10,true,"0.09 0.55 0.34");
    const r=wrapped(70,y-25,b,96,9,14);s+=r.stream;y-=112;
  }
  s += text(54, 224, "HOW ENGAGEMENTS WORK", 13, true, "0.03 0.17 0.24");
  const steps=[["1  UNDERSTAND","Clarify the problem, context, data and intended decision."],["2  SCOPE","Agree methods, deliverables, roles and timelines."],["3  DELIVER","Analyse, model, develop and review."],["4  HAND OVER","Communicate findings and document outputs."]];
  let x=54;
  for(const [h,b] of steps){
    s += "0.03 0.17 0.24 rg "+x+" 91 116 102 re f\n";
    s += text(x+9,170,h,8,true,"0.64 0.93 0.22");
    const r=wrapped(x+9,148,b,18,7,11);s+=r.stream;
    x+=123;
  }
  return s;
}
function pageThree() {
  let s = "0.96 0.98 0.97 rg 0 0 595 842 re f\n";
  s += text(54, 790, "LEADERSHIP & SELECTED EXPERIENCE", 19, true, "0.03 0.17 0.24");
  let r=wrapped(54,758,"Richard Kyalo is a data scientist and applied researcher specialising in spatial statistics, machine learning and data-driven research. His professional experience spans research institutions, international development and applied analytics roles.",90,9,14);s+=r.stream;
  s += heading(672,"Academic qualifications");
  s += text(68,645,"PhD - Spatial Statistics and Ecology | University of Bonn, Germany",9,true);
  s += text(68,623,"MSc - Applied Statistics | Jomo Kenyatta University of Agriculture and Technology",9);
  s += text(68,601,"BSc - Mathematics and Computer Science | Jomo Kenyatta University of Agriculture and Technology",9);
  s += heading(552,"Selected application areas");
  const items=[
    ["Methane Phenotype Analytics","Longitudinal livestock data, phenotype discovery, statistical modelling and ML benchmarking."],
    ["Date-Palm Land Suitability","GIS-based multi-criteria suitability assessment and cultivar-level machine learning."],
    ["Soil-Erosion Risk Assessment","RUSLE-based spatial modelling and comparative environmental assessment in Central Asia."],
    ["EU SEE Early Warning Mechanism","Interactive event-monitoring dashboard with NLP-assisted extraction and geographic analysis."],
    ["Early Warning & Text Analytics","Structuring multilingual event information for monitoring and analytical exploration."],
    ["Predictive Health Analytics","Predictive modelling and analytical workflows for programme and public-health data."]
  ];
  let y=525;
  for(let i=0;i<items.length;i+=2){
    const pair=[items[i],items[i+1]];
    for(let j=0;j<2;j++){
      const x=54+j*249;
      s += "0.91 0.96 0.94 rg "+x+" "+(y-65)+" 235 72 re f\n";
      s += text(x+10,y-13,pair[j][0],8,true,"0.03 0.17 0.24");
      const rr=wrapped(x+10,y-31,pair[j][1],39,7,10);s+=rr.stream;
    }
    y-=83;
  }
  s += heading(345,"Engagement models");
  s += text(68,319,"Consultancy assignments  |  Technical advisory  |  Research collaboration",9,true);
  s += text(68,300,"Training and capacity development",9,true);
  s += "0.03 0.17 0.24 rg 54 105 487 145 re f\n";
  s += text(72,222,"START A CONVERSATION",11,true,"0.64 0.93 0.22");
  s += text(72,195,"Email: kyalorichard11@gmail.com",10,true,"1 1 1");
  s += text(72,173,"WhatsApp: +254 710 359 903",10,false,"1 1 1");
  s += text(72,151,"GitHub: github.com/kyalorichard",10,false,"1 1 1");
  s += text(54,76,"Project summaries focus on methods and deliverables; confidential or unverified outcomes are not disclosed.",7,false,"0.35 0.45 0.49");
  return s;
}
export async function GET() {
  const streams=[pageOne(),pageTwo(),pageThree()];
  const objects:string[]=[];
  objects[1]="<< /Type /Catalog /Pages 2 0 R >>";
  objects[2]="<< /Type /Pages /Kids [5 0 R 7 0 R 9 0 R] /Count 3 >>";
  objects[3]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";
  objects[4]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>";
  streams.forEach((stream,i)=>{
    const pageId=5+i*2, contentId=pageId+1;
    objects[pageId]=`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`;
    objects[contentId]=`<< /Length ${Buffer.byteLength(stream,"ascii")} >>\nstream\n${stream}endstream`;
  });
  let pdf="%PDF-1.4\n%RKCapability\n"; const offsets=[0];
  for(let i=1;i<objects.length;i++){offsets[i]=Buffer.byteLength(pdf,"ascii");pdf+=`${i} 0 obj\n${objects[i]}\nendobj\n`;}
  const xref=Buffer.byteLength(pdf,"ascii");
  pdf+=`xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for(let i=1;i<objects.length;i++)pdf+=String(offsets[i]).padStart(10,"0")+" 00000 n \n";
  pdf+=`trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new Response(Buffer.from(pdf,"ascii"),{headers:{"Content-Type":"application/pdf","Content-Disposition":'attachment; filename="RK_Analytics_Consultancy_Capability_Statement.pdf"',"Cache-Control":"public, max-age=3600"}});
}
