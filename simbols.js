"use strict";
/* Símbols de línia (24×24). Per afegir-ne un, posa'l aquí i sortirà a la llista. */
const HI={
 fulla:'<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14zM5 19l7-7"/>',
 globus:'<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c3 2.500 3.500 5.500 3.500 8.500s-.5 6-3.500 8.500c-3-2.500-3.500-5.500-3.500-8.500s.5-6 3.500-8.500z"/>',
 gota:'<path d="M12 3.500c3.500 4 6 7 6 10.500a6 6 0 0 1-12 0c0-3.500 2.500-6.500 6-10.500z"/>',
 llibre:'<path d="M12 6.500C10 5 7 4.700 4 5v13c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500v13"/>',
 estira:'<circle cx="12" cy="5" r="1.800"/><path d="M4 9.500c5 1.500 11 1.500 16 0M12 10.500v4.500M12 15l-4 5.500M12 15l4 5.500"/>',
 got:'<path d="M6 4h12l-1.500 16h-9zM7 11h10"/>',
 lotus:'<path d="M12 6c2.500 2.500 3.500 5 3.500 7.500S14 18 12 19c-2-1-3.500-3-3.500-5.500S9.500 8.500 12 6zM8.500 12.500C7 11 5 10.300 3 10.300c.5 5 4 8.700 9 8.700M15.500 12.500c1.500-1.500 3.500-2.200 5.500-2.200-.5 5-4 8.700-9 8.700"/>',
 passos:'<path d="M4 6v10.500h16c0-3-2-4-5-4.500-2.500-.5-3.500-2.500-4-5-2.500 1.500-5 1-7-1zM4 19.500h16"/>',
 peses:'<path d="M7 7v10M4 9.500v5M17 7v10M20 9.500v5M7 12h10"/>',
 ploma:'<path d="M5 19l1-4L16.500 4.500l3 3L9 18zM14.500 6.500l3 3"/>',
 mobil:'<rect x="7" y="3.500" width="10" height="17" rx="2.500"/><path d="M4 20L20 4"/>',
 veu:'<path d="M4 5h16v11h-9l-4.500 4v-4H4zM8 9h8M8 12h5"/>',
 poma:'<path d="M12 8c-1.500-1.300-7-1.500-7 4 0 4 2.500 8 5 8 .8 0 1.300-.4 2-.4s1.200.4 2 .4c2.500 0 5-4 5-8 0-5.500-5.500-5.300-7-4zM12 8c0-2 .8-3.500 2.800-4.500"/>',
 pastilla:'<rect x="3" y="8" width="18" height="8" rx="4" transform="rotate(-40 12 12)"/><path d="M9.500 9.300l5.200 5.900"/>',
 sol:'<circle cx="12" cy="12" r="3.500"/><path d="M12 3v2.500M12 18.500V21M3 12h2.500M18.500 12H21M5.600 5.600l1.800 1.800M16.600 16.600l1.800 1.800M18.400 5.600l-1.800 1.800M7.400 16.600l-1.800 1.800"/>',
 lluna:'<path d="M19.500 14A8 8 0 1 1 10 4.500a6.500 6.500 0 0 0 9.500 9.500z"/>',
 casa:'<path d="M4 11l8-7 8 7v9H4zM9.500 20v-6h5v6"/>',
 piano:'<rect x="3.500" y="5" width="17" height="14" rx="1.500"/><path d="M9 5v14M15 5v14M7.500 5v7h3V5M13.500 5v7h3V5"/>',
 moneda:'<circle cx="12" cy="12" r="8.500"/><path d="M15.500 8.800A4.300 4.300 0 1 0 15.500 15.200M7 11h5.500M7 13.200h5"/>',
 foto:'<rect x="3.500" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.500"/><path d="M4 17l5-4 3 2.500 3.500-3.500 5 4.500"/>',
 pinzell:'<path d="M19.500 4.500L11 13M9 12.500c-2.500 0-3.500 1.500-3.500 3.500 0 1.500-.8 2.500-2 3 4 1.500 8.500.5 8.500-3.500 0-1.500-1.300-3-3-3z"/>',
 dutxa:'<path d="M5 20V7a3 3 0 0 1 6 0M7.500 10a3.500 3.500 0 0 1 7 0zM8.500 13.500v1M11 13.500v1M13.500 13.500v1M8.500 17.500v1M11 17.500v1M13.500 17.500v1"/>',
 pinta:'<path d="M4 6h16v5H4zM6 11v7M9 11v7M12 11v7M15 11v7M18 11v7"/>',
 cor:'<path d="M12 19.500C7 16 4 13 4 9.500a4 4 0 0 1 8-1.500 4 4 0 0 1 8 1.500c0 3.500-3 6.500-8 10z"/>',
 olla:'<path d="M5 10h14v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM3 12h2M19 12h2M9 7c0-1.500 1-1.500 1-3M14 7c0-1.500 1-1.500 1-3"/>',
 diana:'<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8"/>',
 rellotge:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',
 nota:'<circle cx="7" cy="17.500" r="2.500"/><circle cx="17" cy="15.500" r="2.500"/><path d="M9.500 17.500V6l10-2v11.500"/>',
 cotxe:'<path d="M4 17v-5l2-5.500h12l2 5.500v5zM4 12h16M7.500 14.600v.1M16.500 14.600v.1M6 17v2M18 17v2"/>',
 bici:'<circle cx="6" cy="16" r="3.500"/><circle cx="18" cy="16" r="3.500"/><path d="M6 16l3.500-7h6L18 16M9.500 9l4 7L15.500 9M8 9h3M15.500 9V6.500h2"/>',
 tassa:'<path d="M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 9.500h1.500a2.500 2.500 0 0 1 0 5H16M4 21h13"/>',
 estrella:'<path d="M12 4l2.300 5.200 5.700.6-4.300 3.800 1.200 5.600L12 16.300l-4.900 2.900 1.200-5.600L4 9.800l5.700-.6z"/>',
 amics:'<circle cx="8.500" cy="8.500" r="3"/><circle cx="16.500" cy="9.500" r="2.300"/><path d="M3 19c0-3.500 2.500-5.500 5.500-5.500S14 15.500 14 19M16 14.500c3 0 5 1.500 5 4.500"/>'
};
const UIC={
 avui:'<path d="M12 21v-9M12 14C7 14 5 11 5 7c4.500 0 7 2 7 7zM12 12c0-4 2-6.500 7-6.500 0 4.500-2.500 6.500-7 6.500z"/>',
 diana:'<path d="M6 21V4h11.500l-2.500 4 2.500 4H6"/>',
 calendari:'<rect x="3.500" y="5" width="17" height="15.500" rx="3"/><path d="M3.500 10h17M8 3v4M16 3v4"/>',
 cicle:'<path d="M20 12a8 8 0 1 1-4-6.900"/><circle cx="18" cy="6.500" r="1.600"/>',
 dades:'<path d="M5 20v-7M12 20V5M19 20v-10"/>',
 ajustos:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 esq:'<path d="M14.500 5.500L8 12l6.500 6.500"/>',dre:'<path d="M9.500 5.500L16 12l-6.500 6.500"/>',baix:'<path d="M5.500 9.500L12 16l6.500-6.500"/>',amunt:'<path d="M5.500 14.500L12 8l6.500 6.500"/>',
 ok:'<path d="M5.500 12.500l4.300 4.300L18.500 8"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',mes:'<path d="M12 5v14M5 12h14"/>',menys:'<path d="M5 12h14"/>',
 fora:'<path d="M8 16L17 7M10 7h7v7"/>',info:'<circle cx="12" cy="12" r="8.500"/><path d="M12 11v5.500M12 7.800v.1"/>',
 llamp:'<path d="M13 3L6 13.500h5L10 21l8-11h-5.500z"/>',emocio:'<path d="M12 19.500C7 16 4 13 4 9.500a4 4 0 0 1 8-1.500 4 4 0 0 1 8 1.500c0 3.500-3 6.500-8 10z"/>',
 aire:'<path d="M3 9h11a2.800 2.800 0 1 0-2.600-3.800M3 13h15a2.800 2.800 0 1 1-2.600 3.800M3 17h7.500"/>',full:'<path d="M6 3.500h9l3.500 3.500v13.500H6zM9 11h6.500M9 14.500h6.500"/>'
};
const ico=(p,c)=>'<svg class="ic '+(c||"")+'" viewBox="0 0 24 24" aria-hidden="true">'+p+'</svg>';
const ui=(k,c)=>ico(UIC[k]||"",c),hic=h=>ico(HI[h.ic]||HI.fulla);
const EMO=/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D]/gu;
/* Hàbits antics: tria el símbol pel nom i, si no, per l'emoji que tenien */
const PERNOM=[[/capital|geogra/i,"globus"],[/skin|crema|cara|face/i,"gota"],[/llegi|read|llibre|book|leer/i,"llibre"],[/estir|stretch|ioga|yoga|pilates/i,"estira"],[/aigua|water|agua/i,"got"],[/medit|respir|breath|gua/i,"lotus"],[/camin|walk|pass/i,"passos"],[/exerc|workout|gym|gim|esport|sport|força/i,"peses"],[/diari|journal|escri|grat/i,"ploma"],[/pantall|screen|mòbil|phone|social|xarx/i,"mobil"],[/franc|french|angl|engl|idiom|català/i,"veu"],[/meal|cuin|cook|menjar prep/i,"olla"],[/fruit|verdur|veg|menj|eat/i,"poma"],[/vitam|pastill|medic/i,"pastilla"],[/dutxa|shower|bany/i,"dutxa"],[/cabell|hair|pèl|feet|peus/i,"pinta"],[/llum|sun|sol\b/i,"sol"],[/dorm|sleep|son\b|llit|bed/i,"lluna"],[/orden|room|habita|neteja|clean|tidy/i,"casa"],[/piano/i,"piano"],[/diner|money|estalvi|sav/i,"moneda"],[/foto|photo/i,"foto"],[/crea|pint|draw|dibui|diy|scrap/i,"pinzell"],[/música|music|guitar/i,"nota"],[/objec|goal|review|plan/i,"diana"],[/conduir|driv|teòric/i,"cotxe"],[/bici|bike/i,"bici"],[/café|cafè|caff|matcha|\bte\b|tea/i,"tassa"],[/cultura|curios/i,"estrella"],[/amic|friend|famíl|trucar|call/i,"amics"]];
const PEREMO={"🌍":"globus","🧴":"gota","📖":"llibre","📚":"llibre","🧘":"estira","💧":"got","🌿":"lotus","🚶":"passos","🏃":"peses","🏋":"peses","💪":"peses","✍":"ploma","📝":"ploma","📵":"mobil","📱":"mobil","🥗":"poma","🍎":"poma","💊":"pastilla","☀":"sol","🌙":"lluna","😴":"lluna","🧹":"casa","🎹":"piano","💶":"moneda","💰":"moneda","📸":"foto","📷":"foto","✨":"pinzell","🎨":"pinzell","🚿":"dutxa","🛁":"dutxa","❤":"cor","🎵":"nota","🎶":"nota","🚗":"cotxe","🚲":"bici","🚴":"bici","☕":"tassa","🍵":"tassa","⭐":"estrella","🎯":"diana","⏰":"rellotge"};
function iconaDe(h){const d=typeof DEF_HABITS!=="undefined"&&DEF_HABITS.find(x=>x.id===h.id);if(d)return d.ic;const n=PERNOM.find(([r])=>r.test(h.name||h.key||""));if(n)return n[1];for(const e in PEREMO)if((h.emoji||"").includes(e))return PEREMO[e];return "fulla";}
