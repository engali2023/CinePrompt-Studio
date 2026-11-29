import {NextResponse} from 'next/server';
export async function POST(req:Request){
 try{
 const {apiKey,baseUrl,model,prompt}=await req.json();
 if(!apiKey||!baseUrl||!model||!prompt)return NextResponse.json({error:'Missing key, endpoint, model or prompt'}, {status:400});
 const url=String(baseUrl).replace(/\/$/,'')+'/chat/completions';
 const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+apiKey},body:JSON.stringify({model,messages:[{role:'system',content:'You are an expert cinematic prompt engineer, cinematographer and visual director. Produce detailed, production-ready prompts. Return only the prompt, structured with clear sections, in the language of the user prompt.'},{role:'user',content:prompt}],temperature:0.8}),signal:AbortSignal.timeout(60000)});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)return NextResponse.json({error:data?.error?.message||'Provider returned HTTP '+response.status},{status:response.status});
 return NextResponse.json({result:data?.choices?.[0]?.message?.content||'Empty response'});
 }catch(e:any){return NextResponse.json({error:e?.message||'Request failed'},{status:500});}
}