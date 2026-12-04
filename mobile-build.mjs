import fs from 'node:fs'
fs.mkdirSync('dist/server',{recursive:true})
fs.mkdirSync('dist/.openai',{recursive:true})
fs.writeFileSync('dist/.openai/hosting.json',JSON.stringify({d1:'DB',r2:null,project_id:process.env.SITES_PROJECT_ID}))
fs.cpSync('drizzle','dist/.openai/drizzle',{recursive:true})
let html=fs.readFileSync('public/journal.html','utf8')
new Function(html.split('<script>')[1].split('</script>')[0])
let api=fs.readFileSync('app/api/journal/route.ts','utf8').split('\n').slice(1).join('\n').replaceAll('export async function','async function').replaceAll('r:Request','r').replace('<{k:string,v:string}>','').replace(' as {k:string,v:unknown}','')
fs.writeFileSync('dist/server/index.js','export default {async fetch(request,env){'+api+'\nif(new URL(request.url).pathname==="/api/journal")return request.method==="POST"?POST(request):GET(request);return new Response('+JSON.stringify(html)+',{headers:{"Content-Type":"text/html;charset=utf-8","Cache-Control":"no-store"}})}}')

