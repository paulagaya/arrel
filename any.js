"use strict";
/* ================= COSES PER FER AQUEST ANY =================
   No són hàbits: es fan un cop (o més, si vols) i no tenen ratxa ni percentatge diari.
   Es desen a S.anys: {id, any, t, desc, ic, f:[{k:data, n:nota}]} */
const anyDef=()=>{const [y,m]=TODAY().split("-").map(Number);return m===12?y+1:y;};
const anyV=()=>UI.any||anyDef();
const deAny=y=>S.anys.filter(x=>x.any===y),anyX=id=>S.anys.find(x=>x.id===id),anyO=(t_,id)=>"SHEET={type:'"+t_+"',id:"+(id?"'"+id+"'":"null")+"};HF=null;UI.anyF=null;render()";
const SIMA=[[/\brcp\b|\bcpr\b|auxili/,"l-heart-pulse"],[/conduir|teoric|practic|carnet|driv/,"l-car"],[/viat|pais|trip|travel/,"l-plane"],[/master|grau|univers/,"l-graduation-cap"],[/estalvi|euros?\b|€|savings/,"l-piggy-bank"],[/habitaci|room/,"l-bed-double"],[/sortida de sol|sunrise/,"l-sunrise"],[/estrelles|acampa|stars/,"l-tent"],[/recepta|recipe/,"l-chef-hat"]];
/* Tria un símbol pel títol: primer els casos coneguts, després les paraules dels símbols */
function simDe(n){const p=pla(n),r=SIMA.find(x=>x[0].test(p)&&HI[x[1]]);if(r)return r[1];const b=iconaDe({name:n});if(b!=="fulla")return b;
  const ws=p.split(/[^a-z0-9]+/).filter(w=>w.length>3);for(const w of ws)for(const c of CATS)for(const k in c[2])if(pla(c[2][k][0]).split(/[\s']+/).some(q=>q.length>3&&(q===w||q+"s"===w||w+"s"===q)))return "l-"+k;return "estrella";}

function vAny(){
  const y=anyV(),A=deAny(y),fe=A.filter(x=>x.f.length).sort((a,b)=>a.f[0].k<b.f[0].k?-1:1),pe=A.filter(x=>!x.f.length),ya=+TODAY().slice(0,4);
  let h='<div class="tt"><div><h2>'+y+'</h2><p class="muted">'+tr("Coses que vull fer almenys un cop","Things I want to do at least once")+'</p></div><div class="nav2"><button class="rod" onclick="UI.any='+(y-1)+';render()" aria-label="'+(y-1)+'"'+(y<=ya&&!deAny(y-1).length?" disabled":"")+'>'+ui("esq")+'</button><button class="rod" onclick="UI.any='+(y+1)+';render()" aria-label="'+(y+1)+'"'+(y>ya?" disabled":"")+'>'+ui("dre")+'</button></div></div>';
  const bot='<div class="row"><button class="btn pri" onclick="'+anyO("anye")+'">'+tr("Afegeix-ne una","Add one")+'</button><button class="btn" onclick="'+anyO("anyl")+'">'+tr("Enganxa una llista","Paste a list")+'</button></div>';
  if(!A.length)return h+'<section class="card"><p class="sub">'+tr("Un viatge, un curs, un concert, aprendre a fer una cosa. Aquí no hi ha ratxes ni dies: quan la fas, queda feta.","A trip, a course, a concert, learning something. No streaks or days here: once you do it, it's done.")+'</p>'+bot+'</section>';
  h+='<div class="anyp"><b>'+fe.length+'<small> '+tr("de","of")+' '+A.length+' '+(fe.length===1&&A.length===1?tr("feta","done"):tr("fetes","done"))+'</small></b>'+barra(fe.length*100/A.length)+'</div>';
  const rj=(l,n)=>l.length?'<h4 class="anyh">'+n+'</h4><div class="anyg">'+l.map(x=>'<button class="anyt'+(x.f.length?" fet":"")+'" onclick="'+anyO("any",x.id)+'">'+hic(x)+'<span>'+esc(x.t)+'</span><small>'+(x.f.length?fmt(x.f[0].k,{day:"numeric",month:"long"})+(x.f.length>1?" · "+x.f.length+tr(" cops"," times"):""):tr("per fer","to do"))+'</small>'+(x.f.length?'<em>'+ui("ok")+'</em>':"")+'</button>').join("")+'</div>':"";
  h+=rj(pe,tr("Per fer","To do"))+rj(fe,tr("Fetes","Done"))+bot;
  if(y<ya&&pe.length)h+='<button class="linia" onclick="passaAny('+y+')"><span class="g"><b>'+tr("Passa al ","Move to ")+ya+tr(" les que falten"," the ones left")+'</b></span>'+ui("dre","s")+'</button>';
  return h;
}
function passaAny(y){deAny(y).filter(x=>!x.f.length).forEach(x=>{x.any=+TODAY().slice(0,4);});UI.any=null;changed();}
/* Fitxa: descripció, quan la vas fer i nota */
function anySheet(){
  const x=anyX(SHEET.id);if(!x)return {title:"",body:""};const td=TODAY(),q=x.any>+td.slice(0,4),f=UI.anyF;
  let b='<p class="muted">'+tr("Per al ","For ")+x.any+'</p>'+(x.desc?'<p class="sub dsc">'+esc(x.desc)+'</p>':"");
  if(x.f.length)b+='<section class="card">'+x.f.map((r,i)=>'<div class="des"><div class="ch"><h3>'+cap(fmt(r.k,{weekday:"long",day:"numeric",month:"long",year:"numeric"}))+'</h3><span class="dr"><button class="inf" onclick="anyTreu('+i+')" aria-label="'+tr("Treu aquesta data","Remove this date")+'">'+ui("x","s")+'</button></span></div><textarea rows="2" aria-label="'+tr("Nota","Note")+'" placeholder="'+tr("Com va anar?","How was it?")+'" oninput="anyNota('+i+',this.value)">'+esc(r.n||"")+'</textarea></div>').join("")+'</section>';
  if(q)b+='<p class="muted">'+tr("La podràs marcar com a feta a partir de l'1 de gener.","You can mark it as done from 1 January.")+'</p>';
  else if(f)b+='<section class="card"><label>'+tr("Quin dia va ser?","What day was it?")+'<input type="date" id="anyD" value="'+td+'" max="'+td+'"></label><div class="row"><button class="btn pri" onclick="anyFet()">'+tr("Desa","Save")+'</button><button class="btn" onclick="UI.anyF=null;renderSheet()">'+t("cancel")+'</button></div></section>';
  else b+='<div class="row"><button class="btn'+(x.f.length?"":" pri")+'" onclick="UI.anyF=1;renderSheet()">'+(x.f.length?tr("L'he tornat a fer","I did it again"):tr("Ja l'he feta","I've done it"))+'</button></div>';
  return {title:esc(x.t),body:b+'<button class="txt" onclick="'+anyO("anye",x.id)+'">'+tr("Edita","Edit")+'</button>'};
}
const ordF=x=>x.f.sort((a,b)=>a.k<b.k?-1:1);
function anyFet(){const x=anyX(SHEET.id),k=$("anyD").value;if(!k||k>TODAY())return;x.f.push({k});ordF(x);UI.anyF=null;save();render();}
function anyTreu(i){anyX(SHEET.id).f.splice(i,1);save();render();}
let anT;function anyNota(i,v){const r=anyX(SHEET.id).f[i];if(v.trim())r.n=v;else delete r.n;clearTimeout(anT);anT=setTimeout(save,300);}
/* Afegir i editar */
const IDEA=[["Veure una sortida de sol","Watch a sunrise"],["Viatjar a un lloc nou","Travel somewhere new"],["Anar a un concert","Go to a concert"],["Dormir sota les estrelles","Sleep under the stars"],["Aprendre una recepta de l'àvia","Learn a recipe from my grandma"],["Fer un voluntariat","Volunteer"]];
function anyEdSheet(){
  const x=SHEET.id?anyX(SHEET.id):null;if(!HF)HF=x?{name:x.t,desc:x.desc||"",ic:x.ic,icT:true}:{name:"",desc:"",ic:"estrella"};
  const b=(x?"":plec("ide",tr("Idees","Ideas"),()=>'<div class="chips">'+IDEA.map((q,i)=>'<button class="chip" onclick="HF.name=tr(IDEA['+i+'][0],IDEA['+i+'][1]);if(!HF.icT)HF.ic=simDe(HF.name);UI.obre.ide=false;renderSheet()">'+tr(q[0],q[1])+'</button>').join("")+'</div>'))+
    '<label>'+tr("Què vols fer?","What do you want to do?")+'<input type="text" id="anyN" maxlength="80" value="'+esc(HF.name)+'" oninput="HF.name=this.value" autocapitalize="sentences"></label><label>'+tr("Detalls (opcional)","Details (optional)")+'<textarea rows="3" oninput="HF.desc=this.value">'+esc(HF.desc)+'</textarea></label>'+
    plec("sim",ico(HI[HF.ic])+tr("Símbol","Symbol"),()=>tauler(),HF.icT?"":tr("automàtic","automatic"))+'<div class="row"><button class="btn pri" onclick="anyDesa()">'+t("save")+'</button></div>'+
    (x?UI.delH?'<p>'+tr("Segur que la vols eliminar?","Are you sure you want to delete it?")+'</p><div class="row"><button class="btn mal" onclick="S.anys=S.anys.filter(q=>q.id!==SHEET.id);save();closeSheet()">'+t("yes")+'</button><button class="btn" onclick="UI.delH=false;renderSheet()">'+t("cancel")+'</button></div>':'<button class="txt mal" onclick="UI.delH=true;renderSheet()">'+t("del")+'</button>':"");
  return {title:x?tr("Edita","Edit"):tr("Per fer el ","To do in ")+anyV(),body:b};
}
const nouAny=(n,i)=>({id:"a"+Date.now().toString(36)+(i||0),any:anyV(),t:n.slice(0,80),ic:simDe(n),f:[]});
function anyDesa(){const n=HF.name.trim(),x=SHEET.id&&anyX(SHEET.id);if(!n){$("anyN").focus();return;}const o=x||nouAny(n);o.t=n;if(HF.icT)o.ic=HF.ic;const d=HF.desc.trim();if(d)o.desc=d;else delete o.desc;if(!x)S.anys.push(o);save();closeSheet();}
function anyLlSheet(){return {title:tr("Enganxa una llista","Paste a list"),body:'<p class="sub">'+tr("Una cosa per línia. Cada una rep un símbol, que després pots canviar.","One thing per line. Each gets a symbol, which you can change later.")+'</p><textarea id="anyL" rows="9" aria-label="'+tr("Llista","List")+'"></textarea><div class="row"><button class="btn pri" onclick="anyLlista()">'+tr("Afegeix-les","Add them")+'</button></div>'};}
function anyLlista(){const te=new Set(deAny(anyV()).map(x=>pla(x.t))),l=$("anyL").value.split("\n").map(s=>s.replace(/^\s*(?:[-–•*·]|\d+[.)])\s*/,"").replace(EMO,"").trim()).filter(s=>s&&!te.has(pla(s))&&te.add(pla(s)));if(!l.length)return;l.forEach((n,i)=>S.anys.push(nouAny(n,i)));save();closeSheet();}
/* Al dia: el que vas fer aquell dia de la llista de l'any */
const anyDia=k=>S.anys.filter(x=>x.f.some(r=>r.k===k)).map(x=>'<button class="linia" onclick="'+anyO("any",x.id)+'"><span class="num">'+hic(x)+'</span><span class="g"><b>'+esc(x.t)+'</b><small>'+tr("De la llista del ","From your list for ")+x.any+'</small></span>'+ui("ok","s")+'</button>').join("");
/* Objectius d'un fitxer. Si hi ha un hàbit apagat amb el mateix nom, n'agafa la descripció i el símbol i, si no l'has marcat mai, el treu dels hàbits */
function importaAnys(l){let n=0;
  l.forEach((x,i)=>{if(!x||typeof x.t!=="string"||!x.t.trim())return;const y=Number.isInteger(x.any)?x.any:anyDef(),noms=[x.t,...(Array.isArray(x.igual)?x.igual:[])].map(pla),h=S.habits.find(q=>!q.active&&noms.includes(pla(hname(q))));
    if(!S.anys.some(q=>q.any===y&&noms.includes(pla(q.t)))){const t_=x.t.trim().slice(0,80),d=(h&&h.desc)||(typeof x.desc==="string"?x.desc.trim():""),o={id:"a"+Date.now().toString(36)+i,any:y,t:t_,ic:h&&h.ic!=="fulla"&&HI[h.ic]?h.ic:HI[x.ic]?x.ic:simDe(t_),f:[]};if(d)o.desc=d;S.anys.push(o);n++;}
    if(h&&!Object.values(S.days).some(d=>d.h&&d.h[h.id]))S.habits=S.habits.filter(q=>q!==h);});
  return n;}
