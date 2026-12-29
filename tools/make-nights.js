/* Works out the nights for Room on the Bed and writes them into minis-bed.js. Run it again only after changing a shape, a wish or a bed:
 * node tools/make-nights.js 5
 * node tools/make-nights.js check   only checks that every night can be solved */
if(process.argv[2]==='check'){const M=require('../minis-bed.js');let bad=0,c=0;M.NIGHTS.forEach((l,k)=>l.forEach(o=>{c++;const B=M.BEDS[k],g=M.grid(B,o.s);if(!o.p.every(i=>M.mood(B,o.s,i,g,o.p)==='ok'))bad++;const area=o.p.reduce((n,i)=>n+M.PETS[i].cells.length,4);if(g.filter(Boolean).length!==area)bad++;}));console.log(c,'nights checked, bad:',bad);process.exit(bad?1:0)}
const fs=require('fs'),f=require('path').join(__dirname,'../minis-bed.js');const M=require(f),{PETS,BEDS,solve}=M;
let seed=+process.argv[2]||7;const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},pk=a=>a[Math.floor(R()*a.length)];
const sh=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const ALL=Object.keys(PETS).filter(x=>x!=='bella');
const spec=[{n:5,slack:[4,8],sol:[20,1500],any:2},{n:7,slack:[2,4],sol:[8,300],any:1},{n:8,slack:[1,3],sol:[4,90],any:1,fix:'bella'}];
const size=l=>l.reduce((n,i)=>n+PETS[i].cells.length,0);
const out=spec.map((s,k)=>{const B=BEDS[k],free=B.w*B.h-4,got=[],used={},seen={};let tries=0;
 while(got.length<30&&tries++<2500000){
  let l=sh(ALL);{const lo=ALL.slice().sort((a,b)=>(used[a]||0)-(used[b]||0)).slice(0,6),f=pk(lo),need={kody:'charley',crosby:'thor',mstigger:'clyde'}[f];l=[...new Set([f,need,...l].filter(Boolean))].slice(0,s.n);}if(l.includes('kody')&&!l.includes('charley'))continue;if(l.includes('crosby')&&!l.includes('thor'))continue;
  if(l.includes('mstigger')&&!l.includes('clyde'))continue;if(l.includes('buttercup')&&!l.some(x=>PETS[x].cat))continue;
  if(l.filter(x=>PETS[x].rule[0]==='any').length>s.any)continue;
  const same={};if(l.some(x=>{const w=PETS[x].short;same[w]=(same[w]||0)+1;return same[w]>(k?3:2)}))continue;
  const all=s.fix?l.concat(s.fix):l,sl=free-size(all);if(sl<s.slack[0]||sl>s.slack[1])continue;
  const key=l.slice().sort().join();if(seen[key])continue;if(l.some(x=>(used[x]||0)>30*s.n/ALL.length*1.45))continue;seen[key]=1;
  let at={};if(s.fix){const p=PETS[s.fix];at[s.fix]=[Math.floor(R()*(B.w-p.w+1)),2+Math.floor(R()*(B.h-2))];}
  const r=solve(B,all,at,s.sol[1]+1,400000);if(r.steps>400000||r.found.length<s.sol[0]||r.found.length>s.sol[1])continue;
  l.forEach(x=>used[x]=(used[x]||0)+1);const o={p:sh(l).concat(s.fix||[]),s:pk(r.found)};if(s.fix)o.fix=s.fix;o.c=r.found.length;got.push(o);
 }
 console.log(k,got.length,tries,'solutions',got.map(g=>g.c).sort((a,b)=>a-b).join(' '),'\n  used',JSON.stringify(used),'missing',ALL.filter(x=>!used[x]).join());return got.map(({c,...g})=>g)});
const src=fs.readFileSync(f,'utf8');fs.writeFileSync(f,src.replace(/\/\*NIGHTS\*\/[\s\S]*?\/\*END\*\//,()=>'/*NIGHTS*/'+JSON.stringify(out).replace(/"([a-z]+)":/g,'$1:').replace(/\{p:/g,'\n  {p:')+'/*END*/'));
