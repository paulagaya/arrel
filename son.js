"use strict";
/* ================= SON =================
   Cada dia pot tenir bed i wake ("23:30", "07:45"); sleep són les hores, calculades o posades a mà.
   La nit s'apunta al dia que et despertes. Les hores es compten des de les 12 del migdia per no partir la nit en dos. */
const minD=h=>{const [a,b]=h.split(":").map(Number);return a*60+b;},desMig=h=>(minD(h)+720)%1440;
const dura=(b,w)=>(minD(w)-minD(b)+1440)%1440,horaT=m=>{const q=((Math.round(m)+720)%1440+1440)%1440;return Math.floor(q/60)+":"+pad(q%60);};
const hm=h=>{const m=Math.round(h*60);return Math.floor(m/60)+" h"+(m%60?" "+pad(m%60):"");},minT=m=>m>=60?hm(m/60):Math.round(m)+" min";
const sonVal=d=>d.bed&&d.wake?horaT(desMig(d.bed))+"–"+horaT(desMig(d.wake))+" · "+hm(d.sleep):d.sleep!=null?hm(d.sleep):"";
function ultimaNit(k){for(let i=1;i<=14;i++){const d=day(add(k,-i));if(d.bed&&d.wake)return d;}return null;}
const sonTxt=d=>d.bed&&d.wake?'<b>'+hm(d.sleep)+'</b>'+(d.sleep>14?'<small>'+tr("Són moltes hores: mira que l'hora de despertar-te sigui la bona.","That's a lot: check your wake-up time.")+'</small>':""):'<small>'+tr("Posa les dues hores i et dic quant has dormit.","Set both times to see how long you slept.")+'</small>';
function sonEd(k){
  const d=day(k),u=ultimaNit(k),h=UI.sonH!=null?UI.sonH:d.sleep!=null&&!d.bed&&!d.wake;
  let b='<div class="seg"><button class="'+(h?"":"on")+'" onclick="UI.sonH=false;render()">'+tr("Amb horari","With times")+'</button><button class="'+(h?"on":"")+'" onclick="UI.sonH=true;render()">'+tr("Només hores","Just hours")+'</button></div>';
  if(h)return b+'<div class="pas"><button class="rod" onclick="sleepD(-0.5)" aria-label="'+tr("Mitja hora menys","Half an hour less")+'">'+ui("menys")+'</button><b>'+(d.sleep!=null?hm(d.sleep):"—")+'</b><button class="rod" onclick="sleepD(0.5)" aria-label="'+tr("Mitja hora més","Half an hour more")+'">'+ui("mes")+'</button></div>';
  const inp=(f,n)=>'<label>'+n+'<input type="time" class="hora" value="'+(d[f]||"")+'" oninput="posaH(\''+f+'\',this.value)" onblur="fiH()"></label>';
  return b+'<div class="dos">'+inp("bed",tr("Em vaig adormir","Fell asleep"))+inp("wake",tr("M'he despertat","Woke up"))+'</div><div class="sont" id="sont" role="status">'+sonTxt(d)+'</div>'+(u&&!d.bed&&!d.wake?'<div class="row cen"><button class="btn sm" onclick="copiaNit()">'+tr("Com l'última nit: ","Same as last night: ")+horaT(desMig(u.bed))+'–'+horaT(desMig(u.wake))+'</button></div>':"");
}
/* Mentre el selector d'hora és obert no es torna a dibuixar res, perquè a l'iPhone es tancaria */
function posaH(f,v){const d=ensure(EDIT);if(/^\d\d:\d\d/.test(v))d[f]=v.slice(0,5);else delete d[f];if(d.bed&&d.wake&&d.bed!==d.wake)d.sleep=Math.round(dura(d.bed,d.wake)*100/60)/100;else delete d.sleep;save();if($("sont"))$("sont").innerHTML=sonTxt(d.sleep!=null?d:{});}
function fiH(){setTimeout(()=>{const a=document.activeElement;if(a&&/INPUT|TEXTAREA/.test(a.tagName))return;clean(EDIT);save();const y=scrollY;render();scrollTo(0,y);},60);}
function copiaNit(){const u=ultimaNit(EDIT),d=ensure(EDIT);d.bed=u.bed;d.wake=u.wake;d.sleep=u.sleep;changed();}

/* ---------- Gràfiques ---------- */
function stSon(){
  const ks=rang(),Z=ks.filter(k=>day(k).sleep!=null&&day(k).sleep>0),N=Z.filter(k=>day(k).bed&&day(k).wake).map(k=>{const b=desMig(day(k).bed);return {k,b,w:b+dura(day(k).bed,day(k).wake)};}),ob=S.sonObj||8;
  if(Z.length<3)return '<section class="card">'+falten(Z.length,3,tr("nits apuntades en aquest període","nights logged in this period"))+'<p class="muted">'+tr("Apunta-les a Avui, a l'apartat Son.","Log them under Today, in Sleep.")+'</p></section>';
  const hs=Z.map(k=>day(k).sleep),mB=mean(N.map(x=>x.b)),mW=mean(N.map(x=>x.w));
  let h='<div class="tres"><div><b>'+hm(mean(hs))+'</b><small>'+tr("per nit","per night")+'</small></div><div><b>'+(N.length?horaT(mB):"—")+'</b><small>'+tr("t'adorms","you fall asleep")+'</small></div><div><b>'+(N.length?horaT(mW):"—")+'</b><small>'+tr("et despertes","you wake up")+'</small></div></div>';
  // les últimes 14 nits, d'hora a hora
  const td=TODAY(),U=[];for(let i=13;i>=0;i--){const k=add(td,-i);U.push([k,(d=>d.bed&&d.wake&&d.sleep?[desMig(d.bed),desMig(d.bed)+dura(d.bed,d.wake)]:null)(day(k))]);}
  const V=U.filter(x=>x[1]).map(x=>x[1]);
  if(V.length>=2){const lo=Math.floor((Math.min(...V.map(x=>x[0]))-20)/60)*60,hi=Math.ceil((Math.max(...V.map(x=>x[1]))+20)/60)*60,Y=m=>8+(m-lo)*160/(hi-lo),st=hi-lo>720?180:120;let g="";
    for(let m=Math.ceil(lo/st)*st;m<=hi;m+=st)g+='<path d="M34 '+Y(m).toFixed(1)+'H318" stroke="var(--grid)"/><text x="0" y="'+(Y(m)+4).toFixed(1)+'">'+horaT(m)+'</text>';
    U.forEach(([k,x],i)=>{const cx=46+i*20.4;if(x)g+='<rect x="'+(cx-5.5).toFixed(1)+'" y="'+Y(x[0]).toFixed(1)+'" width="11" height="'+Math.max(4,Y(x[1])-Y(x[0])).toFixed(1)+'" rx="5.500" stroke="none" fill="var('+((x[1]-x[0])/60>=ob?"--accent":"--s1")+')"/>';g+='<text x="'+cx.toFixed(1)+'" y="188" text-anchor="middle"'+(dow(k)>4?' style="fill:var(--ink);font-weight:700"':"")+'>'+L().wd[dow(k)]+'</text>';});
    h+='<section class="card">'+cap3(tr("Les últimes 14 nits","Last 14 nights"),"nit",tr("Cada barra va de quan et vas adormir a quan et vas despertar. Si comencen i acaben a la mateixa alçada, dorms a hores regulars.","Each bar runs from when you fell asleep to when you woke up. If they line up, your schedule is regular."))+'<svg class="gr" viewBox="0 0 320 194" role="img" aria-label="'+tr("Hora d'adormir-te i de despertar-te cada nit","Bedtime and wake-up time each night")+'">'+g+'</svg><div class="lleg"><span><i style="background:var(--accent)"></i>'+nf(ob)+' h '+tr("o més","or more")+'</span><span><i style="background:var(--s1)"></i>'+tr("menys","less")+'</span></div></section>';}
  // evolució: per setmanes o per mesos
  const mes=RANG!==30,G={};Z.forEach(k=>{const q=mes?k.slice(0,7):add(k,-dow(k));(G[q]=G[q]||[]).push(day(k).sleep);});const E=Object.keys(G).sort().slice(-12),bo=hs.filter(x=>x>=ob-.01).length;
  h+='<section class="card"><div class="ch"><h3>'+(mes?tr("Hores per mes","Hours by month"):tr("Hores per setmana","Hours by week"))+'</h3></div>'+(E.length>1?cols(E.map(q=>({v:mean(G[q]),l:mes?fmt(q+"-15",{month:E.length>7?"narrow":"short"}):fmt(q,{day:"numeric",month:"numeric"}),tx:nf(mean(G[q])),c:mean(G[q])>=ob?"":"var(--s1)"})),10):"")+
    '<div class="kv"><span>'+tr("Nits de ","Nights of ")+nf(ob)+' h '+tr("o més","or more")+'</span><b>'+bo+tr(" de "," of ")+hs.length+'</b></div><div class="kv"><span>'+tr("El meu objectiu","My goal")+'</span><span class="cnt"><button onclick="S.sonObj='+Math.max(4,ob-.5)+';changed()" aria-label="'+tr("Mitja hora menys","Half an hour less")+'">'+ui("menys","s")+'</button><b class="amp">'+nf(ob)+' h</b><button onclick="S.sonObj='+Math.min(12,ob+.5)+';changed()" aria-label="'+tr("Mitja hora més","Half an hour more")+'">'+ui("mes","s")+'</button></span></div></section>';
  const W=[0,1,2,3,4,5,6].map(i=>Z.filter(k=>dow(k)===i).map(k=>day(k).sleep));
  if(Z.length>=10)h+='<section class="card">'+cap3(tr("Per dia de la setmana","By weekday"),"sw",tr("La nit compta al dia que et despertes: la barra de dissabte és la nit de divendres a dissabte.","Each night counts on the day you wake up: Saturday's bar is Friday night."))+cols(W.map((a,i)=>({v:a.length?mean(a):null,l:L().wd[i],tx:a.length?nf(mean(a)):""})),10)+'</section>';
  // horari
  if(N.length>=5){const sB=sdev(N.map(x=>x.b)),cs=N.filter(x=>dow(x.k)>4),es=N.filter(x=>dow(x.k)<5),B=N.slice().sort((a,b)=>a.b-b.b);
    let q='<div class="kv"><span>'+tr("L'hora d'adormir-te varia","Your bedtime varies by")+'</span><b>± '+minT(sB)+'</b></div><div class="kv"><span>'+tr("La nit que et vas adormir més aviat","Earliest night")+'</span><b>'+horaT(B[0].b)+' <small>'+fmtShort(B[0].k)+'</small></b></div><div class="kv"><span>'+tr("La que més tard","Latest night")+'</span><b>'+horaT(B[B.length-1].b)+' <small>'+fmtShort(B[B.length-1].k)+'</small></b></div>';
    if(cs.length>1&&es.length>1){const d=mean(cs.map(x=>(x.b+x.w)/2))-mean(es.map(x=>(x.b+x.w)/2));q+='<div class="kv"><span>'+tr("El cap de setmana, el teu horari","At weekends, your schedule")+'</span><b>'+(Math.abs(d)<15?tr("és el mateix","stays the same"):tr("va ","runs ")+minT(Math.abs(d))+(d>0?tr(" més tard"," later"):tr(" més aviat"," earlier")))+'</b></div>';}
    h+='<section class="card">'+cap3(tr("Horari","Schedule"),"hr",tr("Adormir-te i despertar-te a hores semblants ajuda a descansar tant com dormir prou hores.","Going to bed and waking up at similar times helps you rest, as much as sleeping enough hours."))+q+'</section>';}
  // son i com et trobes
  const bz=f=>[["<6",0,6],["6–7",6,7],["7–8",7,8],["8–9",8,9],["9+",9,99]].map(([l,a,b])=>[l,Z.filter(k=>day(k)[f]&&day(k).sleep>=a&&day(k).sleep<b).map(k=>day(k)[f])]);
  [["mood",tr("Hores de son i ànim","Hours of sleep and mood"),tr("Ànim mitjà segons les hores que vas dormir. Només surten les franges amb dos dies o més.","Average mood by how long you slept. Only ranges with two or more days are shown.")],["energy",tr("Hores de son i energia","Hours of sleep and energy"),tr("Energia mitjana segons les hores que vas dormir. Només surten les franges amb dos dies o més.","Average energy by how long you slept. Only ranges with two or more days are shown.")]].forEach(([f,n,x])=>{const q=bz(f);if(q.filter(a=>a[1].length>=2).length>=2)h+='<section class="card">'+cap3(n,"so"+f,x)+cols(q.map(([l,a])=>({v:a.length>1?mean(a):null,l,tx:a.length>1?nf(mean(a)):""})),5)+'</section>';});
  if(N.length>=12){const md=N.map(x=>x.b).sort((a,b)=>a-b)[N.length>>1],r=[["mood",tr("l'ànim","mood")],["energy",tr("l'energia","energy")]].map(([f,n])=>{const p=(c)=>N.filter(x=>day(x.k)[f]&&c(x)).map(x=>day(x.k)[f]),c=compara(p(x=>x.b<md),p(x=>x.b>=md));return c?'<div class="des"><p>'+tr("Quan t'adorms abans de les ","When you fall asleep before ")+'<b>'+horaT(md)+'</b>'+tr(", l'endemà tens ",", the next day your ")+n+' '+nf(Math.abs(c.d))+tr(" punts "," points ")+(c.d>0?(f==="mood"?tr("més alt","higher"):tr("més alta","higher")):(f==="mood"?tr("més baix","lower"):tr("més baixa","lower")))+'.</p><small>'+tr("Basat en ","Based on ")+c.n+tr(" nits"," nights")+'</small></div>':"";}).join("");if(r)h+='<section class="card">'+r+'</section>';}
  return h;
}
