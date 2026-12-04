import {env} from "cloudflare:workers";
export async function GET(r:Request){
if(!r.headers.get("oai-authenticated-user-id"))return new Response(null,{status:403});
const {results}=await env.DB.prepare("SELECT k,v FROM records").all<{k:string,v:string}>();
return Response.json(Object.fromEntries(results.map(x=>[x.k,JSON.parse(x.v)])),{headers:{"Cache-Control":"no-store"}})}
export async function POST(r:Request){
if(!r.headers.get("oai-authenticated-user-id")||r.headers.get("x-journal")!=="1")return new Response(null,{status:403});
const {k,v}=await r.json() as {k:string,v:unknown};
if(!/^[a-z0-9-]{1,90}$/.test(k)||JSON.stringify(v).length>80000)return new Response(null,{status:400});
await env.DB.prepare("INSERT OR REPLACE INTO records(k,v) VALUES(?,?)").bind(k,JSON.stringify(v)).run();
return Response.json(true)}
