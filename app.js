"use strict";
/* ================= AJUDES ================= */
const tr=(ca,en)=>S.lang==="en"?en:ca;
const nf=(x,d)=>{const s=(d===0?Math.round(x):r1(x)).toString();return S.lang==="en"?s:s.replace(".",",");};
const plu=(n,a,b)=>n+" "+(n===1?a:b);
const nd=n=>plu(n,tr("dia","day"),tr("dies","days"));
const $=id=>document.getElementById(id);
let route="today",EDIT=TODAY(),CALM=TODAY().slice(0,7),LAYER="c",HFILTER="",SHEET=null,UI={inf:{},obre:{}};
/* L'explicació hi és sempre, però només es veu si toques la «i» */
const infoB=id=>'<button class="inf'+(UI.inf[id]?" on":"")+'" onclick="UI.inf[\''+id+'\']=!UI.inf[\''+id+'\'];render()" aria-expanded="'+!!UI.inf[id]+'" aria-label="'+tr("Explicació","Explanation")+'">'+ui("info")+'</button>';
const infoT=(id,txt)=>UI.inf[id]?'<p class="expl">'+txt+'</p>':"";
const cap3=(tit,id,txt,dreta)=>'<div class="ch"><h3>'+tit+'</h3>'+(id?infoB(id):"")+(dreta?'<span class="dr">'+dreta+'</span>':"")+'</div>'+(id?infoT(id,txt):"");
/* Fila plegable */
const plec=(id,tit,cos,val)=>{const o=!!UI.obre[id];return '<div class="plec"><button onclick="UI.obre[\''+id+'\']=!UI.obre[\''+id+'\'];render()" aria-expanded="'+o+'"><span>'+tit+'</span>'+(val?'<em>'+val+'</em>':"")+ui(o?"amunt":"baix","s")+'</button>'+(o?'<div class="cos">'+cos()+'</div>':"")+'</div>';};
const punt=p=>'<i class="pt" style="background:'+PHCOL[p]+'"></i>';
const barra=(v,c)=>'<span class="tr"><i style="width:'+Math.max(0,Math.min(100,v))+'%'+(c?';background:'+c:"")+'"></i></span>';

/* ================= NAVEGACIÓ ================= */
function go(r){route=r;UI.ord=false;SHEET=null;UI.obre={};UI.sec=null;UI.any=null;UI.sonH=null;if(r==="today")EDIT=TODAY();render();window.scrollTo(0,0);}
function render(){
  applyTheme();
  $("tabs").innerHTML=[["today","avui",t("today")],["any","diana",String(anyDef())],["calendar","calendari",t("calendar")],["cycle","cicle",t("cycle")],["insights","dades",tr("Dades","Insights")]].map(([k,i,n])=>'<button class="'+(route===k?"on":"")+'" onclick="UI.cyOff=0;go(\''+k+'\')">'+ui(i)+n+'</button>').join("");
  $("tabs").style.display=S.onboarded?"flex":"none";
  $("view").innerHTML=(S.onboarded||route==="settings"?{today:vToday,any:vAny,calendar:vCalendar,cycle:vCycle,insights:vInsights,settings:vSettings}[route]:vOnboard)();
  renderSheet();
}
function changed(){save();render();}
const titol=(h,extra)=>'<div class="tt"><h2>'+h+'</h2>'+(extra||"")+'</div>';

/* ================= AVUI ================= */
function vToday(){
  const k=EDIT,td=TODAY();
  let h='<div class="tt"><div><h2>'+(k===td?t("today"):cap(fmt(k,{weekday:"long"})))+'</h2><p class="muted">'+cap(fmt(k,{weekday:k===td?"long":undefined,day:"numeric",month:"long"}))+'</p></div>'+
    '<div class="nav2">'+(k!==td?'<button class="btn sm" onclick="EDIT=TODAY();render()">'+t("today")+'</button>':"")+'<button class="rod" onclick="shiftDay(-1)" aria-label="'+tr("Dia anterior","Previous day")+'">'+ui("esq")+'</button><button class="rod" onclick="shiftDay(1)" aria-label="'+tr("Dia següent","Next day")+'"'+(k>=td?" disabled":"")+'>'+ui("dre")+'</button></div></div>';
  const mon=add(k,-dow(k));
  h+='<div class="week">'+[0,1,2,3,4,5,6].map(i=>{const dk=add(mon,i),dh=dayHabits(dk),fut=dk>td;
    return '<button class="'+(dk===k?"sel":"")+(dk===td?" avui":"")+'"'+(fut?" disabled":"")+' onclick="EDIT=\''+dk+'\';render()" aria-label="'+fmt(dk,{weekday:"long",day:"numeric"})+'"><small>'+L().wd[i]+'</small><b>'+(fut?"":ringSVG(dh.n?dh.done/dh.n:0,36))+kdate(dk).getDate()+'</b><i class="'+((day(dk).flow||0)>=2?"r":"")+'"></i></button>';}).join("")+'</div>';
  const ci=cycleAt(k);
  if(ci){const f=forecast(ci.sub),pr=k===td?predictions():null;let sub="";
    if(pr)sub=ci.late?t("late",ci.late):pr.lo&&pr.hi?tr("Regla entre el ","Period between ")+fmtShort(pr.lo)+tr(" i el "," and ")+fmtShort(pr.hi):t("nextIn",dn(pr.next)-dn(td));
    h+='<button class="linia" onclick="UI.cyOff='+((cycleAt(td)||{}).start===ci.start?dn(k)-dn(td):0)+';go(\'cycle\')"><span class="num">'+ci.dayN+'</span><span class="g"><b>'+punt(ci.phase)+subName(ci.sub)+'</b><small>'+(sub||tr("Dia ","Day ")+ci.dayN+tr(" del cicle"," of cycle"))+'</small></span>'+ui("dre","s")+'</button>';
  }else h+='<button class="linia" onclick="go(\'cycle\')"><span class="num">'+ui("cicle")+'</span><span class="g"><b>'+t("setupCycle")+'</b></span>'+ui("dre","s")+'</button>';
  if(k===td)h+=avisos();
  return h+editorHTML(k);
}
/* Un sol avís com a màxim, i només quan toca */
function avisos(){
  const td=TODAY(),w=add(td,-dow(td)),av=(txt,b,on)=>'<div class="avis"><span>'+txt+'</span><button class="btn sm" onclick="'+on+'">'+b+'</button></div>';
  if(dow(td)===6&&!S.weeks[w])return av(tr("Diumenge: cinc minuts per tancar la setmana.","Sunday: five minutes to close the week."),tr("Revisió","Review"),"SHEET={type:'week',w:'"+w+"'};render()");
  if(dn(td)-(S.lastBackupN||0)>=14&&Object.keys(S.days).length>=5)return av(tr("Fa dies que no deses cap còpia.","You haven't saved a backup lately."),t("saveIt"),"UI.sec='dades';route='settings';render();scrollTo(0,0)");
  return "";
}
function shiftDay(n){const k=add(EDIT,n);if(k>TODAY())return;UI.sonH=null;EDIT=k;render();}
function ringSVG(fr,s){const r=s/2-1.5,c=2*Math.PI*r,m=s/2;return '<svg class="ring" viewBox="0 0 '+s+' '+s+'"><circle cx="'+m+'" cy="'+m+'" r="'+r+'" stroke="var(--line)"/>'+(fr>0?'<circle cx="'+m+'" cy="'+m+'" r="'+r+'" stroke="var(--accent)" stroke-dasharray="'+c*fr+' '+c+'" transform="rotate(-90 '+m+' '+m+')"/>':"")+'</svg>';}

/* ================= REGISTRE D'UN DIA ================= */
function face(n){const b=["M8.500 16.500q3.500-3 7 0","M8.500 16q3.500-1.500 7 0","M8.500 15.500h7","M8.500 14.800q3.500 2 7 0","M8 14.200q4 4.500 8 0"][n-1];return '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 9.800v.1M15 9.800v.1" stroke-width="2.200"/><path d="'+b+'"/></svg>';}
const escala=(f,v,noms)=>'<div class="esc">'+[1,2,3,4,5].map(n=>'<button class="'+(v===n?"on":"")+(v>n?" ple":"")+'" onclick="setv(\''+f+'\','+n+')" aria-label="'+noms[n-1]+'" aria-pressed="'+(v===n)+'">'+n+'</button>').join("")+'</div><div class="ext"><span>'+noms[0]+'</span><span>'+noms[4]+'</span></div>';
const dolorL=()=>S.lang==="en"?["Slight","Mild","Moderate","Strong","Very strong"]:["Molt lleu","Lleu","Moderat","Fort","Molt fort"];
const afegeix=(id,ph,fn,val)=>'<form class="af" onsubmit="event.preventDefault();'+fn+'($(\''+id+'\').value)"><input type="text" id="'+id+'" maxlength="120" autocomplete="off" autocapitalize="sentences" placeholder="'+esc(ph)+'" aria-label="'+esc(ph)+'"><button class="btn" aria-label="'+t("add")+'">'+ui("mes")+'</button></form>';
function filaH(x,k){const d=day(k),v=(d.h||{})[x.id]||0,per=!isDaily(x),done=per?pMet(x,pStart(x,k)):isDone(x,k),avui_=isDone(x,k),st=k===TODAY()?streak(x):0;
  const c=per?pCount(x,pStart(x,k)):0,nota=per?((x.per||1)>1?c+"/"+x.per:""):st>=3?nd(st):"";
  const dreta=x.type==="count"&&!per?'<span class="cnt"><button onclick="hc(\''+x.id+'\',-1)" aria-label="'+tr("Un menys","One less")+'"'+(v?"":" disabled")+'>'+ui("menys","s")+'</button><b>'+v+'/'+x.target+'</b><button onclick="hc(\''+x.id+'\',1)" aria-label="'+tr("Un més","One more")+'">'+ui("mes","s")+'</button></span>'
    :'<button class="chk'+(avui_||done?" on":"")+(done&&!avui_?" fet":"")+'" onclick="ht(\''+x.id+'\')" aria-pressed="'+avui_+'" aria-label="'+esc(hname(x))+'">'+ui("ok")+'</button>';
  const ob=!UI.ord&&!!UI.obre["h_"+x.id];
  return '<div class="hbw" data-id="'+x.id+'"><div class="hb'+(done?" fet":"")+'">'+(UI.ord?nansa(x):"")+'<button class="nm" onclick="'+(UI.ord?"":"UI.obre['h_"+x.id+"']="+!ob+";render()")+'" aria-expanded="'+ob+'">'+hic(x)+'<span>'+esc(hname(x))+'</span>'+(nota&&!UI.ord?'<small>'+nota+'</small>':"")+'</button>'+(UI.ord?"":(x.link?'<a class="lk" href="'+esc(x.link)+'" target="_blank" rel="noopener" aria-label="'+tr("Obre ","Open ")+esc(hname(x))+'">'+ui("fora","s")+'</a>':"")+dreta)+'</div>'+(ob?detallH(x,st):"")+'</div>';}
/* El que es veu quan obres un hàbit */
function detallH(x,st){const fr=x.freq==="week"?t("perW",x.per||1):x.freq==="month"?t("perM",x.per||1):x.days.every(Boolean)?t("fDay"):daysTxt(x.days),n=streak(x);
  return '<div class="deth">'+(x.desc?'<p>'+esc(x.desc)+'</p>':'<p class="muted">'+tr("Encara no té descripció.","No description yet.")+'</p>')+'<p class="muted">'+fr+(n>1?" · "+streakTxt(x,n):"")+'</p><div class="row"><button class="btn sm" onclick="HF=null;SHEET={type:\'habit\',id:\''+x.id+'\'};render()">'+tr("Edita","Edit")+'</button><button class="btn sm" onclick="SHEET={type:\'hdet\',id:\''+x.id+'\'};render()">'+tr("Historial","History")+'</button></div></div>';}
/* ================= ORDENAR ARROSSEGANT ================= */
UIC.nansa='<path d="M5 9h14M5 15h14"/>';UIC.ordre='<path d="M8 5v14M4.500 8.500L8 5l3.500 3.500M16 19V5M12.500 15.500L16 19l3.500-3.500"/>';
const nansa=x=>'<button class="nan" onpointerdown="agafa(event)" onkeydown="teclaM(event)" aria-label="'+tr("Mou ","Move ")+esc(hname(x))+tr(": arrossega o fes servir les fletxes",": drag or use arrow keys")+'">'+ui("nansa")+'</button>';
/* Desa l'ordre nou només entre els hàbits de la llista: els altres no es mouen de lloc */
function posaOrdre(ids){const de=new Set(ids),l=[];S.habits.forEach((h,i)=>{if(de.has(h.id))l.push(i);});const nou=ids.map(id=>S.habits.find(h=>h.id===id));l.forEach((p,i)=>{S.habits[p]=nou[i];});save();}
const idsDe=c=>[...c.children].map(e=>e.dataset.id);
function agafa(e){
  if(e.button)return;e.preventDefault();const el=e.currentTarget.closest(".hbw"),c=el.parentNode,sc=el.closest(".full");let y=e.clientY,ty=0,viu=true;const dy=y-el.getBoundingClientRect().top;
  el.classList.add("porta");document.documentElement.classList.add("arr");
  const col=()=>{ // l'arrossegat no surt mai del lloc: són els veïns els que passen a l'altra banda
    let nat=el.getBoundingClientRect().top-ty,top=y-dy;
    for(let g=0;g<60;g++){const p=el.previousElementSibling,n=el.nextElementSibling,h=el.offsetHeight;
      if(p&&top<nat-p.offsetHeight/2){el.after(p);}else if(n&&top>nat+n.offsetHeight/2){el.before(n);}else break;
      nat=el.getBoundingClientRect().top-ty;}
    const a=c.getBoundingClientRect(),lim=Math.max(a.top-8,Math.min(a.bottom-el.offsetHeight+8,top));ty=lim-nat;el.style.transform="translateY("+ty+"px)";};
  const mou=v=>{y=v.clientY;col();};
  const tic=()=>{if(!viu)return;const H=innerHeight,m=90,v=y<m?-(m-y)/6:y>H-m-50?(y-(H-m-50))/6:0;if(v){const w=sc||window;w.scrollBy(0,Math.max(-16,Math.min(16,v)));col();}requestAnimationFrame(tic);};
  const fi=()=>{if(!viu)return;viu=false;removeEventListener("pointermove",mou);removeEventListener("pointerup",fi);removeEventListener("pointercancel",fi);removeEventListener("touchmove",atura);document.documentElement.classList.remove("arr");posaOrdre(idsDe(c));render();};
  const atura=v=>v.preventDefault();
  addEventListener("pointermove",mou);addEventListener("pointerup",fi);addEventListener("pointercancel",fi);addEventListener("touchmove",atura,{passive:false});requestAnimationFrame(tic);
}
function teclaM(e){const d=e.key==="ArrowUp"?-1:e.key==="ArrowDown"?1:0;if(!d)return;e.preventDefault();const el=e.currentTarget.closest(".hbw"),id=el.dataset.id,a=idsDe(el.parentNode),i=a.indexOf(id),j=i+d;if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];posaOrdre(a);render();const q=document.querySelector('.hbw[data-id="'+id+'"] .nan');if(q)q.focus();}
function editorHTML(k){
  const d=day(k),hs=S.habits.filter(x=>sched(x,k)),ps=S.habits.filter(x=>!isDaily(x)&&shownOn(x,k)),pf=ps.filter(x=>pMet(x,pStart(x,k))).length;
  let h='<section class="card">'+cap3(t("habits"),"soft",tr("«Dia suau» és per als dies que el cos demana descans: el que facis compta i el que no facis no trenca cap ratxa ni et baixa el percentatge. El número petit del costat d'un hàbit és la ratxa.","“Gentle day” is for days your body asks for rest: what you do counts, and what you don't won't break a streak or lower your percentage. The small number next to a habit is your streak."),
    UI.ord?'<button class="btn sm pri" onclick="UI.ord=false;render()">'+tr("Fet","Done")+'</button>':'<button class="chip'+(d.soft?" on":"")+'" onclick="setv(\'soft\',1)" aria-pressed="'+!!d.soft+'">'+tr("Dia suau","Gentle day")+'</button><button class="inf" onclick="UI.ord=true;render()" aria-label="'+tr("Ordena els hàbits","Reorder habits")+'">'+ui("ordre")+'</button>');
  if(UI.ord)h+='<p class="muted">'+tr("Arrossega cada hàbit per les dues ratlles.","Drag each habit by the two lines.")+'</p>';
  h+=hs.length?'<div class="llh">'+hs.map(x=>filaH(x,k)).join("")+'</div>':'<p class="muted">'+t("noHabits")+'</p>';
  if(ps.length){const l=()=>'<div class="llh">'+ps.map(x=>filaH(x,k)).join("")+'</div>';h+=UI.ord?'<h4>'+t("periodic")+'</h4>'+l():plec("per",t("periodic"),l,pf+"/"+ps.length);}
  h+='</section>';
  h+='<section class="card"><div class="ch"><h3>'+t("howFeel")+'</h3>'+(d.mood?'<span class="dr muted">'+L().moodL[d.mood-1]+'</span>':"")+'</div><div class="faces">'+[1,2,3,4,5].map(n=>'<button class="'+(d.mood===n?"on":"")+'" style="--mc:var(--m'+n+')" onclick="setv(\'mood\','+n+')" aria-label="'+L().moodL[n-1]+'" aria-pressed="'+(d.mood===n)+'">'+face(n)+'</button>').join("")+'</div>';
  const F=d.feel||[],Y=d.sym||[],fl=d.flow||0;
  const llista=(a,f)=>a.length?esc(a.slice(0,2).map(f).join(", "))+(a.length>2?" +"+(a.length-2):""):"";
  h+=plec("en",ui("llamp")+t("energy"),()=>escala("energy",d.energy,L().lvl),d.energy?L().lvl[d.energy-1]:"");
  h+=plec("em",ui("emocio")+t("feelings"),()=>'<div class="chips">'+allFeel().map(f=>'<button class="chip'+(F.includes(f)?" on":"")+'" onclick="tog(\'feel\',\''+f+'\')" aria-pressed="'+F.includes(f)+'">'+esc(feelName(f))+'</button>').join("")+'</div>'+afegeix("nfeel",tr("Escriu-ne una altra","Type another"),"addFeel"),llista(F,feelName));
  const S_=allSym(),tots=UI.obre.totsSym,vis=tots?S_:S_.filter((s,i)=>i<8||Y.includes(s));
  h+=plec("cy",ui("gotaR")+tr("Regla i símptomes","Period & symptoms"),()=>'<div class="flow">'+[1,2,3,4].map(n=>'<button class="'+(fl===n?"on":"")+'" onclick="setFlow('+n+')" aria-pressed="'+(fl===n)+'">'+gotes(n)+L().flowL[n]+'</button>').join("")+'</div>'+
    '<h4>'+t("symptoms")+'</h4>'+afegeix("nsym",tr("Escriu qualsevol símptoma","Type any symptom"),"addSym")+'<div class="chips">'+vis.map(s=>'<button class="chip'+(Y.includes(s)?" on":"")+'" onclick="tog(\'sym\',\''+s+'\')" aria-pressed="'+Y.includes(s)+'">'+esc(symName(s))+'</button>').join("")+(vis.length<S_.length||tots?'<button class="chip mt" onclick="UI.obre.totsSym='+!tots+';render()">'+(tots?tr("Menys","Fewer"):tr("Tots","All"))+'</button>':"")+'</div>'+
    '<h4>'+tr("Dolor","Pain")+'</h4>'+escala("pain",d.pain,dolorL())+
    (S.cycle.mucus||S.cycle.temp||S.cycle.lh?plec("cd",t("more"),()=>(S.cycle.mucus?'<h4>'+t("mucus")+'</h4><div class="chips">'+MUC.map(m=>'<button class="chip'+(d.muc===m?" on":"")+'" onclick="setv(\'muc\',\''+m+'\')">'+L().mucL[m]+'</button>').join("")+'</div>':"")+
      (S.cycle.lh?'<h4>'+t("lhTest")+'</h4><div class="chips">'+[["pos","lhPos"],["neg","lhNeg"]].map(([v,l])=>'<button class="chip'+(d.lh===v?" on":"")+'" onclick="setv(\'lh\',\''+v+'\')">'+t(l)+'</button>').join("")+'</div>':"")+
      (S.cycle.temp?'<h4>'+t("temp")+'</h4><input type="number" inputmode="decimal" step="0.01" min="34" max="40" placeholder="36,50" value="'+(d.temp||"")+'" onchange="setTemp(this.value)">':""),""):""),
    [fl?L().flowL[fl]:"",llista(Y,symName)].filter(Boolean).join(" · "));
  h+=plec("so",ui("llunaU")+t("sleep"),()=>sonEd(k),sonVal(d));
  const tx=[d.feelTxt,d.note].filter(Boolean).join(" ");
  h+=plec("no",ui("ploma")+tr("Nota","Note"),()=>'<textarea rows="4" placeholder="'+esc(t("notePh"))+'" oninput="setNote(this.value)">'+esc(d.note||"")+'</textarea>'+(d.feelTxt?'<h4>'+t("feelTxt")+'</h4><textarea rows="2" oninput="setFeelTxt(this.value)">'+esc(d.feelTxt)+'</textarea>':""),tx?esc(tx.length>22?tx.slice(0,21)+"…":tx):"");
  h+='</section>';
  h+=anyDia(k);
  if(k===TODAY()&&!SHEET){const r=record(k);if(r)h+='<button class="rec" onclick="openDay(\''+r.k+'\')"><small>'+r.q+'</small>'+esc(r.tx.length>150?r.tx.slice(0,149)+"…":r.tx)+'</button>';
    h+='<button class="linia" onclick="SHEET={type:\'resp\'};render()"><span class="num">'+ui("aire")+'</span><span class="g"><b>'+tr("Respira una estona","Breathe for a while")+'</b></span>'+ui("dre","s")+'</button>';}
  return h;
}
UIC.gotaR=HI.gota;UIC.llunaU=HI.lluna;UIC.ploma=HI.ploma;
const gotes=n=>'<span class="gts">'+[1,2,3,4].map(i=>'<i class="'+(i<=n?"p":"")+(n===1?" t":"")+'"></i>').join("")+'</span>';
/* Què vas escriure fa un any, sis mesos o un mes */
function record(k){const d=kdate(k);for(const [m,ca,en] of [[12,"Avui fa un any","A year ago today"],[6,"Avui fa sis mesos","Six months ago today"],[1,"Avui fa un mes","A month ago today"]]){const x=new Date(d.getFullYear(),d.getMonth()-m,d.getDate(),12);if(x.getDate()!==d.getDate())continue;const q=dkey(x),tx=(day(q).note||day(q).feelTxt||"").trim();if(tx)return {k:q,tx,q:tr(ca,en)};}return null;}

function ht(id){const d=ensure(EDIT);d.h=d.h||{};if(d.h[id])delete d.h[id];else d.h[id]=1;clean(EDIT);changed();}
function hc(id,n){const d=ensure(EDIT);d.h=d.h||{};const v=Math.max(0,(d.h[id]||0)+n);if(v)d.h[id]=v;else delete d.h[id];clean(EDIT);changed();}
function setv(f,v){const d=ensure(EDIT);if(d[f]===v)delete d[f];else d[f]=v;clean(EDIT);changed();}
function tog(f,v){const d=ensure(EDIT),a=d[f]||(d[f]=[]),i=a.indexOf(v);if(i>=0)a.splice(i,1);else a.push(v);clean(EDIT);changed();}
function setFlow(n){const d=ensure(EDIT);if(d.flow===n)delete d.flow;else d.flow=n;clean(EDIT);changed();}
function setTemp(v){const d=ensure(EDIT),x=parseFloat(String(v).replace(",","."));if(!(x>=34&&x<=42))delete d.temp;else d.temp=Math.round(x*100)/100;clean(EDIT);changed();}
function sleepD(x){const d=ensure(EDIT);d.sleep=Math.max(0,Math.min(14,d.sleep==null?7.5:Math.round(d.sleep*2)/2+x));delete d.bed;delete d.wake;UI.sonH=true;changed();}
let noteT;function setNote(v){const k=EDIT;ensure(k).note=v;clearTimeout(noteT);noteT=setTimeout(()=>{clean(k);save();},400);}

/* ================= BENVINGUDA ================= */
function vOnboard(){
  return '<section class="card"><h2>'+t("welcome")+'</h2><p class="sub">'+t("welcomeSub")+'</p><div class="seg"><button class="'+(S.lang==="ca"?"on":"")+'" onclick="S.lang=\'ca\';changed()">Català</button><button class="'+(S.lang==="en"?"on":"")+'" onclick="S.lang=\'en\';changed()">English</button></div>'+
    '<label>'+t("name")+'<input type="text" id="obName" value="'+esc(S.name)+'"></label><label>'+t("lastPeriodQ")+'<input type="date" id="obDate" max="'+TODAY()+'"></label>'+
    '<div class="dos"><label>'+t("typLen")+'<input type="number" id="obLen" value="'+S.cycle.len+'" min="18" max="50"></label><label>'+t("typPlen")+'<input type="number" id="obPlen" value="'+S.cycle.plen+'" min="1" max="12"></label></div>'+
    '<div class="row"><button class="btn pri" onclick="finishOnboard()">'+t("start2")+'</button><button class="btn" onclick="UI.imp=true;UI.sec=\'dades\';route=\'settings\';render()">'+tr("Tinc una còpia","I have a backup")+'</button></div></section>';
}
function finishOnboard(){
  S.name=$("obName").value.trim();const len=parseInt($("obLen").value,10),pl=parseInt($("obPlen").value,10);
  if(len>=18&&len<=50)S.cycle.len=len;if(pl>=1&&pl<=12)S.cycle.plen=pl;
  const ds=$("obDate").value;if(ds&&ds<=TODAY())setFlowRange(ds,add(ds,S.cycle.plen-1));
  S.onboarded=true;save();EDIT=TODAY();route="today";render();
}

/* ================= CALENDARI ================= */
function vCalendar(){
  const [y,m]=CALM.split("-").map(Number),first=CALM+"-01",last=CALM+"-"+pad(new Date(y,m,0).getDate()),a=add(first,-dow(first)),b=add(last,6-dow(last)),td=TODAY(),mk=LAYER==="c"?calMarks(a,b):{};
  let h='<div class="tt"><h2>'+cap(new Intl.DateTimeFormat(loc(),{month:"long",year:"numeric"}).format(new Date(y,m-1,15)))+'</h2><div class="nav2"><button class="rod" onclick="shiftMonth(-1)" aria-label="'+tr("Mes anterior","Previous month")+'">'+ui("esq")+'</button><button class="rod" onclick="shiftMonth(1)" aria-label="'+tr("Mes següent","Next month")+'">'+ui("dre")+'</button></div></div>';
  h+='<div class="seg">'+[["c",t("lCycle")],["h",t("lHabits")],["m",t("lMood")]].map(([k,n])=>'<button class="'+(LAYER===k?"on":"")+'" onclick="LAYER=\''+k+'\';render()">'+n+'</button>').join("")+'</div>';
  if(LAYER==="h")h+='<select onchange="HFILTER=this.value;render()" aria-label="'+t("habits")+'"><option value="">'+t("allHabits")+'</option>'+S.habits.filter(x=>x.active).map(x=>'<option value="'+x.id+'"'+(HFILTER===x.id?" selected":"")+'>'+esc(hname(x))+'</option>').join("")+'</select>';
  h+='<section class="card cal">'+L().wd.map(w=>'<small>'+w+'</small>').join("");
  for(let k=a;k<=b;k=add(k,1)){const d=day(k),q=mk[k]||{},r=(d.flow||0)>=2,fut=k>td,c=[];if(k.slice(0,7)!==CALM)c.push("out");if(k===td)c.push("avui");let st="";
    if(LAYER==="c"){if(r)c.push("per");else{if(q.pred)c.push("pred");else if(q.win)c.push("win");else if(q.fert)c.push("fert");if(q.ovu)c.push("ovu");}if(d.flow===1)c.push("spot");if((d.sym||[]).length)c.push("sim");}
    if(LAYER==="m"&&d.mood){c.push("col");st="background:var(--m"+d.mood+");color:"+(d.mood===3||d.mood===2?"#2e281f":"#fffcf5");}
    if(LAYER==="h"&&!fut){let f=0;const hb=HFILTER&&S.habits.find(x=>x.id===HFILTER);if(hb)f=isDone(hb,k)?1:0;else{const dh=dayHabits(k);f=dh.n?dh.done/dh.n:0;}if(f>0){const n=Math.max(1,Math.ceil(f*4));c.push("col");st="background:var(--h"+n+");color:"+(n>=3?"var(--h-ink)":"var(--ink)");}}
    h+='<button class="'+c.join(" ")+'" onclick="openDay(\''+k+'\')" aria-label="'+fmt(k,{day:"numeric",month:"long"})+'"><span style="'+st+'">'+kdate(k).getDate()+'</span></button>';}
  h+='</section>';
  const lg=(s,n)=>'<span><i style="'+s+'"></i>'+n+'</span>';
  h+='<div class="peu">'+infoB("cal")+'<span class="muted">'+tr("Què volen dir els colors","What the colours mean")+'</span></div>';
  if(UI.inf.cal)h+='<div class="lleg">'+(LAYER==="c"?lg("background:var(--bad)",t("legPeriod"))+lg("border:1.500px dashed var(--bad)",t("legPred"))+(cstats().irregular?lg("background:var(--bad-bg)",t("legWin")):"")+(S.cycle.fertile?lg("background:var(--accent-soft)",t("legFert"))+lg("border:1.500px solid var(--accent)",t("legOvu")):"")+lg("background:var(--s1);width:6px;height:6px",tr("Amb símptomes","With symptoms")):
    LAYER==="h"?[1,2,3,4].map(n=>lg("background:var(--h"+n+")",["1–25","26–50","51–75","76–100"][n-1]+"%")).join(""):[1,2,3,4,5].map(n=>lg("background:var(--m"+n+")",L().moodL[n-1])).join(""))+'</div>';
  let pd=0,mo=[],hd=0,hn=0,sy=0;for(let k=first;k<=last&&k<=td;k=add(k,1)){const d=day(k),x=dayHabits(k);if((d.flow||0)>=2)pd++;if(d.mood)mo.push(d.mood);if((d.sym||[]).length)sy++;hd+=x.done;hn+=x.n;}
  h+='<div class="tres"><div><b>'+(hn?Math.round(hd*100/hn)+"%":"—")+'</b><small>'+t("habits")+'</small></div><div><b>'+(mo.length?nf(mean(mo)):"—")+'</b><small>'+t("avgMood")+'</small></div><div><b>'+(LAYER==="c"?sy:pd)+'</b><small>'+(LAYER==="c"?tr("dies amb símptomes","days with symptoms"):t("periodDays"))+'</small></div></div>';
  return h;
}
function shiftMonth(n){const [y,m]=CALM.split("-").map(Number),d=new Date(y,m-1+n,15);CALM=d.getFullYear()+"-"+pad(d.getMonth()+1);render();}
function openDay(k){if(k>TODAY()){const p=posAt(k);toast(fmtShort(k)+(p?" · "+subName(p.sub):""));return;}EDIT=k;UI.obre={};UI.sonH=null;SHEET={type:"day"};render();}

/* ================= CICLE ================= */
const SUBPH={m1:"men",m2:"men",f1:"fol",f2:"fol",ov:"ovu",l1:"lut",l2:"lut",l3:"lut"};
const cycLen=ci=>ci?Math.max(ci.len,ci.dayN):cstats().avg;
function vCycle(){
  const st=cstats(),td=TODAY(),ci=cycleAt(td),pr=predictions();let h=titol(t("cycle"));
  if(!st.P.length)return h+'<section class="card"><h3>'+t("setupCycle")+'</h3><p class="sub">'+t("setupCycleSub")+'</p><label>'+t("lastPeriodQ")+'<input type="date" id="cyDate" max="'+td+'"></label><div class="row"><button class="btn pri" onclick="seedPeriod()">'+t("save")+'</button><button class="btn" onclick="periodToday()">'+t("periodStart")+'</button></div></section><section class="card">'+fases()+'</section>';
  const len=cycLen(ci),off=ci?UI.cyOff||0:0,d=ci?Math.max(1,Math.min(len,ci.dayN+off)):1;
  h+='<section class="card">'+roda(ci,len,d)+(ci?etapa(ci,d,len):"")+'</section>';
  if(pr){let nx=ci&&ci.late?t("late",ci.late):pr.lo&&pr.hi?fmtShort(pr.lo)+" – "+fmtShort(pr.hi):cap(fmt(pr.next,{weekday:"short",day:"numeric",month:"short"}));
    h+='<section class="card">'+cap3(t("nextPeriod"),"pred",tr("Surt de la mitjana dels teus últims sis cicles. ","It comes from the average of your last six cycles. ")+(st.irregular?t("irregText",st.mn,st.mx)+" ":"")+t("disclaimer"),'<b>'+nx+'</b>');
    if(S.cycle.fertile&&ci){
      if(ci.ovSrc==="lh"||ci.ovSrc==="temp")h+='<div class="kv"><span>'+t("legOvu")+'</span><b>'+fmtShort(ci.ov)+'</b></div><p class="muted">'+cap(t("ovSrc_"+ci.ovSrc))+'</p>';
      else if(!st.irregular&&pr.ovu&&pr.ovu>=add(td,-20))h+='<div class="kv"><span>'+t("ovulation")+'</span><b>'+fmtShort(pr.ovu)+'</b></div><div class="kv"><span>'+t("fertile")+'</span><b>'+fmtShort(pr.fertFrom)+' – '+fmtShort(pr.fertTo)+'</b></div>';
      else if(st.irregular)h+='<p class="muted">'+t("unpredOv")+'</p>';}
    const w=previSim();if(w.length)h+=w.slice(0,3).map(x=>'<div class="kv"><span>'+esc(symName(x.s))+'</span><b>'+x.q+'</b></div>').join("")+'<p class="muted">'+tr("Dates en què acostumen a sortir-te aquests símptomes.","Dates when these symptoms usually show up for you.")+'</p>';
    h+='<div class="row"><button class="btn pri" onclick="periodToday()">'+t("periodStart")+'</button></div></section>';}
  h+='<section class="card">'+plec("hor",t("hormonesChart"),()=>hormones(ci))+(S.cycle.temp?plec("tmp",t("tempChart"),()=>tempG(ci)):"")+plec("fas",t("phasesAll"),fases)+plec("his",t("history"),historial)+'</section>';
  h+='<button class="linia" onclick="SHEET={type:\'inf\'};render()"><span class="num">'+ui("full")+'</span><span class="g"><b>'+tr("Informe per a la ginecòloga","Report for your gynaecologist")+'</b></span>'+ui("dre","s")+'</button>';
  return h;
}
function roda(ci,len,d){
  const R=88,C=110,ov=ci?ci.ovDay:Math.max(len-13,8),pl=ci?ci.plen:cstats().plen,xy=n=>{const a=n/len*2*Math.PI-Math.PI/2;return (C+R*Math.cos(a)).toFixed(1)+" "+(C+R*Math.sin(a)).toFixed(1);};
  let s='<svg class="roda" viewBox="0 0 220 220" role="img" aria-label="'+(ci?t("cycDay",d):t("cycle"))+'">';
  [["men",0,pl],["fol",pl,ov-2],["ovu",ov-2,Math.min(len,ov+1)],["lut",ov+1,len]].forEach(([p,a,b])=>{if(b<=a)return;const g=.32;s+='<path d="M'+xy(a+g)+' A'+R+' '+R+' 0 '+((b-a)/len>.5?1:0)+' 1 '+xy(b-g)+'" stroke="'+PHCOL[p]+'" stroke-width="7" stroke-linecap="round"/>';});
  const [cx,cy]=xy(d-.5).split(" ");s+='<circle cx="'+cx+'" cy="'+cy+'" r="9" fill="var(--card)" stroke="var(--ink)" stroke-width="2.500"/>';
  return s+'<text x="110" y="120" class="gran">'+(ci?d:"–")+'</text><text x="110" y="143" class="pet">'+tr("dia del cicle","cycle day")+'</text></svg>';
}
/* L'explicació de cada dia, plegada per temes */
function etapa(ci,d,len){
  const sp=subPhase(d,ci.ovDay,ci.plen),x=SUBTX[S.lang==="en"?"en":"ca"][sp],g=G(sp),fc=forecast(sp),av=d===ci.dayN;
  let h='<div class="etp"><button class="rod" onclick="mouDia('+(d-1)+')"'+(d<=1?" disabled":"")+' aria-label="'+tr("Dia anterior","Previous day")+'">'+ui("esq")+'</button><div><h3>'+punt(SUBPH[sp])+x.n+'</h3><small class="muted">'+(av?t("today"):cap(fmt(add(ci.start,d-1),{weekday:"long",day:"numeric",month:"long"})))+(ci.ovSrc==="est"&&d>ci.plen?tr(" · fase estimada"," · estimated phase"):"")+'</small></div><button class="rod" onclick="mouDia('+(d+1)+')"'+(d>=len?" disabled":"")+' aria-label="'+tr("Dia següent","Next day")+'">'+ui("dre")+'</button></div>';
  if(!av)h+='<div class="row cen"><button class="btn sm" onclick="UI.cyOff=0;render()">'+t("backToday")+'</button></div>';
  h+='<p class="sub">'+x.f+'</p>';
  h+=plec("e1",t("hormonesL"),()=>'<p>'+x.h+'</p>')+plec("e2",t("bodyL"),()=>'<p>'+x.b+'</p>')+plec("e3",tr("Què et pot anar bé","What may help"),()=>[["bestFor",g.best],["foodL",g.food],["moveL",g.move],["sleepL",g.rest]].map(([a,b])=>'<h4>'+t(a)+'</h4><p>'+esc(b)+'</p>').join("")+'<p class="muted">'+tr("Són tendències generals i cada cos és diferent: l'evidència sobre adaptar menjar i exercici a la fase del cicle encara és limitada.","These are general tendencies and every body is different: evidence for matching food and exercise to cycle phase is still limited.")+'</p>');
  h+=plec("e4",t("yourData"),()=>{if(fc.n<3)return '<p>'+t("fewData")+'</p>';let r='<div class="kv"><span>'+t("energy")+'</span><b>'+lvlTxt(fc.e)+'</b></div><div class="kv"><span>'+t("mood")+'</span><b>'+moodTxt(fc.m)+'</b></div>'+(fc.slMine!=null?'<div class="kv"><span>'+t("sleep")+'</span><b>'+nf(fc.slMine)+' h</b></div>':"");
    if(fc.sym.length)r+='<div class="kv"><span>'+t("symptoms")+'</span><b>'+fc.sym.map(y=>esc(symName(y.s))+" "+y.p+"%").join(", ")+'</b></div>';if(fc.feel.length)r+='<div class="kv"><span>'+t("feelings")+'</span><b>'+fc.feel.map(f=>esc(feelName(f))).join(", ")+'</b></div>';
    const ln=lastNote(sp,Object.assign({},ci,{dayN:d}));if(ln)r+='<p class="cita">'+esc(ln.tx)+'</p><p class="muted">'+fmtShort(ln.k)+'</p>';return r;});
  if(av)h+=plec("e5",t("next7"),()=>{const q=[0,1,2,3,4,5,6].map(i=>{const k=add(TODAY(),i),p=posAt(k);return p&&{k,p,f:forecast(p.sub)};}).filter(Boolean);return '<div class="set7">'+q.map(y=>'<div><small>'+L().wd[dow(y.k)]+'</small><span><i style="height:'+Math.round(y.f.e*20)+'%;background:'+(y.p.period?"var(--bad)":eCol(y.f.e))+'"></i></span><b>'+kdate(y.k).getDate()+'</b></div>').join("")+'</div><p class="muted">'+tr("Barra alta, més energia prevista. Barreja el que és habitual en cada fase amb el que registres tu.","Taller bar, more expected energy. It blends what's typical for each phase with what you log.")+'</p>';});
  return h;
}
function mouDia(d){const ci=cycleAt(TODAY());UI.cyOff=d-ci.dayN;render();}
const fases=()=>PHASES.map(p=>{const x=L().ph[p];return plec("f_"+p,punt(p)+L().phases[p],()=>'<p>'+x.h+'</p><p>'+x.f+'</p><p>'+x.t+'</p>');}).join("");
function hormones(ci){
  const len=cycLen(ci),ov=ci?ci.ovDay:Math.max(len-13,8),q=d=>d<=ov?d*(14.8/ov):14.8+(d-ov)*(13.2/Math.max(1,len-ov)),g=(x,m,s)=>Math.exp(-((x-m)*(x-m))/(2*s*s));
  const H=[["var(--ser2)",tr("Estrògens","Oestrogen"),x=>.18+.72*g(x,13.8,2.2)+.33*g(x,22,3.6)],["var(--accent)",tr("Progesterona","Progesterone"),x=>.05+.85*g(x,22.5,3.4)],["var(--s1)","LH",x=>.07+.9*g(x,14.8,.9)],["var(--muted)","FSH",x=>.16+.18*g(x,3,3)+.36*g(x,14.8,1)]];
  const X=d=>8+(d-1)/(len-1)*304,Y=v=>122-v*108;let s='<svg class="gr" viewBox="0 0 320 146">';
  H.forEach(([c,,f])=>{let p="";for(let i=0;i<=100;i++){const d=1+i*(len-1)/100;p+=(i?"L":"M")+X(d).toFixed(1)+" "+Y(f(q(d))).toFixed(1);}s+='<path d="'+p+'" stroke="'+c+'" stroke-width="2"/>';});
  if(ci){const x=X(Math.min(ci.dayN,len));s+='<path d="M'+x+' 12V122" stroke="var(--ink)" stroke-dasharray="3 3"/>';}
  s+='<text x="8" y="142">1</text><text x="'+X(ov)+'" y="142" text-anchor="middle">'+ov+'</text><text x="312" y="142" text-anchor="end">'+len+'</text></svg>';
  return s+'<div class="lleg">'+H.map(([c,n])=>'<span><i style="background:'+c+'"></i>'+n+'</span>').join("")+'</div><p class="muted">'+t("schematic")+'</p>';
}
function tempG(ci){
  const p=[];if(ci)for(let i=0;i<Math.min(ci.dayN,90);i++){const v=day(add(ci.start,i)).temp;if(v)p.push([i+1,v]);}
  if(p.length<2)return '<p class="muted">'+t("tempHelp")+'</p>';
  const lo=Math.min(...p.map(x=>x[1]))-.1,hi=Math.max(...p.map(x=>x[1]))+.1,len=Math.max(ci.dayN,cstats().avg,2),X=d=>36+(d-1)/(len-1)*276,Y=v=>116-(v-lo)/(hi-lo)*104;
  return '<svg class="gr" viewBox="0 0 320 134">'+[lo,(lo+hi)/2,hi].map(v=>'<path d="M36 '+Y(v)+'H312" stroke="var(--line)"/><text x="30" y="'+(Y(v)+4)+'" text-anchor="end">'+nf(v)+'</text>').join("")+'<path d="'+p.map((x,i)=>(i?"L":"M")+X(x[0]).toFixed(1)+" "+Y(x[1]).toFixed(1)).join("")+'" stroke="var(--ser2)" stroke-width="2"/>'+(ci.ovSrc!=="est"?'<path d="M'+X(ci.ovDay)+' 12V116" stroke="var(--accent)" stroke-dasharray="3 3"/>':"")+'</svg><p class="muted">'+t("tempHelp")+'</p>';
}
function historial(){const st=cstats(),td=TODAY();
  return '<table><tr><th>'+t("start")+'</th><th>'+t("length")+'</th><th>'+t("period")+'</th></tr>'+st.P.slice().reverse().slice(0,14).map(p=>{const n=st.P[st.P.indexOf(p)+1];return '<tr><td>'+fmt(p.start,{day:"numeric",month:"short",year:"2-digit"})+'</td><td>'+(n?nd(dn(n.start)-dn(p.start)):t("current"))+'</td><td>'+nd(p.n)+'</td></tr>';}).join("")+'</table>'+
  plec("past",t("addPast"),()=>'<div class="dos"><label>'+t("from")+'<input type="date" id="ppFrom" max="'+td+'"></label><label>'+t("to")+'<input type="date" id="ppTo" max="'+td+'"></label></div><button class="btn pri" onclick="addPastPeriod()">'+t("save")+'</button>');}
function setFlowRange(a,b){for(let k=a,i=0;k<=b&&k<=TODAY();k=add(k,1),i++){const d=ensure(k);if((d.flow||0)<2)d.flow=i<3?3:2;}}
function seedPeriod(){const v=$("cyDate").value;if(!v)return;setFlowRange(v,add(v,S.cycle.plen-1));changed();}
function addPastPeriod(){const a=$("ppFrom").value,b=$("ppTo").value||a;if(!a)return;const [f,l]=a<=b?[a,b]:[b,a];if(dn(l)-dn(f)>20){toast("> 20 "+t("days"));return;}setFlowRange(f,l);toast(t("added"));changed();}
function periodToday(){const d=ensure(TODAY());d.flow=Math.max(d.flow||0,3);save();toast(t("saved"));EDIT=TODAY();UI.obre={cy:true};SHEET={type:"day"};render();}

/* ================= FULLS ================= */
function renderSheet(){
  const r=$("capa");if(!SHEET){if(r.firstChild)r.innerHTML="";document.body.style.overflow="";aturaResp();return;}
  if(SHEET.type==="resp"){if(!$("resp"))r.innerHTML=vResp();document.body.style.overflow="hidden";return;}
  const p=r.querySelector(".full"),sc=p?p.scrollTop:0;let b="",ti="";
  if(SHEET.type==="day"){const ci=cycleAt(EDIT);ti=cap(fmt(EDIT,{weekday:"long",day:"numeric",month:"long"}));b=(ci?'<p class="muted">'+punt(ci.phase)+t("cycDay",ci.dayN)+' · '+subName(ci.sub)+'</p>':"")+editorHTML(EDIT);}
  else if(SHEET.type==="habit")({title:ti,body:b}=habitSheet());
  else if(SHEET.type==="hdet")({title:ti,body:b}=habitDet(SHEET.id));
  else if(SHEET.type==="any")({title:ti,body:b}=anySheet());
  else if(SHEET.type==="anye")({title:ti,body:b}=anyEdSheet());
  else if(SHEET.type==="anyl")({title:ti,body:b}=anyLlSheet());
  else if(SHEET.type==="week")({title:ti,body:b}=weekSheet(SHEET.w));
  else if(SHEET.type==="inf")({title:ti,body:b}=informeSheet());
  r.innerHTML='<div class="vel'+(p?" ja":"")+'" onclick="if(event.target===this)closeSheet()"><div class="full" role="dialog" aria-modal="true" aria-label="'+esc(ti)+'"><div class="fh"><h2>'+ti+'</h2><button class="rod" onclick="closeSheet()" aria-label="'+t("close")+'">'+ui("x")+'</button></div>'+b+'</div></div>';
  document.body.style.overflow="hidden";r.querySelector(".full").scrollTop=sc;
}
function closeSheet(){if(noteT){Object.keys(S.days).includes(EDIT)&&clean(EDIT);save();}SHEET=null;UI.delH=false;HF=null;UI.obre={};UI.qs="";UI.ord=false;UI.sonH=null;if(route!=="today")EDIT=TODAY();else if(EDIT>TODAY())EDIT=TODAY();render();}

/* ================= RESPIRA ================= */
const RESP=[["calma",[4,0,6,0]],["quadrada",[4,4,4,4]],["478",[4,7,8,0]]];
let RS={p:0,min:3,on:false};let rT=null,wl=null;
function vResp(){
  const n=[tr("Calma","Calm"),tr("Quadrada","Box"),"4-7-8"];
  return '<div class="resp" id="resp" role="dialog" aria-label="'+tr("Respiració","Breathing")+'"><button class="rod" onclick="closeSheet()" aria-label="'+t("close")+'">'+ui("x")+'</button><div class="bola"><i id="bola"></i><b id="bt">'+(RS.fi?tr("Fet","Done"):tr("Quan vulguis","Whenever you like"))+'</b></div>'+
    '<div id="rc"><div class="seg">'+RESP.map((x,i)=>'<button class="'+(RS.p===i?"on":"")+'" onclick="RS.p='+i+';RS.fi=false;reResp()">'+n[i]+'</button>').join("")+'</div><p class="muted">'+[tr("Agafa aire 4 segons i deixa'l anar en 6. Allargar l'expiració ajuda a baixar pulsacions.","Breathe in for 4 seconds and out for 6. A longer out-breath helps slow your heart rate."),tr("Quatre temps iguals de 4 segons: agafa, aguanta, deixa anar, aguanta.","Four equal counts of 4 seconds: in, hold, out, hold."),tr("Agafa 4, aguanta 7, deixa anar en 8. Si et mareges, torna al ritme normal.","In for 4, hold for 7, out for 8. If you feel dizzy, go back to normal breathing.")][RS.p]+'</p><div class="seg">'+[1,3,5,10].map(m=>'<button class="'+(RS.min===m?"on":"")+'" onclick="RS.min='+m+';reResp()">'+m+' min</button>').join("")+'</div><button class="btn pri" onclick="iniResp()">'+tr("Comença","Start")+'</button></div></div>';
}
function reResp(){$("capa").innerHTML=vResp();}
function iniResp(){const P=RESP[RS.p][1],T_=P.reduce((a,b)=>a+b,0),n=[tr("Agafa aire","Breathe in"),tr("Aguanta","Hold"),tr("Deixa anar","Breathe out"),tr("Aguanta","Hold")],t0=Date.now(),fi=RS.min*60;let ant=-1;
  RS.on=true;RS.fi=false;$("rc").innerHTML='<p class="muted" id="rr"></p><button class="btn" onclick="aturaResp();reResp()">'+tr("Atura","Stop")+'</button>';
  if(navigator.wakeLock)navigator.wakeLock.request("screen").then(w=>{if(RS.on)wl=w;else w.release();}).catch(()=>{});
  const tic=()=>{const s=(Date.now()-t0)/1000,b=$("bola");if(!b)return aturaResp();if(s>=fi&&s%T_<.6){aturaResp();RS.fi=true;const h=S.habits.find(x=>x.active&&(x.ic==="lotus"||x.id==="meditate"));if(h&&!isDone(h,TODAY())){ensure(TODAY()).h=Object.assign({},day(TODAY()).h,{[h.id]:h.type==="count"?h.target:1});save();toast(esc(hname(h))+": "+tr("marcat","done"));}reResp();return;}
    let q=s%T_,i=0;while(q>=P[i]){q-=P[i];i++;}
    if(i!==ant){ant=i;$("bt").textContent=n[i];b.style.transitionDuration=P[i]+"s";b.style.transform="scale("+(i<2?1:.52)+")";}
    const r=Math.max(0,Math.ceil(fi-s));$("rr").textContent=Math.floor(r/60)+":"+pad(r%60);};
  tic();rT=setInterval(tic,100);}
function aturaResp(){clearInterval(rT);rT=null;RS.on=false;if(wl){wl.release().catch(()=>{});wl=null;}}

/* ================= AJUSTOS ================= */
function vSettings(){
  const sec=(id,n,f)=>{const o=UI.sec===id;return '<section class="card"><div class="plec"><button onclick="UI.sec='+(o?"null":"'"+id+"'")+';render()" aria-expanded="'+o+'"><span>'+n+'</span>'+ui(o?"amunt":"baix","s")+'</button>'+(o?'<div class="cos">'+f()+'</div>':"")+'</div></section>';};
  const tgl=(on,js,n)=>'<label class="tgl"><input type="checkbox"'+(on?" checked":"")+' onchange="'+js+'" aria-label="'+esc(n)+'"><i></i></label>';
  const pers=(a,fn)=>a.length?'<div class="chips">'+a.map(c=>'<span class="chip">'+esc(c.name)+'<button onclick="'+fn+'(\''+c.id+'\')" aria-label="'+t("del")+" "+esc(c.name)+'">'+ui("x","s")+'</button></span>').join("")+'</div>':'<p class="muted">'+tr("Encara no n'has escrit cap.","None yet.")+'</p>';
  return titol(t("settings"))+
  sec("hab",t("manageHabits"),()=>[[tr("Cada dia","Daily"),x=>x.active&&isDaily(x)],[t("periodic"),x=>x.active&&!isDaily(x)],[tr("Apagats","Off"),x=>!x.active]].map(([n,f])=>{const l=S.habits.filter(f);return l.length?'<h4>'+n+'</h4><div class="llh">'+l.map(x=>'<div class="hbw" data-id="'+x.id+'"><div class="hb">'+nansa(x)+'<button class="nm'+(x.active?"":" off")+'" onclick="SHEET={type:\'habit\',id:\''+x.id+'\'};render()">'+hic(x)+'<span>'+esc(hname(x))+'</span><small>'+(x.freq==="week"?t("perW",x.per||1):x.freq==="month"?t("perM",x.per||1):x.days.every(Boolean)?"":daysTxt(x.days))+'</small></button>'+tgl(x.active,"toggleH('"+x.id+"',this.checked)",hname(x))+'</div></div>').join("")+'</div>':"";}).join("")+'<div class="row"><button class="btn pri" onclick="SHEET={type:\'habit\',id:null};render()">'+t("addHabit")+'</button></div>')+
  sec("cic",t("cycleSettings"),()=>'<div class="dos"><label>'+t("typLen")+'<input type="number" min="18" max="50" value="'+S.cycle.len+'" onchange="setCyc(\'len\',this.value,18,50)"></label><label>'+t("typPlen")+'<input type="number" min="1" max="12" value="'+S.cycle.plen+'" onchange="setCyc(\'plen\',this.value,1,12)"></label></div>'+[["fertile","showFert"],["mucus","trackMucus"],["lh","trackLH"],["temp","trackTemp"]].map(([k,l])=>'<div class="kv"><span>'+t(l)+'</span>'+tgl(S.cycle[k],"S.cycle."+k+"=this.checked;changed()",t(l))+'</div>').join(""))+
  sec("per",tr("Símptomes i emocions meves","My symptoms & emotions"),()=>'<h4>'+t("symptoms")+'</h4>'+pers(S.symCustom,"delSym")+'<h4>'+t("feelings")+'</h4>'+pers(S.feelCustom,"delFeel")+'<p class="muted">'+tr("Si n'elimines un, també s'esborra dels dies on l'havies posat.","Deleting one also removes it from the days you logged it.")+'</p>')+
  sec("asp",tr("Aspecte i idioma","Appearance & language"),()=>'<div class="seg">'+["auto","light","dark"].map(x=>'<button class="'+(S.theme===x?"on":"")+'" onclick="S.theme=\''+x+'\';changed()">'+L().themeL[x]+'</button>').join("")+'</div><div class="seg"><button class="'+(S.lang==="ca"?"on":"")+'" onclick="S.lang=\'ca\';changed()">Català</button><button class="'+(S.lang==="en"?"on":"")+'" onclick="S.lang=\'en\';changed()">English</button></div>')+
  sec("dades",t("data"),()=>'<p class="sub">'+t("privacy")+'</p><p class="muted">'+t("lastBackup")+': '+(S.lastBackup||t("never"))+'</p><div class="row"><button class="btn pri" onclick="shareBackup()">'+tr("Desa una còpia","Save a backup")+'</button><button class="btn" onclick="UI.imp=!UI.imp;render()">'+t("import")+'</button></div>'+
    (UI.imp?'<label class="btn">'+t("chooseFile")+'<input type="file" accept=".json,application/json,text/plain" class="sr" onchange="importFile(this)"></label><textarea id="impt" rows="3" placeholder="'+t("importPh")+'"></textarea><button class="btn" onclick="importText($(\'impt\').value)">'+t("importBtn")+'</button>':"")+
    (UI.reset?'<p>'+t("resetSure")+'</p><div class="row"><button class="btn mal" onclick="doReset()">'+t("resetYes")+'</button><button class="btn" onclick="UI.reset=false;render()">'+t("cancel")+'</button></div>':'<button class="txt mal" onclick="UI.reset=true;render()">'+t("reset")+'</button>'));
}
const daysTxt=d=>{const f=q=>d.map((v,i)=>!!v===q?L().wd[i]:"").filter(Boolean).join(" ");return d.filter(Boolean).length>4?tr("menys ","not ")+f(false):f(true);};
function toggleH(id,on){const x=S.habits.find(h=>h.id===id);x.active=on;if(on&&(!x.since||x.since>TODAY()))x.since=TODAY();changed();}
function setCyc(k,v,lo,hi){const n=parseInt(v,10);if(n>=lo&&n<=hi)S.cycle[k]=n;changed();}
/* Idees d'hàbits: [nom ca, nom en, símbol, freqüència, vegades, enllaç] */
const IDEES=[["Cultura","Cultura","estrella","day",1,"https://paulagaya.github.io/cultura/"],["Francès 15 min","French 15 min","veu","day",1],["Mòbil lluny","Phone away","mobil","day",1,"","Els primers i els últims 30 minuts del dia.","The first and last 30 minutes of the day."],["Dormir 8 hores","Sleep 8 hours","lluna","day",1],["Dutxa llarga","Everything shower","dutxa","week",1,"","Amb calma, i gua sha en acabar.","Unhurried, with gua sha at the end."],["Cabell i peus","Haircare & feetcare","pinta","week",1],["Diari i gratitud","Journal & gratitude","ploma","week",1],["Planificar la setmana","Plan the week","diana","week",1],["Meal prep","Meal prep","olla","week",1],["Repassar els objectius","Review my goals","diana","month",1],["Trucar a algú que estimo","Call someone I love","amics","week",1]];
let HF=null;
function habitSheet(){
  const ex=SHEET.id?S.habits.find(h=>h.id===SHEET.id):null;
  if(!HF||HF._for!==SHEET.id)HF=ex?{_for:SHEET.id,name:hname(ex),desc:ex.desc||"",ic:ex.ic,type:ex.type,target:ex.target||8,unit:hunit(ex),days:ex.days.slice(),link:ex.link||"",freq:ex.freq||"day",per:ex.per||1}:{_for:null,name:"",desc:"",ic:"fulla",type:"check",target:8,unit:"",days:[1,1,1,1,1,1,1],link:"",freq:"day",per:1};
  const f=HF,sg=(k,o)=>'<div class="seg">'+o.map(([v,n])=>'<button class="'+(f[k]===v?"on":"")+'" onclick="HF.'+k+'=\''+v+'\';renderSheet()">'+n+'</button>').join("")+'</div>';
  const idees=ex?[]:IDEES.map((x,i)=>[x,i]).filter(([x])=>!S.habits.some(h=>h.active&&hname(h).toLowerCase()===tr(x[0],x[1]).toLowerCase()));
  let b=(idees.length?plec("ide",tr("Idees","Ideas"),()=>'<div class="chips">'+idees.map(([x,i])=>'<button class="chip" onclick="posaIdea('+i+')">'+tr(x[0],x[1])+'</button>').join("")+'</div>'):"")+
    '<label>'+tr("Títol curt","Short title")+'<input type="text" value="'+esc(f.name)+'" oninput="HF.name=this.value" autocapitalize="sentences"></label><label>'+tr("Descripció (només es veu si obres l'hàbit)","Description (only shown when you open the habit)")+'<textarea rows="3" oninput="HF.desc=this.value">'+esc(f.desc)+'</textarea></label>'+
    plec("sim",ico(HI[f.ic])+tr("Símbol","Symbol"),()=>tauler(f.ic))+
    '<h4>'+t("freq")+'</h4>'+sg("freq",[["day",t("fDay")],["week",t("fWeek")],["month",t("fMonth")]])+
    (f.freq!=="day"?'<h4>'+(f.freq==="week"?t("timesWeek"):t("timesMonth"))+'</h4><div class="pas"><button class="rod" onclick="HF.per=Math.max(1,HF.per-1);renderSheet()" aria-label="−">'+ui("menys")+'</button><b>'+f.per+'</b><button class="rod" onclick="HF.per=Math.min('+(f.freq==="week"?7:31)+',HF.per+1);renderSheet()" aria-label="+">'+ui("mes")+'</button></div>':
     '<div class="d7">'+L().wd.map((w,i)=>'<button class="'+(f.days[i]?"on":"")+'" onclick="HF.days['+i+']=HF.days['+i+']?0:1;renderSheet()" aria-pressed="'+!!f.days[i]+'">'+w+'</button>').join("")+'</div><h4>'+t("type")+'</h4>'+sg("type",[["check",t("tCheck")],["count",t("tCount")]])+
     (f.type==="count"?'<div class="dos"><label>'+t("target")+'<input type="number" min="1" max="999" value="'+f.target+'" oninput="HF.target=parseInt(this.value,10)||1"></label><label>'+t("unit")+'<input type="text" value="'+esc(f.unit)+'" oninput="HF.unit=this.value"></label></div>':""))+
    '<label>'+t("link")+'<input type="url" placeholder="https://" value="'+esc(f.link)+'" oninput="HF.link=this.value"></label><div class="row"><button class="btn pri" onclick="saveHabit()">'+t("save")+'</button>'+'</div>'+
    (ex?UI.delH?'<p>'+t("delSure")+'</p><div class="row"><button class="btn mal" onclick="delHabit()">'+t("yes")+'</button><button class="btn" onclick="UI.delH=false;renderSheet()">'+t("cancel")+'</button></div>':'<button class="txt mal" onclick="UI.delH=true;renderSheet()">'+t("del")+'</button>':"");
  return {title:ex?t("editHabit"):t("newHabit"),body:b};
}
/* Tots els símbols, per categories i amb cerca */
const simB=(k,w)=>'<button class="'+(HF.ic===k?"on":"")+'" data-w="'+esc(w)+'" onclick="triaSim(\''+k+'\')" aria-label="'+esc(w.split(" ")[0]||k)+'" aria-pressed="'+(HF.ic===k)+'">'+ico(HI[k])+'</button>';
function tauler(){const g=(n,l)=>'<div class="gs"><h4>'+n+'</h4><div class="sims">'+l+'</div></div>';
  setTimeout(filtraSim,0);
  return '<input type="search" id="qs" placeholder="'+tr("Cerca: ioga, te, viatge…","Search in Catalan or English")+'" aria-label="'+tr("Cerca un símbol","Search a symbol")+'" value="'+esc(UI.qs||"")+'" oninput="UI.qs=this.value;filtraSim()"><div class="tau" id="tau">'+
    g(tr("Bàsics","Basics"),BASE.map(k=>simB(k,PAR[k]||k)).join(""))+CATS.map(c=>g(tr(c[0],c[1]),Object.keys(c[2]).map(k=>simB("l-"+k,c[2][k][0]+" "+k)).join(""))).join("")+'<p class="muted" id="qn" hidden>'+tr("Cap símbol amb aquesta paraula.","No symbol matches.")+'</p></div>';}
const pla=x=>String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function filtraSim(){const e=$("tau");if(!e)return;const q=pla(UI.qs||"").trim().split(/\s+/).filter(Boolean);let n=0;
  e.querySelectorAll(".gs").forEach(g=>{let m=0;g.querySelectorAll("button").forEach(b=>{const o=q.every(w=>pla(b.dataset.w).split(/[\s'-]+/).some(p=>p.startsWith(w)));b.hidden=!o;if(o)m++;});g.hidden=!m;n+=m;});$("qn").hidden=!!n;}
function triaSim(k){HF.ic=k;HF.icT=true;const y=$("tau")?$("tau").scrollTop:0;renderSheet();if($("tau"))$("tau").scrollTop=y;filtraSim();}
function posaIdea(i){const x=IDEES[i];Object.assign(HF,{name:tr(x[0],x[1]),desc:tr(x[6],x[7])||"",ic:x[2],freq:x[3],per:x[4],link:x[5]||""});UI.obre.ide=false;renderSheet();}
function saveHabit(){
  const f=HF,nm=(f.name||"").trim();if(!nm){toast(t("habitName")+"?");return;}if(!f.days.some(Boolean))f.days=[1,1,1,1,1,1,1];
  let x=SHEET.id&&S.habits.find(h=>h.id===SHEET.id);if(!x){x={id:"h"+Date.now().toString(36),active:true,since:TODAY()};S.habits.push(x);if(f.ic==="fulla"&&!f.icT)f.ic=iconaDe({name:nm});}
  if(!(x.key&&nm===hname(x)))x.name=nm;const de=(f.desc||"").trim();if(de)x.desc=de;else delete x.desc;x.ic=f.ic;x.type=f.type;if(f.type==="count"){x.target=Math.max(1,f.target||1);if(!(x.ukey&&f.unit===hunit(x))){x.unit=f.unit;delete x.ukey;}}
  x.days=f.days.slice();x.freq=f.freq;if(f.freq!=="day"){x.type="check";x.per=Math.max(1,f.per||1);}else delete x.per;
  const l=(f.link||"").trim();if(/^https?:\/\//i.test(l))x.link=l;else delete x.link;save();toast(t("saved"));closeSheet();
}
function delHabit(){const id=SHEET.id;S.habits=S.habits.filter(h=>h.id!==id);Object.values(S.days).forEach(d=>{if(d.h)delete d.h[id];});Object.keys(S.days).forEach(clean);save();closeSheet();}
function markBackup(){S.lastBackup=new Date().toLocaleDateString(loc());S.lastBackupN=dn(TODAY());save();render();}
async function envia(nom,txt,tipus){
  const f=new File([txt],nom,{type:tipus});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return true;}}catch(e){if(e&&e.name==="AbortError")return false;}
  const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=nom;document.body.appendChild(a);a.click();a.remove();return true;
}
async function shareBackup(){if(await envia("arrel-copia-"+TODAY()+".json",JSON.stringify(S),"application/json"))markBackup();}
function importText(txt){try{const o=JSON.parse(txt);
  if(o&&o.arrel==="merge"){(o.periods||[]).forEach(([a,b])=>setFlowRange(a,b));(o.habits||[]).forEach(x=>{if(!S.habits.find(h=>h.id===x.id))S.habits.push(Object.assign({days:[1,1,1,1,1,1,1],since:TODAY(),active:true,type:"check"},x));});if(o.cycle)Object.assign(S.cycle,o.cycle);
    let n=0;(o.canvis||[]).forEach(x=>{const h=S.habits.find(q=>q.id===x.id);if(!h)return;n++;["name","desc"].forEach(f=>{if(typeof x[f]==="string"&&x[f])h[f]=x[f];});if(HI[x.ic])h.ic=x.ic;});
    if(Array.isArray(o.anys)){const q=importaAnys(o.anys);save();UI.imp=false;toast(plu(q,tr("objectiu afegit","goal added"),tr("objectius afegits","goals added")));go("any");return;}
    if(o.canvis){save();UI.imp=false;toast(plu(n,tr("hàbit actualitzat","habit updated"),tr("hàbits actualitzats","habits updated")));go("today");return;}S.onboarded=true;}
  else{if(!o||o.v!==1||!o.days||!Array.isArray(o.habits))throw 0;S=o;S.onboarded=true;if(!S.lastBackupN)S.lastBackupN=dn(TODAY());}
  _cs=null;_pf=null;migrate();save();UI.imp=false;toast(tr("Importada","Imported"));go("today");}catch(e){toast(t("badImport"));}}
function importFile(i){const f=i.files&&i.files[0];if(f)f.text().then(importText);}
function doReset(){S=fresh();migrate();UI={inf:{},obre:{}};save();go("today");}
