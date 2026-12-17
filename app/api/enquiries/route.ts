import {createHash} from "node:crypto";
import {NextRequest,NextResponse} from "next/server";
export const runtime="nodejs";
const EMAIL_PATTERN=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SERVICES=new Set(["Consultancy assignments","Technical advisory","Research collaboration","Training & capacity development","AI & Machine Learning","Advanced Statistical Analytics","Geospatial & Earth Observation","Data Engineering","Dashboards & Business Intelligence","NLP & LLM Applications","MLOps & Model Lifecycle Engineering","Other","Research design, statistical analysis & scientific reporting","Monitoring, evaluation, learning & impact assessment","Technical advisory, independent review & quality assurance","Training, mentoring & capacity development","Proposal development & programme technical support","Embedded or retained analytical support","Other / not yet defined"]);
function clean(value:unknown,max:number){return typeof value==="string"?value.trim().slice(0,max):"";}
function escapeHtml(value:string){const entities:Record<string,string>={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};return value.replace(/[&<>"']/g,char=>entities[char]||char);}
function sameOrigin(request:NextRequest){const origin=request.headers.get("origin");if(!origin)return true;try{const parsed=new URL(origin);const host=request.headers.get("x-forwarded-host")||request.headers.get("host");return Boolean(host)&&parsed.host.toLowerCase()===host!.toLowerCase();}catch{return false;}}
export async function POST(request:NextRequest){
const length=Number(request.headers.get("content-length")||"0");if(length>12000)return NextResponse.json({error:"The submitted form is too large."},{status:413});
if(!sameOrigin(request))return NextResponse.json({error:"Invalid request origin."},{status:403});
let payload:Record<string,unknown>;try{payload=await request.json();}catch{return NextResponse.json({error:"Please submit a valid enquiry."},{status:400});}
if(clean(payload.website,200))return NextResponse.json({ok:true,notificationSent:false},{status:200});
if(payload.consent!==true)return NextResponse.json({error:"Please agree to the privacy notice before submitting."},{status:400});
const name=clean(payload.name,120);const email=clean(payload.email,254).toLowerCase();const organisation=clean(payload.organisation,160);const service=clean(payload.service,100);const message=clean(payload.message,5000);
if(name.length<2||!EMAIL_PATTERN.test(email)||!SERVICES.has(service)||message.length<10)return NextResponse.json({error:"Check your name, email, service and message. The message must contain at least 10 characters."},{status:400});
const supabaseUrl=process.env.SUPABASE_URL;const serviceKey=process.env.SUPABASE_SERVICE_ROLE_KEY;const resendKey=process.env.RESEND_API_KEY;const from=process.env.RESEND_FROM_EMAIL;const to=process.env.CONTACT_TO_EMAIL||"kyalorichard11@gmail.com";const salt=process.env.RATE_LIMIT_SALT;
if(!supabaseUrl||!serviceKey||!resendKey||!from||!to||!salt){console.error("Enquiry service configuration is incomplete.");return NextResponse.json({error:"The enquiry service is not configured yet. Please try again later."},{status:503});}
const forwarded=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()||"unknown";const ipHash=createHash("sha256").update(salt+":"+forwarded).digest("hex");
let enquiryId:string;
try{
const dbResponse=await fetch(supabaseUrl.replace(/\/$/,"")+"/rest/v1/rpc/create_enquiry",{method:"POST",headers:{"Content-Type":"application/json","apikey":serviceKey,"Authorization":"Bearer "+serviceKey},body:JSON.stringify({p_name:name,p_email:email,p_organisation:organisation||null,p_service:service,p_message:message,p_ip_hash:ipHash}),cache:"no-store"});
if(!dbResponse.ok){const detail=await dbResponse.text();if(detail.includes("RATE_LIMITED"))return NextResponse.json({error:"Too many enquiries have been submitted from this connection. Please wait 15 minutes and try again."},{status:429});console.error("Enquiry storage failed:",dbResponse.status,detail.slice(0,300));return NextResponse.json({error:"We could not save your enquiry. Please try again shortly."},{status:502});}
enquiryId=String(await dbResponse.json());
}catch(error){console.error("Enquiry storage request failed:",error);return NextResponse.json({error:"We could not save your enquiry. Please try again shortly."},{status:502});}
const html="<h2>New consultancy enquiry</h2><p><strong>Name:</strong> "+escapeHtml(name)+"</p><p><strong>Email:</strong> "+escapeHtml(email)+"</p><p><strong>Organisation:</strong> "+escapeHtml(organisation||"Not provided")+"</p><p><strong>Service:</strong> "+escapeHtml(service)+"</p><p><strong>Message:</strong></p><p>"+escapeHtml(message).replace(/\n/g,"<br>")+"</p><hr><p>Enquiry reference: "+escapeHtml(enquiryId)+"</p>";
let notificationSent=false;
try{const mailResponse=await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+resendKey},body:JSON.stringify({from:from,to:[to],reply_to:email,subject:"Website enquiry: "+service,html}),cache:"no-store"});notificationSent=mailResponse.ok;if(!mailResponse.ok)console.error("Enquiry notification failed:",mailResponse.status,(await mailResponse.text()).slice(0,300));}catch(error){console.error("Enquiry notification request failed:",error);}
return NextResponse.json({ok:true,notificationSent},{status:201});
}