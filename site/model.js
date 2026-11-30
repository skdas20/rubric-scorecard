const decimal=/^(?:\d+(?:\.\d+)?|\.\d+)$/;
const safe=(text)=>text.trim().replace(/\r?\n/g,' ').replace(/[\\`*_{}\[\]()#+.!<>]/g,'\\$&');
export function analyze([title,text]){
 const rows=[],names=new Set();
 for(const [i,line] of text.split(/\r?\n/).entries()){
  if(!line.trim())continue;
  const [name,...values]=line.split('|').map((s)=>s.trim());
  const [weight,score,max]=values.map(Number);
  if(!name||names.has(name)||values.length!==3||values.some((v)=>!decimal.test(v)||!Number.isFinite(Number(v)))||weight<=0||max<=0||score>max||weight>1e9) throw new Error(`Line ${i+1}: enter a unique criterion, positive weight and maximum, and a score within range.`);
  names.add(name);rows.push({name,weight,score,max});
 }
 if(!rows.length)throw new Error('Enter at least one criterion.');
 const total=rows.reduce((sum,r)=>sum+r.weight,0);
 const contributions=rows.map((r)=>100*(r.score/r.max)*(r.weight/total));
 const weighted=contributions.reduce((sum,value)=>sum+value,0);
 return [`# ${safe(title)||'Rubric scorecard'}`,'',`Weighted score: ${weighted.toFixed(2)}%`,'',...rows.map((r,i)=>`- ${safe(r.name)}: ${r.score}/${r.max} · weight ${r.weight} · ${contributions[i].toFixed(2)} percentage points`),''].join('\n');
}
