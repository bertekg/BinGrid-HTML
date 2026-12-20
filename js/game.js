const $=document.getElementById('app');
const store={
 get(k,d){try{const v=localStorage.getItem('bingrid_'+k);return v===null?d:JSON.parse(v)}catch(e){return d}},
 set(k,v){try{localStorage.setItem('bingrid_'+k,JSON.stringify(v))}catch(e){}}
};
let lang=store.get('lang',(navigator.language||'en').slice(0,2));
if(!I18N[lang])lang='en';
let finished=store.get('finished',Array(120).fill(false));
let award=store.get('award',Array(6*20).fill(false)); // [pic*20 + row*5 + col]
const T=()=>I18N[lang];
const applyLang=()=>{document.documentElement.lang=lang;document.body.className='l-'+lang};
applyLang();
const el=(tag,attrs={},...kids)=>{const e=document.createElement(tag);
 for(const [k,v] of Object.entries(attrs)){if(k==='class')e.className=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(k==='style')e.style.cssText=v;else e[k]=v}
 kids.flat().forEach(c=>e.append(c));return e};
const show=(...nodes)=>{$.replaceChildren(...nodes)};
const bar=(title,onBack)=>el('div',{class:'bar'},el('button',{onclick:onBack},'←'),el('h2',{},title));
const points=()=>finished.filter(Boolean).length-award.filter(Boolean).length;
const levelName=i=>{let b,n;if(i<8){b=4;n=i+1}else if(i<24){b=6;n=i-7}else if(i<56){b=8;n=i-23}else{b=10;n=i-55}
 return T().nameCreated(b,String(n).padStart(2,'0'))};

function menu(){
 const t=T();
 show(el('div',{class:'menu'},
  el('img',{src:'img/icon.svg',alt:'BinGrid'}),el('h1',{},'BinGrid'),
  el('div',{class:'sub'},'decode(0101) = 5'),
  el('div',{class:'btns'},
   el('button',{onclick:()=>levelsPage(0)},t.play),
   el('button',{onclick:()=>randomMenu()},t.rand),
   el('button',{onclick:()=>tutorial(0)},t.tut),
   el('button',{onclick:()=>awards()},t.awd),
   el('button',{onclick:()=>options()},t.opt))));
}

function levelsPage(tab){
 const t=T(),ranges=[[0,8,4],[8,24,6],[24,56,8],[56,120,10]];
 const tabs=el('div',{class:'tabs'},ranges.map((r,k)=>el('button',{class:k===tab?'on':'',onclick:()=>levelsPage(k)},r[2]+'-bit')));
 const [a,b]=ranges[tab];
 const grid=el('div',{class:'grid'});
 for(let i=a;i<b;i++)grid.append(el('button',{class:finished[i]?'done':'',onclick:()=>playLevel(LEVELS[i][0],LEVELS[i][1],levelName(i),()=>{finished[i]=true;store.set('finished',finished)},()=>levelsPage(tab))},String(i-a+1)));
 show(bar(t.created,menu),tabs,el('div',{class:'scroll'},grid));
}

function randomMenu(msg=''){
 const t=T();
 const bits=el('input',{type:'number',value:store.get('rBits',4)}),words=el('input',{type:'number',value:store.get('rWords',1)});
 const err=el('div',{class:'err'});
 const validate=()=>{let m='';const b=parseInt(bits.value),w=parseInt(words.value);
  if(isNaN(b))m+=t.eBitsNo;else if(b<4)m+=t.eBitsLo;else if(b>10)m+=t.eBitsHi;
  if(isNaN(w))m+=t.eWordsNo;else if(w<1)m+=t.eWordsLo;else if(w>10)m+=t.eWordsHi;
  err.textContent=m;return m===''?[b,w]:null};
 bits.oninput=words.oninput=validate;
 const go=()=>{const v=validate();if(!v)return;const [b,w]=v;store.set('rBits',b);store.set('rWords',w);
  const max=2**b-1,list=[];while(list.length<w){const r=1+Math.floor(Math.random()*(max-1));if(!list.includes(r))list.push(r)}
  playLevel(b,list,t.nameRandom(w,b),null,randomMenu)};
 show(bar(t.randTitle,menu),el('div',{class:'field'},t.bitsLbl,bits),el('div',{class:'field'},t.wordsLbl,words),err,el('button',{onclick:go},t.create));
 validate();
}

function playLevel(nBits,words,name,onWin,onBack){
 const t=T(),state=words.map(()=>Array(nBits).fill(false));
 const n=words.length,cols=nBits+2.5;
 const puzzle=el('div',{class:'puzzle'});
 const board=el('div',{class:'board'},puzzle);
 const vals=[];
 const fit=()=>{const w=board.clientWidth,h=board.clientHeight;const cell=Math.max(16,Math.min(w/cols,h/(n+1),70));
  puzzle.style.gridTemplateColumns=`repeat(${nBits},${cell}px) ${cell*1.5}px`;puzzle.style.setProperty('--fs',cell*.45+'px')};
 for(let i=nBits-1;i>=0;i--)puzzle.append(el('div',{class:'hdr',style:'height:'+30+'px'},String(2**i)));
 puzzle.append(el('div'));
 words.forEach((w,j)=>{
  for(let i=nBits-1;i>=0;i--){const c=el('button',{class:'cell',onclick:()=>{state[j][i]=!state[j][i];c.classList.toggle('on',state[j][i]);check(j)}});puzzle.append(c)}
  const v=el('div',{class:'val'},String(w));vals[j]=v;puzzle.append(v)});
 const ok=words.map(()=>false);
 const check=j=>{ok[j]=state[j].every((s,i)=>s===(((words[j]>>i)&1)===1));vals[j].classList.toggle('ok',ok[j]);
  if(ok.every(Boolean))setTimeout(win,250)};
 const win=()=>{
  if(onWin)onWin();
  const txt=[...words].reverse().map(w=>w.toString(2).padStart(nBits,'0')+'[BIN]='+w+'[DEC]').join('\n');
  const ov=el('div',{class:'overlay'},el('div',{class:'dialog'},el('h2',{},t.done),el('pre',{},txt),el('div',{class:'row'},el('button',{onclick:()=>{ov.remove();onBack()}},t.ok))));
  document.body.append(ov)};
 show(bar(name,onBack),board);
 fit();addEventListener('resize',fit);
 const stop=new MutationObserver(()=>{if(!document.body.contains(puzzle)){removeEventListener('resize',fit);stop.disconnect()}});
 stop.observe($,{childList:true});
}

function tutorial(page){page=typeof page==='number'?page:0;
 const t=T();
 const pages=[t.p1,t.p2,t.p3,t.p4],txt=[t.info,t.modes,t.award,t.credits];
 const tabs=el('div',{class:'tabs'},pages.map((p,k)=>el('button',{class:k===page?'on':'',onclick:()=>tutorial(k)},p)));
 const body=el('div',{class:'scroll tut'},el('div',{class:'txt'},txt[page]));
 if(page===0)body.append(el('img',{src:'img/tutorial.svg',alt:''}));
 show(bar(t.tutTitle,menu),tabs,body);
}

function awards(){
 const t=T();
 const list=el('div',{class:'scroll'});
 for(let p=0;p<6;p++){
  const tiles=el('div',{class:'tiles'});
  const cap=el('p',{});
  const upd=()=>{const all=award.slice(p*20,p*20+20).every(Boolean);cap.textContent=all?PICS[p][lang]:'???';fb.disabled=!all};
  const fb=el('button',{onclick:()=>fullscreen(p)},t.full);
  for(let r=0;r<4;r++)for(let c=0;c<5;c++){const idx=p*20+r*5+c;
   const b=el('button',{class:award[idx]?'gone':'',onclick:()=>{if(!award[idx]&&points()>0){award[idx]=true;store.set('award',award);b.classList.add('gone');upd();info.textContent=t.canUncover(points())}}});tiles.append(b)}
  list.append(el('div',{class:'pic'},el('h3',{},t.pic+(p+1)),el('div',{class:'frame'},el('img',{src:`img/award${p+1}.jpg`,alt:''}),tiles),cap,el('div',{class:'row',style:'text-align:center'},fb)));
  upd();
 }
 const info=el('div',{style:'text-align:center;margin-bottom:8px'},t.canUncover(points()));
 show(bar(t.awTitle,menu),info,list);
}
function fullscreen(p){
 const t=T();
 const ov=el('div',{class:'overlay',onclick:()=>ov.remove()},el('div',{class:'dialog'},el('img',{src:`img/award${p+1}.jpg`,style:'max-width:100%;border-radius:8px'}),el('p',{},PICS[p][lang]),el('button',{},t.back)));
 document.body.append(ov);
}

const FLAGS={
pl:'<svg viewBox="0 0 28 20"><rect width="28" height="10" fill="#fff"/><rect y="10" width="28" height="10" fill="#dc143c"/></svg>',
es:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#c60b1e"/><rect y="5" width="30" height="10" fill="#ffc400"/></svg>',
de:'<svg viewBox="0 0 30 20"><rect width="30" height="7" fill="#000"/><rect y="7" width="30" height="6" fill="#dd0000"/><rect y="13" width="30" height="7" fill="#ffce00"/></svg>',
en:'<svg viewBox="0 0 60 40"><rect width="60" height="40" fill="#012169"/><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"/><path d="M0 0L60 40M60 0L0 40" stroke="#c8102e" stroke-width="3"/><path d="M30 0v40M0 20h60" stroke="#fff" stroke-width="12"/><path d="M30 0v40M0 20h60" stroke="#c8102e" stroke-width="7"/></svg>'};
Object.assign(FLAGS,FLAGS_EXTRA);
const flag=c=>{const s=document.createElement('span');s.className='flag';s.innerHTML=FLAGS[c];return s};
function options(){
 const t=T();
 show(bar(t.opt,menu),
  el('h3',{},t.lang),
  el('div',{class:'flags'},LANGS.map(([c,n])=>
   el('button',{class:lang===c?'on':'',onclick:()=>{lang=c;store.set('lang',lang);applyLang();options()}},flag(c),el('span',{class:'nm-'+c},n)))),
  el('hr'),
  el('button',{onclick:confirmClear},t.clear));
}
function confirmClear(){
 const t=T();
 const ov=el('div',{class:'overlay'},el('div',{class:'dialog'},el('p',{},t.sure),el('div',{class:'row'},
  el('button',{onclick:()=>{finished=Array(120).fill(false);award=Array(120).fill(false);store.set('finished',finished);store.set('award',award);ov.remove()}},t.yes),
  el('button',{onclick:()=>ov.remove()},t.no))));
 document.body.append(ov);
}
menu();

(function(){const c=document.createElement('canvas');c.id='rain';document.body.prepend(c);const x=c.getContext('2d');let cols,drops;const fs=16;
const size=()=>{c.width=innerWidth;c.height=innerHeight;cols=Math.ceil(c.width/fs);drops=Array.from({length:cols},()=>Math.random()*c.height/fs)};
size();addEventListener('resize',size);
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
setInterval(()=>{x.fillStyle='rgba(10,15,26,.12)';x.fillRect(0,0,c.width,c.height);x.fillStyle='#39ff88';x.font=fs+'px monospace';
for(let i=0;i<cols;i++){x.fillText(Math.random()<.5?'0':'1',i*fs,drops[i]*fs);if(drops[i]*fs>c.height&&Math.random()>.975)drops[i]=0;drops[i]++}},70)})();
