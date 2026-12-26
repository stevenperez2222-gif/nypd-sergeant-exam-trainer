const fs=require('fs');
const q=JSON.parse(fs.readFileSync(__dirname+'/questions.json','utf8'));
const ids=new Set(), prompts=new Map();
const errors=[];
for(const [i,x] of q.entries()){
  const label=x.id||`row ${i+1}`;
  if(!x.id||ids.has(x.id)) errors.push(`Missing/duplicate id: ${label}`); ids.add(x.id);
  const prompt=(x.prompt||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  if(!prompt) errors.push(`Missing prompt: ${label}`);
  if(prompts.has(prompt)) errors.push(`Duplicate normalized prompt: ${label} and ${prompts.get(prompt)}`); else prompts.set(prompt,label);
  if(!x.source||!x.sourceUrl||!/^https:\/\//.test(x.sourceUrl)) errors.push(`Missing/invalid source provenance: ${label}`);
  if(!x.topic||!['Easy','Medium','Hard','Expert'].includes(x.difficulty)) errors.push(`Missing topic/invalid difficulty: ${label}`);
  if(!Array.isArray(x.choices)||x.choices.length!==4||x.choices.some(c=>typeof c!=='string'||!c.trim())) errors.push(`Invalid four choices: ${label}`);
  if(Array.isArray(x.choices)&&new Set(x.choices.map(c=>c.trim().toLowerCase())).size!==4) errors.push(`Duplicate answer choices: ${label}`);
  if(!Number.isInteger(x.correct)||x.correct<0||x.correct>3) errors.push(`Invalid answer index: ${label}`);
  if(!x.explanation||!Array.isArray(x.why)||x.why.length!==4) errors.push(`Missing four explanations: ${label}`);
  if(Array.isArray(x.why)&&Number.isInteger(x.correct)&&x.why.length===4){
    if(!x.why[x.correct]?.startsWith('Correct.')) errors.push(`Correct-answer rationale mismatch: ${label}`);
    if(x.why.some((s,j)=>j!==x.correct&&!s?.startsWith('Incorrect.'))) errors.push(`Distractor rationale mismatch: ${label}`);
  }
}
if(errors.length){console.error(errors.join('\n'));process.exit(1)}
console.log(`PASS: ${q.length} questions; unique IDs and prompts; four distinct choices; four keyed rationales; HTTPS provenance fields.`);
