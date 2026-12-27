Deno.serve(async (req:Request)=>{
const headers={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, PUT, OPTIONS','Access-Control-Allow-Headers':'apikey, content-type, x-visitor','Cache-Control':'no-store'};
const reply=(value:unknown,status=200)=>Response.json(value,{status,headers});
if(req.method==='OPTIONS')return new Response(null,{status:204,headers});
if(req.method!=='GET'&&req.method!=='PUT')return reply({error:'method'},405);
try{
const keys=JSON.parse(Deno.env.get('SUPABASE_PUBLISHABLE_KEYS')||'{}');
const key=req.headers.get('apikey');if(!key||!Object.values(keys).includes(key))return reply({error:'key'},401);
const work=new URL(req.url).pathname.match(/\/likes\/([a-zA-Z0-9]{1,40})$/)?.[1];
const visitor=req.headers.get('x-visitor');if(!work||!visitor||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(visitor))return reply({error:'invalid'},400);
let liked=null;if(req.method==='PUT'){const body=await req.text();if(body.length>100)return reply({error:'invalid'},400);let parsed;try{parsed=JSON.parse(body)}catch{return reply({error:'invalid'},400)}if(typeof parsed?.liked!=='boolean')return reply({error:'invalid'},400);liked=parsed.liked;}
const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(visitor.toLowerCase()))),n=>n.toString(16).padStart(2,'0')).join('');
const secret=JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS')||'{}').default;
const legacy=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
if(!secret&&!legacy)return reply({error:'unavailable'},503);
const result=await fetch(Deno.env.get('SUPABASE_URL')+'/rest/v1/rpc/showcase_like',{method:'POST',headers:{apikey:secret||legacy,'Content-Type':'application/json',...(!secret?{Authorization:'Bearer '+legacy}:{})},body:JSON.stringify({p_work:work,p_visitor:hash,p_liked:liked})});
const value=await result.json();if(!result.ok)return reply({error:value.code==='22023'?'invalid':'unavailable'},value.code==='22023'?400:503);
return reply(value);
}catch{return reply({error:'unavailable'},503)}
});