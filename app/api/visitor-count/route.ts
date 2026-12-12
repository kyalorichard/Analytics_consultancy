import {NextRequest,NextResponse} from "next/server";

export const runtime="nodejs";
export const dynamic="force-dynamic";

function sameOrigin(request:NextRequest){
  const origin=request.headers.get("origin");
  if(!origin)return true;
  try{
    const parsed=new URL(origin);
    const host=request.headers.get("x-forwarded-host")||request.headers.get("host");
    return Boolean(host)&&parsed.host.toLowerCase()===host!.toLowerCase();
  }catch{return false;}
}

export async function POST(request:NextRequest){
  if(!sameOrigin(request))return NextResponse.json({error:"Invalid request origin."},{status:403});
  const supabaseUrl=process.env.SUPABASE_URL;
  const serviceKey=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if(!supabaseUrl||!serviceKey){
    console.error("Visitor counter configuration is incomplete.");
    return NextResponse.json({error:"Visitor count unavailable."},{status:503});
  }
  try{
    const response=await fetch(supabaseUrl.replace(/\/$/,"")+"/rest/v1/rpc/increment_site_visits",{
      method:"POST",
      headers:{"Content-Type":"application/json","apikey":serviceKey,"Authorization":"Bearer "+serviceKey},
      body:"{}",
      cache:"no-store"
    });
    if(!response.ok){
      console.error("Visitor counter update failed:",response.status,(await response.text()).slice(0,300));
      return NextResponse.json({error:"Visitor count unavailable."},{status:502});
    }
    const total=await response.json();
    return NextResponse.json({total:Number(total)},{headers:{"Cache-Control":"no-store"}});
  }catch(error){
    console.error("Visitor counter request failed:",error);
    return NextResponse.json({error:"Visitor count unavailable."},{status:502});
  }
}

export function GET(){
  return NextResponse.json({error:"Method not allowed."},{status:405,headers:{Allow:"POST"}});
}
