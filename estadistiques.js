"use strict";
/* ================= ESTADÍSTIQUES ================= */
let VIS="res",RANG=30;
const DATA=k=>{const d=S.days[k];return d&&(d.mood||d.energy||d.sleep!=null||d.h||(d.sym||[]).length||d.flow);};
function rang(){const td=TODAY();let n=RANG;if(!n){const ks=Object.keys(S.days).filter(k=>S.days[k].mood||S.days[k].h||S.days[k].energy).sort();n=ks.length?Math.max(30,dn(td)-dn(ks[0])+1):30;}const a=[];for(let i=n-1;i>=0;i--)a.push(add(td,-i));return a;}
const vals=(ks,f)=>ks.map(k=>day(k)[f]).filter(v=>v!=null&&v!==0);
const falten=(n,m,q)=>'<p class="muted">'+tr("Quan tinguis "+m+" "+q+", això s'omplirà. En portes "+n+".","Once you have "+m+" "+q+", this will fill in. You have "+n+" so far.")+'</p>';
function vInsights(){
  let h=titol(tr("Dades","Insights"))+'<div class="seg">'+[["res",tr("Resum","Summary")],["hab",t("habits")],["ani",t("lMood")],["cic",t("cycle")]].map(([k,n])=>'<button class="'+(VIS===k?"on":"")+'" onclick="VIS=\''+k+'\';UI.obre={};render();scrollTo(0,0)">'+n+'</button>').join("")+'</div>';
  if(VIS==="hab"||VIS==="ani")h+='<div class="rng">'+[[30,"30 "+t("days")],[90,"90 "+t("days")],[365,tr("Un any","A year")],[0,tr("Tot","All")]].map(([n,x])=>'<button class="'+(RANG===n?"on":"")+'" onclick="RANG='+n+';render()">'+x+'</button>').join("")+'</div>';
  return h+{res:stRes,hab:stHab,ani:stAni,cic:stCic}[VIS]();
}

/* ---------- Resum ---------- */
function stRes(){
  const td=TODAY(),D=descobriments();
  let h='<section class="card">'+cap3(cap(fmt(td,{month:"long"})),"pla",tr("Cada fulla és un dia: com més hàbits fas, més gran és, i el color és el teu ànim (verd, bé; terra, malament). Les arrels són les ratxes dels teus hàbits: com més llargues, més fondes.","Each leaf is a day: the more habits you do, the bigger it is, and its colour is your mood (green, good; clay, bad). The roots are your habit streaks: the longer they are, the deeper they go."))+planta(td)+'</section>';
  h+='<section class="card">'+cap3(tr("El que he vist","What I've noticed"),"des",tr("Compara els dies que passa una cosa amb els que no, i només ensenya diferències clares amb prou dies a cada banda. Que dues coses coincideixin no vol dir que una provoqui l'altra.","It compares days when something happens with days when it doesn't, and only shows clear differences with enough days on each side. Two things going together doesn't mean one causes the other."));
  const nm=Object.values(S.days).filter(d=>d.mood).length;
  h+=D.length?D.slice(0,UI.obre.mesD?20:3).map(x=>'<div class="des"><p>'+x.t+'</p><small>'+x.n+'</small></div>').join("")+(D.length>3?'<button class="txt" onclick="UI.obre.mesD=!UI.obre.mesD;render()">'+(UI.obre.mesD?tr("Menys","Less"):tr("Tots","All")+" ("+D.length+")")+'</button>':""):nm<14?falten(nm,14,tr("dies amb l'ànim apuntat","days with your mood logged")):'<p class="muted">'+tr("De moment no hi ha cap patró clar. També és informació.","No clear pattern yet. That's information too.")+'</p>';
  h+='</section>';
  const w=add(td,-dow(td)),a=setm(w),b=setm(add(w,-7)),dif=(x,y,u)=>x==null?"—":nf(x,u==="%"?0:1)+(u||"")+(y==null||nf(x)===nf(y)?"":' <small>'+(x>y?"+":"−")+nf(Math.abs(x-y),u==="%"?0:1)+'</small>');
  h+='<section class="card">'+cap3(t("thisWeek"),"set",tr("El número petit és la diferència amb la setmana passada.","The small number is the difference from last week."))+'<div class="tres in"><div><b>'+dif(a.h,b.h,"%")+'</b><small>'+t("habits")+'</small></div><div><b>'+dif(a.m,b.m)+'</b><small>'+t("mood")+'</small></div><div><b>'+dif(a.s,b.s," h")+'</b><small>'+t("sleep")+'</small></div></div>'+
    '<button class="fila" onclick="SHEET={type:\'week\',w:\''+w+'\'};render()"><span>'+tr("Revisió de la setmana","Weekly review")+'</span>'+(S.weeks[w]?'<em>'+tr("feta","done")+'</em>':"")+ui("dre","s")+'</button>'+
    (Object.keys(S.weeks).filter(x=>x!==w).length?plec("rev",tr("Revisions passades","Past reviews"),()=>Object.keys(S.weeks).filter(x=>x!==w).sort().reverse().map(x=>'<button class="fila" onclick="SHEET={type:\'week\',w:\''+x+'\'};render()"><span>'+fmtShort(x)+' – '+fmtShort(add(x,6))+'</span>'+ui("dre","s")+'</button>').join("")):"")+'</section>';
  return h;
}
function setm(w){const ks=[0,1,2,3,4,5,6].map(i=>add(w,i)).filter(k=>k<=TODAY());let d=0,n=0;ks.forEach(k=>{const x=dayHabits(k);d+=x.done;n+=x.n;});return {h:n?d*100/n:null,m:mean(vals(ks,"mood")),e:mean(vals(ks,"energy")),s:mean(vals(ks,"sleep")),ks};}
/* La planta del mes */
function planta(td){
  const ini=td.slice(0,8)+"01",n=+td.slice(8),[y,m]=td.split("-").map(Number),dim=new Date(y,m,0).getDate(),SY=182;
  const P=u=>[160+13*Math.sin(u*5.2),SY-6-u*158];let s='<svg class="planta" viewBox="0 0 320 262" role="img" aria-label="'+tr("Planta del mes","This month's plant")+'">',st="M160 "+SY;
  const fi=Math.max(.05,n/dim);for(let i=1;i<=40;i++){const p=P(i/40*fi);st+="L"+p[0].toFixed(1)+" "+p[1].toFixed(1);}
  const R=S.habits.filter(x=>x.active&&isDaily(x)).map(x=>streak(x)).filter(Boolean).sort((a,b)=>b-a).slice(0,7);
  R.forEach((v,i)=>{const g=(i%2?1:-1)*Math.ceil(i/2),l=14+Math.min(1,v/45)*58,x=160+g*(14+l*.35);s+='<path d="M160 '+SY+'C'+(160+g*4)+' '+(SY+l*.5)+' '+(x-g*5)+' '+(SY+l*.45)+' '+x.toFixed(1)+' '+(SY+l).toFixed(1)+'" stroke="var(--ser2)" stroke-width="'+(2.6-i*.2).toFixed(1)+'" opacity=".8"/>';});
  s+='<path d="M40 '+SY+'H280" stroke="var(--line)"/><path d="'+st+'" stroke="var(--accent)" stroke-width="2.600"/>';
  for(let i=1;i<=n;i++){const k=add(ini,i-1),d=day(k),dh=dayHabits(k),f=dh.n?dh.done/dh.n:0,p=P(i/dim),e=i%2?1:-1;
    if(!f&&!d.mood){s+='<circle cx="'+(p[0]+e*5).toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="1.400" stroke="none" fill="var(--s0)"/>';continue;}
    const l=13+f*37,a=e>0?-24:204;s+='<path d="M0 0C'+l*.3+' '+-l*.3+' '+l*.75+' '+-l*.24+' '+l+' 0C'+l*.75+' '+l*.2+' '+l*.3+' '+l*.2+' 0 0Z" transform="translate('+p[0].toFixed(1)+' '+p[1].toFixed(1)+') rotate('+a+')'+(e>0?"":" scale(1 -1)")+'" fill="'+(d.mood?"var(--m"+d.mood+")":"var(--s2)")+'" stroke="var(--card)" stroke-width="1"><title>'+fmtShort(k)+'</title></path>';}
  return s+'</svg>';
}

/* ---------- Descobriments ---------- */
const sdev=a=>{const m=mean(a);return Math.sqrt(mean(a.map(x=>(x-m)*(x-m))));};
/* Diferència clara: 6 dies o més a cada banda, 0,3 punts o més i mida d'efecte mitjana */
function compara(si,no,min){if(si.length<6||no.length<6)return null;const d=mean(si)-mean(no),s=Math.sqrt((si.length*sdev(si)**2+no.length*sdev(no)**2)/(si.length+no.length))||.01,z=Math.abs(d)/(s*Math.sqrt(1/si.length+1/no.length));return Math.abs(d)>=(min||.3)&&Math.abs(d)/s>=.5&&z>=2.3?{d,z,n:si.length+no.length}:null;}
function descobriments(){
  const ks=Object.keys(S.days).filter(k=>k<=TODAY()).sort(),out=[],B=x=>'<b>'+x+'</b>',base=n=>tr("Basat en "+n+" dies","Based on "+n+" days"),mm=d=>d>0?tr("més alt","higher"):tr("més baix","lower"),ma=d=>d>0?tr("més alta","higher"):tr("més baixa","lower");
  const sep=(f,cond)=>{const a=[],b=[];ks.forEach(k=>{const v=day(k)[f];if(v==null)return;const c=cond(k);if(c==null)return;(c?a:b).push(v);});return [a,b];};
  S.habits.filter(x=>x.active).forEach(x=>{const N=B(esc(hname(x))),q=k=>shownOn(x,k)&&(!isDaily(x)||sched(x,k))?isDone(x,k):null;
    let r=compara(...sep("mood",q));if(r)out.push({z:r.z,t:tr("Els dies que fas "+N+", el teu ànim és "+nf(Math.abs(r.d))+" punts "+mm(r.d)+".","On days you do "+N+", your mood is "+nf(Math.abs(r.d))+" points "+mm(r.d)+"."),n:base(r.n)});
    r=compara(...sep("energy",k=>q(add(k,-1))));if(r)out.push({z:r.z-.3,t:tr("L'endemà de fer "+N+", tens l'energia "+nf(Math.abs(r.d))+" punts "+ma(r.d)+".","The day after "+N+", your energy is "+nf(Math.abs(r.d))+" points "+mm(r.d)+"."),n:base(r.n)});
    if(isDaily(x)){const w=[0,1,2,3,4,5,6].map(()=>[0,0]);ks.forEach(k=>{if(sched(x,k)&&k<TODAY()){w[dow(k)][1]++;if(isDone(x,k))w[dow(k)][0]++;}});const p=w.map((a,i)=>({i,n:a[1],p:a[1]?a[0]/a[1]:0})).filter(a=>a.n>=4);
      if(p.length>=5){p.sort((a,b)=>b.p-a.p);const a=p[0],b=p[p.length-1];if(a.p-b.p>=.45)out.push({z:2.2+(a.p-b.p),t:N+": "+tr("el teu millor dia és "+diaS(a.i)+" ("+Math.round(a.p*100)+"%) i el que més costa, "+diaS(b.i)+" ("+Math.round(b.p*100)+"%).","your best day is "+diaS(a.i)+" ("+Math.round(a.p*100)+"%) and the hardest is "+diaS(b.i)+" ("+Math.round(b.p*100)+"%)."),n:base(p.reduce((s,q)=>s+q.n,0))});}}
  });
  [["mood",tr("l'ànim","mood")],["energy",tr("l'energia","energy")]].forEach(([f,n])=>{const r=compara(...sep(f,k=>day(k).sleep==null?null:day(k).sleep>=7));if(r)out.push({z:r.z+.5,t:tr("Quan dorms "+B("7 hores o més")+", tens "+n+" "+nf(Math.abs(r.d))+" punts "+(f==="mood"?mm:ma)(r.d)+".","When you sleep "+B("7 hours or more")+", your "+n+" is "+nf(Math.abs(r.d))+" points "+mm(r.d)+"."),n:base(r.n)});});
  PHASES.forEach(p=>{const r=compara(...sep("mood",k=>{const c=cycleAt(k);return c?c.phase===p:null;}));if(r)out.push({z:r.z,t:tr("En fase "+B(L().phases[p].toLowerCase())+", el teu ànim és "+nf(Math.abs(r.d))+" punts "+mm(r.d)+" que la resta del cicle.","In the "+B(L().phases[p].toLowerCase())+" phase, your mood is "+nf(Math.abs(r.d))+" points "+mm(r.d)+" than the rest of your cycle."),n:base(r.n)});});
  symFin().slice(0,4).forEach(x=>out.push({z:2+x.c/x.n+x.c/10,t:B(esc(symName(x.s)))+tr(" et surt sobretot "," mostly shows up ")+x.q+".",n:tr("En "+x.c+" de "+x.n+" cicles","In "+x.c+" of "+x.n+" cycles")}));
  const r=compara(...sep("mood",k=>dow(k)>4));if(r)out.push({z:r.z-.5,t:tr("Els "+B("caps de setmana")+", el teu ànim és "+nf(Math.abs(r.d))+" punts "+mm(r.d)+".","On "+B("weekends")+", your mood is "+nf(Math.abs(r.d))+" points "+mm(r.d)+"."),n:base(r.n)});
  return out.sort((a,b)=>b.z-a.z);
}
const diaS=i=>fmt(add("2026-01-05",i),{weekday:"long"});
/* Finestres del cicle on es repeteix cada símptoma (mínim 2 cicles i la meitat dels observats) */
let _sf=null,_sfK="";
function symFin(){
  const st=cstats(),sig=JSON.stringify(S.days).length+"|"+TODAY()+S.lang+st.P.length;if(_sf&&_sfK===sig)return _sf;const C=[];
  st.P.forEach((p,i)=>{const nx=st.P[i+1],fi=nx?dn(nx.start)-1:Math.min(dn(TODAY()),dn(p.start)+60);if(nx&&dn(nx.start)-dn(p.start)>90)return;const o={L:nx?fi-dn(p.start)+1:null,D:{},ok:0};for(let n=dn(p.start);n<=fi;n++){const d=S.days[nk(n)];if(!d)continue;if(d.mood||d.energy||(d.sym||[]).length||d.h)o.ok++;(d.sym||[]).forEach(s=>(o.D[s]=o.D[s]||[]).push(n-dn(p.start)+1));}if(o.ok>=5)C.push(o);});
  const out=[],T=C.filter(c=>c.L);
  const cerca=(s,cs,ofs,f)=>{let b=null;if(cs.length<2)return b;const q={};ofs.forEach(o=>{q[o]=cs.filter(c=>(c.D[s]||[]).some(d=>Math.abs(f(c,d)-o)<=1)).length;if(!b||q[o]>b.c)b={o,c:q[o]};});if(b.c<2||b.c/cs.length<.5)return null;let a=b.o,z=b.o;while(q[a-1]===b.c)a--;while(q[z+1]===b.c)z++;return {s,a,z,c:b.c,n:cs.length};};
  const R=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
  [...new Set(C.flatMap(c=>Object.keys(c.D)))].forEach(s=>{const u=cerca(s,C,R(1,20),(c,d)=>d),v=cerca(s,T,R(-10,-1),(c,d)=>d-c.L-1);const x=v&&(!u||v.c/v.n>=u.c/u.n)?Object.assign(v,{ab:1}):u;if(!x||x.z-x.a>8)return;
    x.q=x.ab?(x.a===x.z?tr("uns "+-x.a+" dies abans de la regla","about "+-x.a+" days before your period"):tr("entre "+-x.a+" i "+-x.z+" dies abans de la regla","between "+-x.a+" and "+-x.z+" days before your period")):(x.a===x.z?tr("cap al dia "+x.a+" del cicle","around cycle day "+x.a):tr("entre els dies "+x.a+" i "+x.z+" del cicle","between cycle days "+x.a+" and "+x.z));out.push(x);});
  _sfK=sig;return _sf=out.sort((a,b)=>b.c/b.n-a.c/a.n||b.c-a.c);
}
/* Properes dates previstes per símptoma */
function previSim(){const pr=predictions(),ci=cycleAt(TODAY());if(!pr||!ci||cstats().irregular)return [];const td=TODAY();
  return symFin().map(x=>{let a,b;if(x.ab){a=add(pr.next,x.a);b=add(pr.next,x.z);}else{a=add(ci.start,x.a-1);b=add(ci.start,x.z-1);if(b<td){a=add(pr.next,x.a-1);b=add(pr.next,x.z-1);}}if(b<td)return null;return {s:x.s,a,q:a===b?fmtShort(a):fmtShort(a)+" – "+fmtShort(b)};}).filter(Boolean).sort((p,q)=>p.a<q.a?-1:1);}

/* ---------- Hàbits ---------- */
function taxa(x,ks){let a=0,b=0;if(isDaily(x))ks.forEach(k=>{if(!sched(x,k))return;const o=isDone(x,k);if(!o&&(day(k).soft||k===TODAY()))return;b++;if(o)a++;});
  else{const lo=pStart(x,x.since||S.created);let s=pStart(x,ks[0]),g=0;while(s<=TODAY()&&g++<400){if(s>=lo){const o=pMet(x,s);if(o||s!==pStart(x,TODAY())){b++;if(o)a++;}}s=pNext(x,s);}}return b?{p:a*100/b,a,b}:null;}
function stHab(){
  const ks=rang(),A=S.habits.filter(x=>x.active),n=ks.length,ant=RANG?ks.map(k=>add(k,-n)):null;let d=0,m=0,ple=0;ks.forEach(k=>{const x=dayHabits(k);d+=x.done;m+=x.n;if(x.n&&x.done===x.n)ple++;});
  let h='<div class="tres"><div><b>'+(m?Math.round(d*100/m)+"%":"—")+'</b><small>'+t("completion")+'</small></div><div><b>'+ple+'</b><small>'+tr("dies complets","full days")+'</small></div><div><b>'+Math.max(0,...A.filter(isDaily).map(bestStreak))+'</b><small>'+t("bestStreak")+'</small></div></div>';
  const files=(l)=>l.map(x=>{const q=taxa(x,ks),v=ant&&taxa(x,ant),df=q&&v&&v.b>=5?Math.round(q.p-v.p):0;return '<button class="hs" onclick="SHEET={type:\'hdet\',id:\''+x.id+'\'};render()">'+hic(x)+'<span class="g"><span>'+esc(hname(x))+(Math.abs(df)>=5?' <small>'+(df>0?"+":"−")+Math.abs(df)+'</small>':"")+'</span>'+barra(q?q.p:0)+'</span><b>'+(q?Math.round(q.p)+"%":"—")+'</b></button>';}).join("");
  h+='<section class="card">'+cap3(t("habits"),"hab",tr("Percentatge de dies que l'has fet, sense comptar els dies suaus. El número petit és el canvi respecte al període anterior. Toca un hàbit per veure'l a fons.","Share of days you did it, not counting gentle days. The small number is the change from the previous period. Tap a habit to see it in depth."))+files(A.filter(isDaily))+(A.some(x=>!isDaily(x))?'<h4>'+t("periodic")+'</h4>'+files(A.filter(x=>!isDaily(x))):"")+'</section>';
  const w=[0,1,2,3,4,5,6].map(()=>[0,0]);ks.forEach(k=>{const x=dayHabits(k);w[dow(k)][0]+=x.done;w[dow(k)][1]+=x.n;});
  if(w.some(x=>x[1]))h+='<section class="card"><div class="ch"><h3>'+tr("Per dia de la setmana","By weekday")+'</h3></div>'+cols(w.map((x,i)=>({v:x[1]?x[0]*100/x[1]:null,l:L().wd[i],tx:x[1]?Math.round(x[0]*100/x[1])+"%":""})),100)+'</section>';
  // parelles
  const D=A.filter(isDaily),pa=[];for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){let a=0,b=0,c=0,e=0;ks.forEach(k=>{if(!sched(D[i],k)||!sched(D[j],k))return;const p=isDone(D[i],k),q=isDone(D[j],k);if(p&&q)a++;else if(p)b++;else if(q)c++;else e++;});const s=a+b,z=c+e;if(s>=6&&z>=6){const l=a/s-c/z;if(l>=.3)pa.push({l,i:D[i],j:D[j],p:a/s,q:c/z});}}
  if(pa.length)h+='<section class="card">'+cap3(tr("Van junts","They go together"),"par",tr("Quan fas el primer, fas el segon molt més sovint que els dies que no el fas. Serveix per encadenar hàbits.","When you do the first, you do the second far more often than on days you don't. Useful for stacking habits."))+pa.sort((a,b)=>b.l-a.l).slice(0,3).map(x=>'<div class="kv"><span>'+esc(hname(x.i))+' + '+esc(hname(x.j))+'</span><b>'+Math.round(x.p*100)+'% <small>'+tr("en lloc de ","vs ")+Math.round(x.q*100)+'%</small></b></div>').join("")+'</section>';
  return h;
}
const cols=(a,mx,c)=>'<div class="cols">'+a.map(x=>'<div><small>'+(x.tx||"")+'</small><span><i style="height:'+(x.v==null?0:Math.max(3,x.v*100/mx))+'%'+(c||x.c?";background:"+(x.c||c):"")+'"></i></span><b>'+x.l+'</b></div>').join("")+'</div>';
function habitDet(id){
  const x=S.habits.find(h=>h.id===id),td=TODAY(),all=Object.keys(S.days).filter(k=>k<=td&&k>=(x.since||S.created));let tot=0;Object.keys(S.days).forEach(k=>{if(isDone(x,k))tot++;});
  const q=taxa(x,Array.from({length:90},(_,i)=>add(td,i-89))),u=isDaily(x)?nd:n=>plu(n,x.freq==="week"?tr("setmana","week"):tr("mes","month"),x.freq==="week"?tr("setmanes","weeks"):tr("mesos","months"));
  let h='<div class="tres"><div><b>'+streak(x)+'</b><small>'+t("curStreak")+'</small></div><div><b>'+bestStreak(x)+'</b><small>'+t("bestStreak")+'</small></div><div><b>'+tot+'</b><small>'+tr("vegades en total","times in total")+'</small></div></div>';
  const ini=add(td,-dow(td)-25*7);let g='<div class="mapa">';for(let k=ini;k<=add(td,6-dow(td));k=add(k,1)){const v=((day(k).h)||{})[x.id]||0,f=x.type==="count"?Math.min(1,v/(x.target||1)):v?1:0;g+='<i class="'+(k>td||k<(x.since||S.created)&&!f?"x":"")+'"'+(f?' style="background:var(--h'+Math.max(1,Math.ceil(f*4))+')"':"")+' title="'+fmtShort(k)+'"></i>';}
  h+='<section class="card"><div class="ch"><h3>'+tr("Últims sis mesos","Last six months")+'</h3></div>'+g+'</div></section>';
  if(isDaily(x)){const w=[0,1,2,3,4,5,6].map(()=>[0,0]);all.forEach(k=>{if(sched(x,k)){w[dow(k)][1]++;if(isDone(x,k))w[dow(k)][0]++;}});h+='<section class="card"><div class="ch"><h3>'+tr("Per dia de la setmana","By weekday")+'</h3></div>'+cols(w.map((a,i)=>({v:a[1]?a[0]*100/a[1]:null,l:L().wd[i],tx:a[1]?Math.round(a[0]*100/a[1])+"%":""})),100)+'</section>';}
  const pf=PHASES.map(p=>[p,0,0]);all.forEach(k=>{const c=cycleAt(k);if(!c||!isDaily(x)||!sched(x,k))return;const o=pf.find(a=>a[0]===c.phase);o[2]++;if(isDone(x,k))o[1]++;});
  if(pf.filter(a=>a[2]>=4).length>1)h+='<section class="card"><div class="ch"><h3>'+tr("Segons la fase del cicle","By cycle phase")+'</h3></div>'+pf.filter(a=>a[2]>=4).map(a=>'<div class="br"><span>'+punt(a[0])+L().phases[a[0]]+'</span>'+barra(a[1]*100/a[2],PHCOL[a[0]])+'<b>'+Math.round(a[1]*100/a[2])+'%</b></div>').join("")+'</section>';
  const D=descobriments().filter(d=>d.t.includes("<b>"+esc(hname(x))+"</b>"));if(D.length)h+='<section class="card">'+D.map(d=>'<div class="des"><p>'+d.t+'</p><small>'+d.n+'</small></div>').join("")+'</section>';
  return {title:esc(hname(x)),body:(x.desc?'<p class="sub dsc">'+esc(x.desc)+'</p>':"")+h+'<p class="muted">'+(q?tr("Els últims 90 dies: ","Last 90 days: ")+q.a+tr(" de "," of ")+u(q.b)+".":"")+'</p><button class="btn" onclick="HF=null;SHEET={type:\'habit\',id:\''+x.id+'\'};render()">'+t("editHabit")+'</button>'};
}

/* ---------- Ànim ---------- */
function stAni(){
  const ks=rang(),M=vals(ks,"mood"),E=vals(ks,"energy"),Z=vals(ks,"sleep");
  if(M.length<3)return '<section class="card">'+falten(M.length,3,tr("dies amb l'ànim apuntat en aquest període","days with your mood logged in this period"))+'</section>';
  let h='<div class="tres"><div><b>'+nf(mean(M))+'</b><small>'+t("mood")+' /5</small></div><div><b>'+(E.length?nf(mean(E)):"—")+'</b><small>'+t("energy")+' /5</small></div><div><b>'+(Z.length?nf(mean(Z))+" h":"—")+'</b><small>'+t("sleep")+'</small></div></div>';
  const n=ks.length,w=Math.max(3,Math.round(n/60)),X=i=>14+i/(n-1)*300,Y=v=>104-(v-1)*23,lin=(f,c,ds)=>{let p="",pen=false;ks.forEach((k,i)=>{const a=[];for(let j=Math.max(0,i-w);j<=Math.min(n-1,i+w);j++){const v=day(ks[j])[f];if(v)a.push(v);}if(a.length>=2){p+=(pen?"L":"M")+X(i).toFixed(1)+" "+Y(mean(a)).toFixed(1);pen=true;}else pen=false;});return '<path d="'+p+'" stroke="'+c+'" stroke-width="2.200"'+(ds?' stroke-dasharray="1 5"':"")+'/>';};
  h+='<section class="card">'+cap3(tr("Evolució","Trend"),"evo",tr("Les línies suavitzen el dia a dia per veure la tendència. Els punts són cada dia.","The lines smooth out day-to-day changes to show the trend. Dots are single days."))+'<svg class="gr" viewBox="0 0 320 126">'+[1,3,5].map(v=>'<path d="M14 '+Y(v)+'H314" stroke="var(--grid)"/><text x="0" y="'+(Y(v)+4)+'">'+v+'</text>').join("")+(n<=95?ks.map((k,i)=>day(k).mood?'<circle cx="'+X(i).toFixed(1)+'" cy="'+Y(day(k).mood)+'" r="'+(n>40?1.8:2.6)+'" stroke="none" fill="var(--m'+day(k).mood+')"/>':"").join(""):"")+(E.length>4?lin("energy","var(--ser2)",1):"")+lin("mood","var(--accent)")+'<text x="14" y="124">'+fmtShort(ks[0])+'</text><text x="314" y="124" text-anchor="end">'+t("today").toLowerCase()+'</text></svg><div class="lleg"><span><i style="background:var(--accent)"></i>'+t("mood")+'</span>'+(E.length>4?'<span><i style="background:var(--ser2)"></i>'+t("energy")+'</span>':"")+'</div></section>';
  const ct=[1,2,3,4,5].map(v=>M.filter(x=>x===v).length);
  h+='<section class="card"><div class="ch"><h3>'+tr("Com han estat els dies","How your days were")+'</h3></div><div class="apil">'+ct.map((c,i)=>c?'<i style="flex:'+c+';background:var(--m'+(i+1)+')"></i>':"").join("")+'</div>'+ct.map((c,i)=>c?'<div class="kv"><span><i class="pt" style="background:var(--m'+(i+1)+')"></i>'+L().moodL[i]+'</span><b>'+nd(c)+'</b></div>':"").reverse().join("")+'</section>';
  const wd=[0,1,2,3,4,5,6].map(i=>ks.filter(k=>dow(k)===i&&day(k).mood).map(k=>day(k).mood));
  if(M.length>=14)h+='<section class="card"><div class="ch"><h3>'+tr("Ànim per dia de la setmana","Mood by weekday")+'</h3></div>'+cols(wd.map((a,i)=>({v:a.length?mean(a):null,l:L().wd[i],tx:a.length?nf(mean(a)):"",c:a.length?"var(--m"+Math.round(mean(a))+")":""})),5)+'</section>';
  const bz=[["<6",0,6],["6–7",6,7],["7–8",7,8],["8–9",8,9],["9+",9,99]].map(([l,a,b])=>[l,ks.filter(k=>{const d=day(k);return d.mood&&d.sleep!=null&&d.sleep>=a&&d.sleep<b;}).map(k=>day(k).mood)]);
  if(bz.filter(x=>x[1].length>=2).length>=2)h+='<section class="card">'+cap3(tr("Hores de son i ànim","Hours of sleep and mood"),"son",tr("Ànim mitjà segons les hores que vas dormir. Només surten les franges amb dos dies o més.","Average mood by how long you slept. Only ranges with two or more days are shown."))+cols(bz.map(([l,a])=>({v:a.length>1?mean(a):null,l,tx:a.length>1?nf(mean(a)):""})),5)+'</section>';
  const fc={};ks.forEach(k=>(day(k).feel||[]).forEach(f=>{(fc[f]=fc[f]||[]).push(day(k).mood||0);}));const fe=Object.entries(fc).sort((a,b)=>b[1].length-a[1].length);
  if(fe.length)h+='<section class="card"><div class="ch"><h3>'+t("feelings")+'</h3></div>'+fe.slice(0,UI.obre.totF?99:5).map(([f,a])=>'<div class="br"><span>'+esc(feelName(f))+'</span>'+barra(a.length*100/fe[0][1].length)+'<b>'+a.length+'</b></div>').join("")+(fe.length>5?'<button class="txt" onclick="UI.obre.totF=!UI.obre.totF;render()">'+(UI.obre.totF?tr("Menys","Less"):tr("Totes","All"))+'</button>':"")+'</section>';
  const yr=UI.yr||TODAY().slice(0,4),y0=+TODAY().slice(0,4);let px='<div class="pix">';for(let m=1;m<=12;m++){const dm=new Date(+yr,m,0).getDate();px+='<b>'+new Intl.DateTimeFormat(loc(),{month:"narrow"}).format(new Date(+yr,m-1,15))+'</b>';for(let d=1;d<=31;d++){const v=d<=dm&&day(yr+"-"+pad(m)+"-"+pad(d)).mood;px+='<i'+(d>dm?' class="x"':v?' style="background:var(--m'+v+')"':"")+'></i>';}}
  const hiHa=y=>Object.keys(S.days).some(k=>k.startsWith(y+"-")&&S.days[k].mood);
  return h+'<section class="card"><div class="ch"><h3>'+tr("L'any ","Year ")+yr+'</h3><span class="dr">'+(hiHa(+yr-1)?'<button class="rod" onclick="UI.yr=\''+(+yr-1)+'\';render()" aria-label="'+(+yr-1)+'">'+ui("esq")+'</button>':"")+(+yr<y0?'<button class="rod" onclick="UI.yr=\''+(+yr+1)+'\';render()" aria-label="'+(+yr+1)+'">'+ui("dre")+'</button>':"")+'</span></div>'+px+'</div></section>';
}

/* ---------- Cicle ---------- */
function stCic(){
  const st=cstats();if(!st.P.length)return '<section class="card"><p>'+t("setupCycleSub")+'</p><button class="btn pri" onclick="go(\'cycle\')">'+t("setupCycle")+'</button></section>';
  let h='<div class="tres"><div><b>'+st.avg+'</b><small>'+tr("dies de cicle","day cycle")+'</small></div><div><b>'+st.plen+'</b><small>'+tr("dies de regla","period days")+'</small></div><div><b>'+(st.rl.length>1?st.mn+"–"+st.mx:"—")+'</b><small>'+tr("més curt i més llarg","shortest & longest")+'</small></div></div>';
  const N=[];for(let i=0;i<st.P.length-1;i++){const l=dn(st.P[i+1].start)-dn(st.P[i].start);if(l<=90)N.push({k:st.P[i].start,l,n:st.P[i].n});}
  if(N.length){const u=N.slice(-10),mx=Math.max(...u.map(x=>x.l));h+='<section class="card">'+cap3(tr("Durada dels cicles","Cycle length"),"dur",tr("Cada barra és un cicle i la part fosca són els dies de regla. En una persona adulta solen durar de 24 a 38 dies (criteris FIGO). Si els teus en surten sovint, és útil comentar-ho a la consulta.","Each bar is a cycle and the dark part is your period. In adults they usually last 24 to 38 days (FIGO criteria). If yours are often outside that, it's worth mentioning to your doctor."))+u.map(x=>'<div class="br"><span>'+fmt(x.k,{month:"short",year:"2-digit"})+'</span><span class="tr dbl"><i style="width:'+x.l*100/mx+'%"></i><i class="r" style="width:'+x.n*100/mx+'%"></i></span><b>'+x.l+'</b></div>').join("")+'</section>';}
  // mapa de símptomes
  const C=[];st.P.forEach((p,i)=>{const nx=st.P[i+1],l=nx?dn(nx.start)-dn(p.start):dn(TODAY())-dn(p.start)+1;if(l<=60)C.push([p.start,l]);});
  const co=symCount(),sy=Object.keys(co).sort((a,b)=>co[b]-co[a]),ml=Math.min(42,Math.max(28,...C.map(c=>c[1])));
  h+='<section class="card">'+cap3(tr("Símptomes al llarg del cicle","Symptoms across the cycle"),"map",tr("Cada columna és un dia del cicle, començant per la regla. Com més fosc, en més cicles t'ha sortit aquell dia.","Each column is a cycle day, starting with your period. The darker it is, the more cycles you've had it on that day."));
  if(!sy.length)h+='<p class="muted">'+tr("Apunta símptomes a Avui, a «Regla i símptomes». En pots escriure qualsevol.","Log symptoms in Today, under “Period & symptoms”. You can type any.")+'</p>';
  else{h+=sy.slice(0,UI.obre.totS?99:6).map(s=>{const a=Array(ml).fill(0);C.forEach(([k,l])=>{for(let d=0;d<Math.min(l,ml);d++)if((day(add(k,d)).sym||[]).includes(s))a[d]++;});const m=Math.max(1,...a);return '<div class="sm"><span>'+esc(symName(s))+'<small>'+nd(co[s])+'</small></span><div style="grid-template-columns:repeat('+ml+',1fr)">'+a.map((v,i)=>'<i'+(v?' style="background:var(--p'+(m===1?2:Math.max(1,Math.ceil(v/m*3)))+')"':"")+' title="'+t("cycDay",i+1)+'"></i>').join("")+'</div></div>';}).join("")+'<div class="eix"><span>1</span><span>'+Math.round(ml/2)+'</span><span>'+ml+'</span></div>'+(sy.length>6?'<button class="txt" onclick="UI.obre.totS=!UI.obre.totS;render()">'+(UI.obre.totS?tr("Menys","Less"):tr("Tots","All")+" ("+sy.length+")")+'</button>':"");
    const F=symFin();if(F.length)h+='<h4>'+tr("Es repeteixen","They repeat")+'</h4>'+F.slice(0,4).map(x=>'<div class="des"><p><b>'+esc(symName(x.s))+'</b> '+x.q+'</p><small>'+tr(x.c+" de "+x.n+" cicles",x.c+" of "+x.n+" cycles")+'</small></div>').join("");}
  h+='</section>';
  const B={};PHASES.forEach(p=>B[p]={mood:[],energy:[],sleep:[],pain:[]});Object.keys(S.days).forEach(k=>{const c=cycleAt(k);if(c)for(const f in B[c.phase])if(day(k)[f]!=null)B[c.phase][f].push(day(k)[f]);});
  const Q=UI.qf||"mood",has=PHASES.filter(p=>B[p][Q].length>=2);
  h+='<section class="card"><div class="ch"><h3>'+tr("Per fase","By phase")+'</h3></div><div class="seg">'+[["mood",t("lMood")],["energy",t("energy")],["sleep",t("sleep")],["pain",tr("Dolor","Pain")]].map(([k,n])=>'<button class="'+(Q===k?"on":"")+'" onclick="UI.qf=\''+k+'\';render()">'+n+'</button>').join("")+'</div>'+(has.length?has.map(p=>{const v=mean(B[p][Q]);return '<div class="br"><span>'+punt(p)+L().phases[p]+'</span>'+barra(v*100/(Q==="sleep"?10:5),PHCOL[p])+'<b>'+nf(v)+'</b></div>';}).join(""):falten(0,2,tr("dies apuntats en alguna fase","days logged in a phase")))+'</section>';
  const fd=[];st.P.forEach(p=>{for(let i=0;i<Math.min(p.n,8);i++){const v=day(add(p.start,i)).flow;if(v)(fd[i]=fd[i]||[]).push(v);}});
  if(st.P.length>=2)h+='<section class="card">'+cap3(tr("Com és la teva regla","What your period is like"),"reg",tr("Intensitat mitjana de cada dia de regla: 2 lleugera, 3 mitjana, 4 abundant.","Average flow on each period day: 2 light, 3 medium, 4 heavy."))+cols(Array.from(fd,(a,i)=>({v:a?mean(a):null,l:i+1,tx:a?nf(mean(a)):""})),4,"var(--bad)")+'</section>';
  return h+'<button class="linia" onclick="SHEET={type:\'inf\'};render()"><span class="num">'+ui("full")+'</span><span class="g"><b>'+tr("Informe per a la ginecòloga","Report for your gynaecologist")+'</b></span>'+ui("dre","s")+'</button>';
}

/* ================= REVISIÓ SETMANAL ================= */
function weekSheet(w){
  const a=setm(w),r=S.weeks[w]||{},m=a.ks.filter(k=>day(k).mood).sort((x,y)=>day(y).mood-day(x).mood)[0],dh=a.ks.map(k=>[k,dayHabits(k)]).filter(x=>x[1].n).sort((x,y)=>y[1].done/y[1].n-x[1].done/x[1].n)[0];
  const q=(k,n)=>'<label>'+n+'<textarea rows="3" oninput="setWeek(\''+w+'\',\''+k+'\',this.value)">'+esc(r[k]||"")+'</textarea></label>';
  return {title:fmtShort(w)+" – "+fmtShort(add(w,6)),body:'<div class="tres"><div><b>'+(a.h!=null?Math.round(a.h)+"%":"—")+'</b><small>'+t("habits")+'</small></div><div><b>'+(a.m!=null?nf(a.m):"—")+'</b><small>'+t("mood")+'</small></div><div><b>'+(a.s!=null?nf(a.s)+" h":"—")+'</b><small>'+t("sleep")+'</small></div></div>'+
    ((m||dh)&&a.ks.length>2?'<p class="sub">'+(m?tr("El dia amb més bon ànim va ser "+diaS(dow(m))+". ","Your best mood was on "+diaS(dow(m))+". "):"")+(dh&&dh[1].done?tr("Amb més hàbits, "+diaS(dow(dh[0]))+".","Most habits, "+diaS(dow(dh[0]))+"."):"")+'</p>':"")+
    q("g",tr("Tres coses que agraeixo","Three things I'm grateful for"))+q("b",tr("Què m'ha anat bé","What went well"))+q("n",tr("Una cosa que vull per a la setmana que ve","One thing I want for next week"))+'<div class="row"><button class="btn pri" onclick="closeSheet()">'+tr("Fet","Done")+'</button></div>'};
}
let wkT;function setWeek(w,k,v){const r=S.weeks[w]||(S.weeks[w]={});if(v.trim())r[k]=v;else delete r[k];if(!Object.keys(r).length)delete S.weeks[w];clearTimeout(wkT);wkT=setTimeout(save,300);}

/* ================= INFORME ================= */
function informe(){
  const st=cstats(),n=Math.min(12,st.P.length),P=st.P.slice(-n),l=[];l.push(tr("REGISTRE DEL CICLE","CYCLE RECORD")+(S.name?" · "+S.name:""),fmt(TODAY(),{day:"numeric",month:"long",year:"numeric"}),"");
  l.push(tr("Durada mitjana del cicle: ","Average cycle length: ")+nd(st.avg)+(st.rl.length>1?" ("+tr("de ","from ")+st.mn+tr(" a "," to ")+st.mx+")":""),tr("Durada mitjana de la regla: ","Average period length: ")+nd(st.plen),"");
  l.push(tr("REGLES","PERIODS"));P.slice().reverse().forEach(p=>{const i=st.P.indexOf(p),nx=st.P[i+1],o=cycleOv(i),dol=[],fl=[];for(let j=0;j<p.n;j++){const d=day(add(p.start,j));if(d.pain)dol.push(d.pain);if(d.flow===4)fl.push(1);}
    l.push("· "+fmt(p.start,{day:"numeric",month:"short",year:"numeric"})+": "+nd(p.n)+tr(" de regla"," of bleeding")+(fl.length?", "+plu(fl.length,tr("dia abundant","heavy day"),tr("dies abundants","heavy days")):"")+(dol.length?tr(", dolor màxim ",", max pain ")+Math.max(...dol)+"/5":"")+(nx?tr("; cicle de ","; cycle of ")+nd(dn(nx.start)-dn(p.start)):tr("; cicle actual","; current cycle"))+(o.src==="lh"||o.src==="temp"?tr("; ovulació ","; ovulation ")+fmtShort(o.ov)+" ("+t("ovSrc_"+o.src)+")":""));});
  const de=P.length?P[0].start:TODAY(),c={};let spot=0;Object.keys(S.days).filter(k=>k>=de).forEach(k=>{(day(k).sym||[]).forEach(s=>c[s]=(c[s]||0)+1);if(day(k).flow===1)spot++;});
  if(spot)l.push("",tr("Dies amb taques: ","Spotting days: ")+spot);
  const ss=Object.entries(c).sort((a,b)=>b[1]-a[1]);if(ss.length){const F=symFin();l.push("",tr("SÍMPTOMES (en aquest període)","SYMPTOMS (in this period)"));ss.forEach(([s,v])=>{const f=F.find(x=>x.s===s);l.push("· "+symName(s)+": "+nd(v)+(f?", "+tr("sobretot ","mostly ")+f.q:""));});}
  l.push("",tr("Dades apuntades a mà a l'app Arrel. No és un diagnòstic.","Self-logged in the Arrel app. Not a diagnosis."));return l.join("\n");
}
function informeSheet(){return {title:tr("Informe","Report"),body:'<p class="sub">'+tr("Resum dels últims cicles per ensenyar a la consulta. No inclou les teves notes, emocions ni hàbits.","A summary of your recent cycles to show at an appointment. It doesn't include your notes, emotions or habits.")+'</p><pre>'+esc(informe())+'</pre><div class="row"><button class="btn pri" onclick="envia(\'arrel-informe-'+TODAY()+'.txt\',informe(),\'text/plain\')">'+tr("Comparteix","Share")+'</button><button class="btn" onclick="navigator.clipboard.writeText(informe()).then(()=>toast(tr(\'Copiat\',\'Copied\')),()=>toast(tr(\'No s\\\'ha pogut copiar\',\'Could not copy\')))">'+t("copyText")+'</button></div>'};}

/* ================= INICI ================= */
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&SHEET)closeSheet();});
let DIA=TODAY();
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&TODAY()!==DIA){DIA=TODAY();if(!SHEET){EDIT=DIA;render();}}else if(document.visibilityState==="hidden")save();});
load();render();
if("serviceWorker" in navigator&&(location.protocol==="https:"||location.hostname==="localhost"))navigator.serviceWorker.register("sw.js").catch(()=>{});
