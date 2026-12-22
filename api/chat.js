const {authorized}=require('./_auth');let cache;
async function bank(){if(!cache)cache=fetch('https://raw.githubusercontent.com/stevenperez2222-gif/nypd-sergeant-exam-trainer/main/questions.json').then(r=>{if(!r.ok)throw Error('bank');return r.json()});return cache}
const words=s=>[...new Set((String(s||'').toLowerCase().match(/[a-z0-9-]{3,}/g)||[]).filter(x=>!['the','and','for','with','what','when','does','must','should','from','that','this','about','your'].includes(x)))];
module.exports=async(req,res)=>{
if(!authorized(req))return res.status(401).json({error:'Unlock the site first.'});
if(req.method!=='POST')return res.status(405).json({error:'Method not allowed'});
try{
let b=req.body;if(typeof b==='string')b=JSON.parse(b);let ms=(b.messages||[]).slice(-10).filter(m=>['user','assistant'].includes(m.role)&&typeof m.content==='string').map(m=>({role:m.role,content:m.content.slice(0,1400)}));
let question=[...ms].reverse().find(m=>m.role==='user')?.content;if(!question)return res.status(400).json({error:'Enter a question.'});
let qs=await bank(),w=words(question),hits=qs.map(q=>{let t=words([q.prompt,q.topic,q.explanation,q.source,...(q.why||[])].join(' '));return {q,n:w.filter(x=>t.includes(x)).length}}).filter(x=>x.n>0).sort((a,b)=>b.n-a.n).slice(0,6);
let refs=hits.map(({q},i)=>'REF '+(i+1)+' | '+q.source+' | '+q.topic+'\n'+q.prompt+'\nAnswer: '+q.choices[q.correct]+'\n'+q.explanation+'\n'+(q.why||[]).join(' / ')+'\nSource: '+(q.sourceUrl||'not provided')).join('\n\n');
let token=req.headers['x-vercel-oidc-token']||process.env.VERCEL_OIDC_TOKEN||process.env.AI_GATEWAY_API_KEY;if(!token)return res.status(503).json({error:'AI Gateway authentication is not enabled.'});
let sys='You are an NYPD Patrol Guide study tutor for Sergeant candidates. Use only the retrieved references as verified procedural evidence. Never invent steps, duties, timing, recipients, forms, or unit responsibilities. If references do not support an answer, say the current official PG text is needed and ask for its procedure/passage. Distinguish Sergeant duties from other ranks. Cite exact PG numbers/steps and source URLs only when supplied. Flag potentially stale information.\n\nRetrieved references:\n'+(refs||'No relevant bank references found.');
let r=await fetch('https://ai-gateway.vercel.sh/v1/chat/completions',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:JSON.stringify({model:'openai/gpt-5.4-mini',temperature:.2,max_tokens:850,messages:[{role:'system',content:sys},...ms]})});
let d=await r.json();if(!r.ok){console.error('Gateway',r.status,d);if(d?.error?.type==='customer_verification_required'||r.status===403)return res.status(503).json({error:'To activate the AI tutor, add a payment method to Vercel AI Gateway. No AI request can run until billing is verified: https://vercel.com/sgt-exam/~/ai-gateway?modal=add-credit-card.'});return res.status(502).json({error:r.status===402?'AI Gateway credits or budget need attention.':'AI service temporarily unavailable.'})}
res.setHeader('Cache-Control','no-store');return res.status(200).json({answer:d.choices?.[0]?.message?.content||'No answer returned.',matchedReferences:hits.length});
}catch(e){console.error(e);return res.status(502).json({error:'Could not answer. Please try again.'})}
};