"use strict";
/* ================= TEXTOS (CA / EN) ================= */
const I18N={
ca:{
 today:"Avui",calendar:"Calendari",cycle:"Cicle",insights:"Estadístiques",settings:"Ajustos",
 morning:"Bon dia",afternoon:"Bona tarda",night:"Bona nit",backToday:"Tornar a avui",
 habits:"Hàbits",noHabits:"Cap hàbit programat per a aquest dia.",streak:n=>"ratxa de "+n+" dies",streakW:n=>"ratxa de "+n+" setmanes",streakM:n=>"ratxa de "+n+" mesos",periodic:"Setmanals i mensuals",thisWeek:"Aquesta setmana",thisMonth:"Aquest mes",freq:"Freqüència",fDay:"Diari",fWeek:"Setmanal",fMonth:"Mensual",timesWeek:"Vegades per setmana",timesMonth:"Vegades per mes",perW:n=>n+"× per setmana",perM:n=>n+"× al mes",last12w:"Últimes 12 setmanes",last12m:"Últims 12 mesos",weeksMet:"setmanes complertes",
 moreFeel:"+ Una altra",addFeelPh:"Escriu-la (p. ex. nostàlgica)",add:"Afegeix",feelTxt:"Amb les teves paraules",feelTxtPh:"Com et sents i per què? (opcional)",myFeel:"Emocions personalitzades",noCustom:"Encara no n'has afegit cap. Les pots afegir des de «Com et sents?» amb «+ Una altra».",
 bodyToday:"Avui el teu cos",fromYou:"segons les teves dades",sleepMore:"Dorm una mica més",youSleep:x=>"En aquesta etapa sols dormir "+x+" h.",bestFor:"Ideal per a",likelySym:"Et sol aparèixer",foodL:"Menjar",moveL:"Moviment",sleepL:"Descans",lastTime:"El cicle passat, en aquesta etapa, vas escriure",next7:"Propers 7 dies · energia prevista",lowAhead:x=>x+": energia baixa prevista. Dorm més i deixa marge a l'agenda.",confLow:"Com que els teus cicles varien, l'etapa és una estimació: pren-ho com a orientació.",moreCycle:"Més detalls del cicle",yourData:"Segons els teus registres",fewData:"Quan hagis registrat l'ànim i l'energia uns quants dies en aquesta etapa, aquí veuràs com acostumes a estar-hi tu.",oftenFeel:"Sovint et sents",lvl:["Molt baixa","Baixa","Mitjana","Alta","Molt alta"],
 patterns:"Els teus patrons al llarg del cicle",enLowHigh:(a,x,b,y)=>"La teva energia sol ser més baixa a «"+a+"» ("+x+"/5) i més alta a «"+b+"» ("+y+"/5).",feelByPhase:"Emocions més freqüents per fase",sleepMood:"Son i ànim",sleepMoodTxt:(x,pos)=>pos?"Els dies que dorms 7 h o més, el teu ànim és "+x+" punts més alt que quan dorms menys.":"Els dies que dorms menys de 7 h, el teu ànim és "+x+" punts més alt (curiós!).",patternsNote:"Les previsions combinen el que se sap del cicle hormonal amb el que registres tu: ànim, energia, son, símptomes i emocions. Com més dies registris, més s'assemblaran a tu.",
 howFeel:"Com et sents?",mood:"Estat d'ànim",energy:"Energia",feelings:"Emocions",
 moodL:["Molt malament","Malament","Normal","Bé","Molt bé"],
 cycleCard:"Cicle",flow:"Regla",flowL:["Cap","Taques","Lleugera","Mitjana","Abundant"],
 symptoms:"Símptomes",mucus:"Flux cervical",temp:"Temperatura basal (°C)",more:"Més detalls del cicle",
 sleep:"Son",hours:"h",note:"Nota del dia",notePh:"Com ha anat el dia? Què has notat?",
 cycDay:n=>"Dia "+n,inDays:n=>n===0?"avui":n===1?"demà":"d'aquí "+n+" dies",ofCycle:"del cicle",phaseOf:"Fase",nextIn:n=>n===0?"La regla s'espera avui":n===1?"Regla prevista demà":"Regla d'aquí "+n+" dies",late:n=>"Endarrerida "+n+(n===1?" dia":" dies"),
 setupCycle:"Configura el teu cicle",setupCycleSub:"Registra la teva última regla per veure fases i prediccions.",
 phases:{men:"Menstrual",fol:"Fol·licular",ovu:"Ovulació",lut:"Lútia"},
 periodStart:"La regla ha començat avui",between:(a,b)=>"Entre el "+a+" i el "+b,mostLikely:"Més probable",todayBody:"Què passa avui al teu cos",hormonesL:"Hormones",bodyL:"Al teu cos",feelL2:"Com et pot afectar",phasesAll:"Les quatre fases",phaseEst:"Fase estimada: l'ovulació d'aquest cicle encara no s'ha confirmat. Amb un test d'LH positiu o la temperatura basal, l'app la detecta i ho ajusta.",ovSrc_lh:"detectada amb test d'LH",ovSrc_temp:"detectada per la temperatura",unpredOv:"Amb cicles irregulars no es pot predir l'ovulació amb fiabilitat. Registra tests d'ovulació (LH) o la temperatura basal i l'app la detectarà.",irregTitle:"Els teus cicles varien",irregText:(a,b)=>"Els teus últims cicles han durat entre "+a+" i "+b+" dies. En una persona adulta, un cicle sol durar de 24 a 38 dies i variar menys de 7–9 dies d'un cicle a l'altre (criteris FIGO). Quan varia més, gairebé sempre és la fase fol·licular la que canvia: el fol·licle triga més a madurar i l'ovulació arriba més tard, o algun cicle no n'hi ha. La fase lútia, en canvi, sol durar força constant, 11–14 dies. Per això aquí veuràs una finestra de dates en lloc d'un dia exacte. Segueix sempre les indicacions de la teva ginecòloga.",rangeCycle:"Cicle més curt i més llarg",addPast:"Afegeix una regla passada",from:"Inici",to:"Fi",added:"Afegit",lhTest:"Test d'ovulació (LH)",lhPos:"Positiu",lhNeg:"Negatiu",trackLH:"Registra tests d'ovulació (LH)",legWin:"Inici probable de la regla",tempHelp:"Pren-te-la cada matí en despertar, abans d'aixecar-te. Quan pugi 0,2 °C o més durant 3 dies seguits, l'app marcarà l'ovulació.",periodLog:"Registra un altre dia",
 nextPeriod:"Propera regla",ovulation:"Ovulació estimada",fertile:"Finestra fèrtil",avgCycle:"Durada mitjana del cicle",avgPeriod:"Durada mitjana de la regla",variability:"Variació entre cicles",days:"dies",day:"dia",
 hormonesNow:"Què passa ara al teu cos",hormonesChart:"Hormones al llarg del cicle",schematic:"Corbes orientatives d'un cicle típic adaptades a la teva durada, no són mesures teves.",
 youFeel:"Què pots notar",tips:"Què et pot anar bé",history:"Historial de cicles",start:"Inici",length:"Durada",period:"Regla",current:"actual",
 disclaimer:"Les prediccions són estimacions basades en les teves dades i no serveixen com a mètode anticonceptiu. Si tens cicles molt irregulars, molt dolorosos o qualsevol dubte, consulta-ho amb un professional sanitari.",
 layers:"Mostra",lCycle:"Cicle",lHabits:"Hàbits",lMood:"Ànim",allHabits:"Tots els hàbits",
 legPeriod:"Regla",legPred:"Regla prevista",legFert:"Finestra fèrtil",legOvu:"Ovulació",legSpot:"Taques",legHab:"Hàbits fets",
 monthSummary:"Resum del mes",periodDays:"Dies de regla",avgMood:"Ànim mitjà",habitsDone:"Hàbits complerts",
 last30:"Últims 30 dies",bestStreak:"Millor ratxa",curStreak:"Ratxa actual",completion:"Compliment",
 moodByPhase:"Ànim i energia per fase",symByPhase:"Símptomes més freqüents per fase",habitMood:"Hàbits i estat d'ànim",
 habitMoodSub:"Diferència d'ànim mitjà els dies que fas cada hàbit respecte als que no. És una correlació, no una causa.",
 yearPixels:"L'any en píxels",tempChart:"Temperatura basal del cicle actual",moodTrend:"Ànim dels últims 30 dies",
 needData:"Necessito unes quantes setmanes de dades per mostrar-ho. Continua registrant!",
 points:"punts",daysLogged:"dies registrats",cyclesLogged:"cicles registrats",
 language:"Idioma",theme:"Aparença",themeL:{auto:"Automàtica",light:"Clara",dark:"Fosca"},name:"El teu nom",
 manageHabits:"Els meus hàbits",addHabit:"Afegeix un hàbit",editHabit:"Edita l'hàbit",newHabit:"Hàbit nou",
 habitName:"Nom",emoji:"Icona",type:"Tipus",tCheck:"Fet / no fet",tCount:"Comptador",target:"Objectiu diari",unit:"Unitat",whichDays:"Quins dies",link:"Enllaç (opcional)",active:"Actiu",
 save:"Desa",cancel:"Cancel·la",del:"Elimina",delSure:"Segur? S'esborrarà l'hàbit i el seu historial.",yes:"Sí, elimina'l",
 cycleSettings:"Cicle",typLen:"Durada habitual del cicle",typPlen:"Durada habitual de la regla",showFert:"Mostra finestra fèrtil i ovulació",trackTemp:"Registra temperatura basal",trackMucus:"Registra flux cervical",
 data:"Les teves dades",privacy:"Tot es desa només en aquest dispositiu. No hi ha comptes ni servidors: ningú més pot veure les teves dades.",
 backup:"Desa una còpia…",copyText:"Copia el text",import:"Importa",importPh:"Enganxa aquí el text de la còpia",importBtn:"Importa i substitueix",chooseFile:"Tria un fitxer",imported:"Importada",badImport:"No és una còpia vàlida.",
 reset:"Esborra totes les dades",resetSure:"S'esborrarà tot: hàbits, registres i cicle. Segur?",resetYes:"Sí, esborra-ho tot",
 lastBackup:"Última còpia",never:"mai",backupNag:"Fa més d'una setmana que no desas cap còpia de seguretat.",saveIt:"Desa-la",
 welcome:"Benvinguda a Arrel",welcomeSub:"Hàbits, estat d'ànim i cicle en un sol lloc. Tres preguntes i comencem.",
 lastPeriodQ:"Quan va començar la teva última regla?",skipCycle:"Ara no",start2:"Comença",
 saved:"Desat",copied:"Copiat",dayTitle:"Registre del dia",close:"Tanca",
 symL:{cramps:"Rampes",headache:"Mal de cap",bloating:"Inflor",breasts:"Pits sensibles",acne:"Acne",fatigue:"Cansament",cravings:"Antulls",backache:"Mal d'esquena",nausea:"Nàusees",insomnia:"Insomni",digestion:"Problemes digestius",libido:"Libido alta"},
 feelL:{calm:"Tranquil·la",happy:"Contenta",energetic:"Amb energia",motivated:"Motivada",sensitive:"Sensible",anxious:"Ansiosa",irritable:"Irritable",sad:"Trista",stressed:"Estressada",tired:"Cansada"},
 mucL:{dry:"Sec",sticky:"Enganxós",creamy:"Cremós",watery:"Aquós",eggwhite:"Clara d'ou"},
 wd:["dl","dt","dc","dj","dv","ds","dg"],
 h:{capitals:"Capitals",skincare:"Skincare",read:"Llegir",stretch:"Estiraments",water:"Aigua",meditate:"Meditar",walk:"Caminar 30 min",workout:"Exercici",journal:"Escriure el diari",noscreen:"Sense pantalles abans de dormir",english:"Practicar anglès",veggies:"Fruita i verdura",vitamins:"Vitamines",sunlight:"Llum natural al matí",bed:"A dormir abans de les 12",tidy:"Ordenar l'habitació",piano:"Piano",money:"Revisar els diners",photos:"Netejar fotos",creative:"Provar alguna cosa creativa nova"},
 u:{glasses:"gots",min:"min"},
 ph:{
  men:{h:"Els estrògens i la progesterona són al punt més baix i l'endometri es desprèn: això és la regla.",f:"Menys energia, rampes (per les prostaglandines), més ganes de descansar i d'estar tranquil·la.",t:"Calor a la panxa, moviment suau (caminar, estiraments), aliments rics en ferro i dormir bé."},
  fol:{h:"L'FSH fa madurar els fol·licles de l'ovari i els estrògens pugen dia a dia.",f:"Normalment l'energia, l'ànim, la concentració i la motivació van de menys a més.",t:"Bon moment per començar projectes, aprendre coses noves i entrenar amb més intensitat."},
  ovu:{h:"Els estrògens arriben al màxim i provoquen el pic de LH que fa que l'ovari alliberi l'òvul. La testosterona també puja una mica.",f:"Sovint és el moment de més energia, sociabilitat i libido. El flux cervical és transparent i elàstic, com clara d'ou.",t:"Si registres la temperatura basal, veuràs que puja 0,2–0,5 °C després d'ovular i es manté alta fins a la regla."},
  lut:{h:"El cos luti produeix progesterona, i els estrògens fan un segon pic més petit. Si no hi ha embaràs, totes dues baixen als últims dies.",f:"Primer, més calma. Al final pots notar símptomes premenstruals: inflor, pits sensibles, irritabilitat, sensibilitat o antulls.",t:"Prioritza el son, redueix cafeïna i sal, fes exercici suau i sigues amable amb tu mateixa."}
 }
},
en:{
 today:"Today",calendar:"Calendar",cycle:"Cycle",insights:"Insights",settings:"Settings",
 morning:"Good morning",afternoon:"Good afternoon",night:"Good evening",backToday:"Back to today",
 habits:"Habits",noHabits:"No habits scheduled for this day.",streak:n=>n+"-day streak",streakW:n=>n+"-week streak",streakM:n=>n+"-month streak",periodic:"Weekly & monthly",thisWeek:"This week",thisMonth:"This month",freq:"Frequency",fDay:"Daily",fWeek:"Weekly",fMonth:"Monthly",timesWeek:"Times per week",timesMonth:"Times per month",perW:n=>n+"× a week",perM:n=>n+"× a month",last12w:"Last 12 weeks",last12m:"Last 12 months",weeksMet:"weeks completed",
 moreFeel:"+ Another",addFeelPh:"Type it (e.g. nostalgic)",add:"Add",feelTxt:"In your own words",feelTxtPh:"How do you feel and why? (optional)",myFeel:"Custom emotions",noCustom:"None yet. Add them from “How do you feel?” with “+ Another”.",
 bodyToday:"Your body today",fromYou:"from your data",sleepMore:"Get a bit more sleep",youSleep:x=>"At this stage you usually sleep "+x+" h.",bestFor:"Best for",likelySym:"You usually get",foodL:"Food",moveL:"Movement",sleepL:"Rest",lastTime:"Last cycle, at this stage, you wrote",next7:"Next 7 days · expected energy",lowAhead:x=>x+": low energy expected. Sleep more and leave room in your diary.",confLow:"Because your cycles vary, the stage is an estimate: take it as a guide.",moreCycle:"More cycle details",yourData:"From your logs",fewData:"Once you've logged mood and energy for a few days at this stage, you'll see how you usually feel here.",oftenFeel:"You often feel",lvl:["Very low","Low","Medium","High","Very high"],
 patterns:"Your patterns across the cycle",enLowHigh:(a,x,b,y)=>"Your energy tends to be lowest at “"+a+"” ("+x+"/5) and highest at “"+b+"” ("+y+"/5).",feelByPhase:"Most frequent emotions by phase",sleepMood:"Sleep and mood",sleepMoodTxt:(x,pos)=>pos?"On days you sleep 7 h or more, your mood is "+x+" points higher than when you sleep less.":"On days you sleep under 7 h, your mood is "+x+" points higher (interesting!).",patternsNote:"Forecasts combine what's known about the hormonal cycle with what you log: mood, energy, sleep, symptoms and emotions. The more days you log, the more they'll look like you.",
 howFeel:"How do you feel?",mood:"Mood",energy:"Energy",feelings:"Emotions",
 moodL:["Awful","Bad","Okay","Good","Great"],
 cycleCard:"Cycle",flow:"Period",flowL:["None","Spotting","Light","Medium","Heavy"],
 symptoms:"Symptoms",mucus:"Cervical mucus",temp:"Basal temperature (°C)",more:"More cycle details",
 sleep:"Sleep",hours:"h",note:"Note",notePh:"How was your day? Anything you noticed?",
 cycDay:n=>"Day "+n,inDays:n=>n===0?"today":n===1?"tomorrow":"in "+n+" days",ofCycle:"of cycle",phaseOf:"Phase",nextIn:n=>n===0?"Period expected today":n===1?"Period expected tomorrow":"Period in "+n+" days",late:n=>n+(n===1?" day":" days")+" late",
 setupCycle:"Set up your cycle",setupCycleSub:"Log your last period to see phases and predictions.",
 phases:{men:"Menstrual",fol:"Follicular",ovu:"Ovulation",lut:"Luteal"},
 periodStart:"My period started today",between:(a,b)=>"Between "+a+" and "+b,mostLikely:"Most likely",todayBody:"What's happening in your body today",hormonesL:"Hormones",bodyL:"In your body",feelL2:"How it may affect you",phasesAll:"The four phases",phaseEst:"Estimated phase: ovulation this cycle hasn't been confirmed yet. With a positive LH test or basal temperature, the app detects it and adjusts.",ovSrc_lh:"detected by LH test",ovSrc_temp:"detected by temperature",unpredOv:"With irregular cycles, ovulation can't be predicted reliably. Log ovulation (LH) tests or basal temperature and the app will detect it.",irregTitle:"Your cycles vary",irregText:(a,b)=>"Your recent cycles lasted between "+a+" and "+b+" days. In adults a cycle usually lasts 24–38 days and varies by less than 7–9 days from one cycle to the next (FIGO criteria). When it varies more, it is almost always the follicular phase that changes: the follicle takes longer to mature and ovulation comes later, or doesn't happen in some cycles. The luteal phase is usually fairly constant, 11–14 days. That's why you'll see a window of dates instead of an exact day. Always follow your gynaecologist's advice.",rangeCycle:"Shortest and longest cycle",addPast:"Add a past period",from:"Start",to:"End",added:"Added",lhTest:"Ovulation test (LH)",lhPos:"Positive",lhNeg:"Negative",trackLH:"Track ovulation (LH) tests",legWin:"Likely period start",tempHelp:"Take it every morning on waking, before getting up. When it rises 0.2 °C or more for 3 days in a row, the app marks ovulation.",periodLog:"Log another day",
 nextPeriod:"Next period",ovulation:"Estimated ovulation",fertile:"Fertile window",avgCycle:"Average cycle length",avgPeriod:"Average period length",variability:"Cycle-to-cycle variation",days:"days",day:"day",
 hormonesNow:"What's happening in your body",hormonesChart:"Hormones across the cycle",schematic:"Typical curves scaled to your cycle length, not your own measurements.",
 youFeel:"What you may notice",tips:"What may help",history:"Cycle history",start:"Start",length:"Length",period:"Period",current:"current",
 disclaimer:"Predictions are estimates based on your data and are not a method of contraception. If your cycles are very irregular, very painful or you have any concerns, talk to a health professional.",
 layers:"Show",lCycle:"Cycle",lHabits:"Habits",lMood:"Mood",allHabits:"All habits",
 legPeriod:"Period",legPred:"Predicted period",legFert:"Fertile window",legOvu:"Ovulation",legSpot:"Spotting",legHab:"Habits done",
 monthSummary:"Month summary",periodDays:"Period days",avgMood:"Average mood",habitsDone:"Habits completed",
 last30:"Last 30 days",bestStreak:"Best streak",curStreak:"Current streak",completion:"Completion",
 moodByPhase:"Mood and energy by phase",symByPhase:"Most common symptoms by phase",habitMood:"Habits and mood",
 habitMoodSub:"Difference in average mood on days you do each habit vs days you don't. Correlation, not causation.",
 yearPixels:"Year in pixels",tempChart:"Basal temperature this cycle",moodTrend:"Mood, last 30 days",
 needData:"I need a few weeks of data to show this. Keep logging!",
 points:"pts",daysLogged:"days logged",cyclesLogged:"cycles logged",
 language:"Language",theme:"Appearance",themeL:{auto:"Automatic",light:"Light",dark:"Dark"},name:"Your name",
 manageHabits:"My habits",addHabit:"Add a habit",editHabit:"Edit habit",newHabit:"New habit",
 habitName:"Name",emoji:"Icon",type:"Type",tCheck:"Done / not done",tCount:"Counter",target:"Daily goal",unit:"Unit",whichDays:"Which days",link:"Link (optional)",active:"Active",
 save:"Save",cancel:"Cancel",del:"Delete",delSure:"Sure? The habit and its history will be deleted.",yes:"Yes, delete it",
 cycleSettings:"Cycle",typLen:"Usual cycle length",typPlen:"Usual period length",showFert:"Show fertile window and ovulation",trackTemp:"Track basal temperature",trackMucus:"Track cervical mucus",
 data:"Your data",privacy:"Everything is stored only on this device. No accounts, no servers: nobody else can see your data.",
 backup:"Save a backup…",copyText:"Copy text",import:"Import",importPh:"Paste the backup text here",importBtn:"Import and replace",chooseFile:"Choose a file",imported:"Imported",badImport:"That's not a valid backup.",
 reset:"Delete all data",resetSure:"Everything will be deleted: habits, logs and cycle. Sure?",resetYes:"Yes, delete everything",
 lastBackup:"Last backup",never:"never",backupNag:"You haven't saved a backup in over a week.",saveIt:"Save it",
 welcome:"Welcome to Arrel",welcomeSub:"Habits, mood and cycle in one place. Three questions and we're ready.",
 lastPeriodQ:"When did your last period start?",skipCycle:"Not now",start2:"Start",
 saved:"Saved",copied:"Copied",dayTitle:"Daily log",close:"Close",
 symL:{cramps:"Cramps",headache:"Headache",bloating:"Bloating",breasts:"Tender breasts",acne:"Acne",fatigue:"Fatigue",cravings:"Cravings",backache:"Backache",nausea:"Nausea",insomnia:"Insomnia",digestion:"Digestive issues",libido:"High libido"},
 feelL:{calm:"Calm",happy:"Happy",energetic:"Energetic",motivated:"Motivated",sensitive:"Sensitive",anxious:"Anxious",irritable:"Irritable",sad:"Sad",stressed:"Stressed",tired:"Tired"},
 mucL:{dry:"Dry",sticky:"Sticky",creamy:"Creamy",watery:"Watery",eggwhite:"Egg white"},
 wd:["M","T","W","T","F","S","S"],
 h:{capitals:"Capitals",skincare:"Skincare",read:"Reading",stretch:"Stretching",water:"Water",meditate:"Meditate",walk:"Walk 30 min",workout:"Workout",journal:"Journal",noscreen:"No screens before bed",english:"Practise English",veggies:"Fruit & veg",vitamins:"Vitamins",sunlight:"Morning daylight",bed:"In bed before midnight",tidy:"Tidy my room",piano:"Piano",money:"Money check",photos:"Clean up photos",creative:"Try something new & creative"},
 u:{glasses:"glasses",min:"min"},
 ph:{
  men:{h:"Oestrogen and progesterone are at their lowest and the uterine lining sheds: that's your period.",f:"Lower energy, cramps (from prostaglandins), more need for rest and quiet.",t:"Warmth on your belly, gentle movement (walking, stretching), iron-rich foods and good sleep."},
  fol:{h:"FSH matures follicles in the ovary and oestrogen rises day by day.",f:"Energy, mood, focus and motivation usually build up.",t:"A good time to start projects, learn new things and train harder."},
  ovu:{h:"Oestrogen peaks and triggers the LH surge that releases the egg. Testosterone also rises a little.",f:"Often your highest energy, sociability and libido. Cervical mucus is clear and stretchy, like egg white.",t:"If you track basal temperature, it rises 0.2–0.5 °C after ovulation and stays up until your period."},
  lut:{h:"The corpus luteum makes progesterone and oestrogen has a second, smaller peak. Without pregnancy, both drop in the last days.",f:"Calmer at first. Near the end you may notice PMS: bloating, tender breasts, irritability, sensitivity or cravings.",t:"Prioritise sleep, cut back on caffeine and salt, move gently and be kind to yourself."}
 }
}};
const SYM=["cramps","headache","bloating","breasts","acne","fatigue","cravings","backache","nausea","insomnia","digestion","libido"];
const FEEL=["calm","happy","energetic","motivated","sensitive","anxious","irritable","sad","stressed","tired"];
const MUC=["dry","sticky","creamy","watery","eggwhite"];
const PHASES=["men","fol","ovu","lut"];
const PHCOL={men:"var(--bad)",fol:"var(--s1)",ovu:"var(--accent)",lut:"var(--lut)"};
const DEF_HABITS=[
 {id:"capitals",key:"capitals",ic:"globus",type:"check",active:true,link:"https://paulagaya.github.io/capitals/"},
 {id:"skincare",key:"skincare",ic:"gota",type:"check",active:true},
 {id:"read",key:"read",ic:"llibre",type:"check",active:true},
 {id:"stretch",key:"stretch",ic:"estira",type:"check",active:true},
 {id:"water",key:"water",ic:"got",type:"count",target:8,ukey:"glasses",active:true},
 {id:"meditate",key:"meditate",ic:"lotus",type:"check",active:false},
 {id:"walk",key:"walk",ic:"passos",type:"check",active:false},
 {id:"workout",key:"workout",ic:"peses",type:"check",active:false},
 {id:"journal",key:"journal",ic:"ploma",type:"check",freq:"week",per:1,active:true},
 {id:"noscreen",key:"noscreen",ic:"mobil",type:"check",active:false},
 {id:"english",key:"english",ic:"veu",type:"check",active:false},
 {id:"veggies",key:"veggies",ic:"poma",type:"check",active:false},
 {id:"vitamins",key:"vitamins",ic:"pastilla",type:"check",active:false},
 {id:"sunlight",key:"sunlight",ic:"sol",type:"check",active:false},
 {id:"bed",key:"bed",ic:"lluna",type:"check",active:false},
 {id:"tidy",key:"tidy",ic:"casa",type:"check",freq:"week",per:1,active:true},
 {id:"piano",key:"piano",ic:"piano",type:"check",freq:"week",per:2,active:true},
 {id:"money",key:"money",ic:"moneda",type:"check",freq:"month",per:1,active:true},
 {id:"photos",key:"photos",ic:"foto",type:"check",freq:"month",per:1,active:true},
 {id:"creative",key:"creative",ic:"pinzell",type:"check",freq:"month",per:1,active:true}
];

/* ================= EXPLICACIÓ DIA A DIA ================= */
const SUBTX={
ca:{
 m1:{n:"Inici de la regla",h:"La progesterona i els estrògens han caigut al final del cicle anterior. Sense progesterona, les artèries espirals de l'endometri es contrauen i la seva capa funcional es desprèn: és el sagnat. Com que ja no la frenen la progesterona ni la inhibina A, l'FSH comença a pujar.",b:"L'úter allibera prostaglandines (sobretot PGF2α), que el fan contraure per expulsar l'endometri: d'aquí les rampes, i a vegades la diarrea o el mal d'esquena. Solen ser els dies de més sagnat.",f:"Energia baixa i més sensibilitat al dolor. La calor local i el moviment suau ajuden; si el dolor no et deixa fer vida normal, comenta-ho amb la ginecòloga."},
 m2:{n:"Final de la regla",h:"L'FSH està elevada i recluta un grup de fol·licles a l'ovari, cadascun amb un òvul immadur. Aquests fol·licles comencen a fabricar estradiol, que encara és baix però va pujant.",b:"El sagnat minva i l'estradiol comença a regenerar l'endometri. Amb la regla has perdut ferro: els aliments rics en ferro amb vitamina C l'ajuden a recuperar.",f:"L'energia remunta a poc a poc a mesura que pugen els estrògens."},
 f1:{n:"Fase fol·licular",h:"Cap al dia 5–7 un fol·licle es fa dominant i els altres s'aturen. El dominant produeix cada cop més estradiol i inhibina B, que fan baixar l'FSH. Si els cicles són llargs o irregulars, és aquesta etapa la que s'allarga: el fol·licle triga més a madurar.",b:"L'estradiol fa créixer l'endometri (fase proliferativa), torna el flux cervical més humit, millora la sensibilitat a la insulina i afavoreix el col·lagen de la pell.",f:"Els estrògens potencien la serotonina i la dopamina: sovint hi ha més bon humor, motivació, memòria verbal i ganes de fer coses."},
 f2:{n:"Preovulació",h:"El fol·licle dominant fa uns 18–24 mm. Quan l'estradiol es manté alt unes 36–50 hores, canvia el seu efecte sobre l'hipotàlem i la hipòfisi (retroalimentació positiva) i dispara el pic de LH. La testosterona també puja una mica.",b:"El coll de l'úter es torna més tou i obert, i el flux és transparent i elàstic, com clara d'ou: permet que els espermatozoides hi sobrevisquin fins a 5 dies. És la finestra fèrtil.",f:"Sovint és el moment de màxima energia, sociabilitat i libido."},
 ov:{n:"Ovulació",h:"El pic de LH fa que el fol·licle es trenqui i alliberi l'òvul unes 24–36 hores després de començar el pic. Just després, l'estradiol baixa de cop.",b:"L'òvul viu 12–24 hores a la trompa. Algunes persones noten un dolor lleu a un costat (dolor ovulatori) o unes taques.",f:"Energia alta. Un test d'LH positiu vol dir que l'ovulació és imminent (24–36 h)."},
 l1:{n:"Fase lútia inicial",h:"El fol·licle buit es transforma en el cos luti, que fabrica progesterona i una mica d'estradiol.",b:"La progesterona puja la temperatura basal 0,2–0,5 °C, espesseix i asseca el flux cervical i converteix l'endometri en secretor, preparat per a una possible implantació.",f:"Més calma i, a vegades, més son: l'al·lopregnanolona, un derivat de la progesterona, actua sobre els receptors GABA del cervell com un relaxant natural."},
 l2:{n:"Fase lútia mitjana",h:"La progesterona arriba al màxim uns 7 dies després d'ovular i l'estradiol fa un segon pic, més petit. És la finestra d'implantació (6–10 dies després d'ovular).",b:"El metabolisme basal augmenta lleugerament i la gana pot pujar. La progesterona alenteix una mica el trànsit intestinal: pot haver-hi inflor o restrenyiment.",f:"Moltes persones estan estables; algunes noten més cansament o més gana."},
 l3:{n:"Fase premenstrual",h:"Si no hi ha embaràs (no hi ha hCG), el cos luti es degrada 10–14 dies després d'ovular i la progesterona i els estrògens cauen.",b:"La caiguda hormonal fa retenir líquids, pot fer els pits sensibles i activa les prostaglandines que prepararan la regla.",f:"La baixada d'al·lopregnanolona i els canvis de serotonina poden portar irritabilitat, tristor, ansietat o antulls (síndrome premenstrual). Dormir bé, menys cafeïna i sal i exercici suau hi ajuden."}
},
en:{
 m1:{n:"Start of your period",h:"Progesterone and oestrogen dropped at the end of the previous cycle. Without progesterone, the spiral arteries of the uterine lining constrict and its functional layer sheds: that's the bleeding. No longer held back by progesterone and inhibin A, FSH starts to rise.",b:"The uterus releases prostaglandins (mainly PGF2α), which make it contract to expel the lining: hence cramps, and sometimes diarrhoea or back pain. These are usually the heaviest days.",f:"Low energy and more sensitivity to pain. Warmth and gentle movement help; if the pain stops you living normally, mention it to your gynaecologist."},
 m2:{n:"End of your period",h:"FSH is high and recruits a group of follicles in the ovary, each with an immature egg. They start producing oestradiol, still low but rising.",b:"Bleeding eases and oestradiol starts rebuilding the lining. You've lost iron: iron-rich foods with vitamin C help replace it.",f:"Energy slowly picks up as oestrogen rises."},
 f1:{n:"Follicular phase",h:"Around day 5–7 one follicle becomes dominant and the rest stop growing. It makes more and more oestradiol and inhibin B, which lower FSH. In long or irregular cycles, this is the stage that stretches: the follicle takes longer to mature.",b:"Oestradiol thickens the lining (proliferative phase), makes cervical mucus wetter, improves insulin sensitivity and supports skin collagen.",f:"Oestrogen boosts serotonin and dopamine: often better mood, motivation, verbal memory and drive."},
 f2:{n:"Pre-ovulation",h:"The dominant follicle is about 18–24 mm. Once oestradiol stays high for about 36–50 hours, its effect on the hypothalamus and pituitary flips (positive feedback) and triggers the LH surge. Testosterone also rises a little.",b:"The cervix softens and opens, and mucus turns clear and stretchy like egg white, letting sperm survive up to 5 days. This is the fertile window.",f:"Often your peak in energy, sociability and libido."},
 ov:{n:"Ovulation",h:"The LH surge makes the follicle rupture and release the egg about 24–36 hours after the surge begins. Right after, oestradiol drops sharply.",b:"The egg lives 12–24 hours in the tube. Some people feel a mild one-sided pain (mittelschmerz) or light spotting.",f:"High energy. A positive LH test means ovulation is imminent (24–36 h)."},
 l1:{n:"Early luteal phase",h:"The empty follicle turns into the corpus luteum, which makes progesterone and some oestradiol.",b:"Progesterone raises basal temperature by 0.2–0.5 °C, thickens and dries cervical mucus and turns the lining secretory, ready for a possible implantation.",f:"Calmer and sometimes sleepier: allopregnanolone, a progesterone metabolite, acts on the brain's GABA receptors like a natural relaxant."},
 l2:{n:"Mid-luteal phase",h:"Progesterone peaks about 7 days after ovulation and oestradiol has a second, smaller peak. This is the implantation window (6–10 days after ovulation).",b:"Resting metabolism rises slightly and appetite may increase. Progesterone slows the gut a little: bloating or constipation are possible.",f:"Many feel steady; some notice more tiredness or hunger."},
 l3:{n:"Premenstrual phase",h:"Without pregnancy (no hCG), the corpus luteum breaks down 10–14 days after ovulation and progesterone and oestrogen fall.",b:"The hormone drop causes water retention, can make breasts tender and activates the prostaglandins that prepare your period.",f:"Falling allopregnanolone and serotonin changes can bring irritability, low mood, anxiety or cravings (PMS). Good sleep, less caffeine and salt and gentle exercise help."}
}};

/* ================= UTILITATS ================= */
const pad=n=>String(n).padStart(2,"0");
const dkey=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const kdate=k=>{const[y,m,d]=k.split("-").map(Number);return new Date(y,m-1,d,12);};
const dn=k=>{const[y,m,d]=k.split("-").map(Number);return Math.round(Date.UTC(y,m-1,d)/864e5);};
const nk=n=>{const d=new Date(n*864e5);return d.getUTCFullYear()+"-"+pad(d.getUTCMonth()+1)+"-"+pad(d.getUTCDate());};
const add=(k,n)=>nk(dn(k)+n);
const TODAY=()=>dkey(new Date());
const dow=k=>((dn(k)+3)%7+7)%7;
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const loc=()=>S.lang==="en"?"en-GB":"ca-ES";
const cap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):s;
const fmt=(k,o)=>new Intl.DateTimeFormat(loc(),o).format(kdate(k));
const fmtShort=k=>fmt(k,{day:"numeric",month:"short"});
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const r1=x=>Math.round(x*10)/10;
function t(k,...a){const L=I18N[S.lang]||I18N.ca;let v=L[k];if(v===undefined)v=I18N.ca[k];if(v===undefined)return k;return typeof v==="function"?v(...a):v;}
const L=()=>I18N[S.lang]||I18N.ca;

/* ================= ESTAT ================= */
const KEY="arrel-v1";
function fresh(){
  const td=TODAY();
  return {v:1,lang:(navigator.language||"").toLowerCase().startsWith("en")?"en":"ca",theme:"auto",name:"",created:td,onboarded:false,
    habits:DEF_HABITS.map(h=>Object.assign({days:[1,1,1,1,1,1,1],since:td},JSON.parse(JSON.stringify(h)))),
    days:{},feelCustom:[],symCustom:[],weeks:{},cycle:{len:28,plen:5,fertile:true,temp:false,mucus:true,lh:true},lastBackupN:dn(td)};
}
let S=fresh();
function load(){try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);if(o&&o.v===1){S=o;}}}catch(e){}migrate();}
function migrate(){const td=TODAY();let ch=false;if(S.cycle&&S.cycle.lh===undefined){S.cycle.lh=true;ch=true;}if(!Array.isArray(S.feelCustom)){S.feelCustom=[];ch=true;}if(!Array.isArray(S.symCustom)){S.symCustom=[];ch=true;}if(!S.weeks||typeof S.weeks!=="object"){S.weeks={};ch=true;}if(!Array.isArray(S.anys)){S.anys=[];ch=true;}
  S.habits.forEach(h=>{if(!h.ic||!HI[h.ic]){h.ic=iconaDe(h);ch=true;}});
  DEF_HABITS.forEach(d=>{const x=S.habits.find(h=>h.id===d.id);
    if(!x){S.habits.push(Object.assign({days:[1,1,1,1,1,1,1],since:td},JSON.parse(JSON.stringify(d))));ch=true;}
    else if(d.id==="journal"&&!x.freq&&!x.active&&!x.name&&!Object.values(S.days).some(v=>v.h&&v.h.journal)){Object.assign(x,{freq:"week",per:1,active:true,since:td});ch=true;}});
  if(ch)save();}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
function day(k){return S.days[k]||{};}
function ensure(k){return S.days[k]||(S.days[k]={});}
function clean(k){const d=S.days[k];if(!d)return;if(d.h&&!Object.keys(d.h).length)delete d.h;["feel","sym"].forEach(f=>{if(d[f]&&!d[f].length)delete d[f];});
  Object.keys(d).forEach(f=>{if(d[f]===null||d[f]===""||d[f]===undefined)delete d[f];});if(!Object.keys(d).length)delete S.days[k];}
function applyTheme(){const r=document.documentElement;if(S.theme==="auto")r.removeAttribute("data-theme");else r.setAttribute("data-theme",S.theme);r.lang=S.lang;}
let toastT;function toast(m){const e=document.getElementById("toast");e.textContent=m;e.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove("on"),1400);}

/* ================= HÀBITS ================= */
const hname=h=>h.key&&!h.name?(L().h[h.key]||h.key):(String(h.name||"").replace(EMO,"").trim()||h.name||"");
const hunit=h=>h.ukey?(L().u[h.ukey]||""):(h.unit||"");
const isDaily=h=>!h.freq||h.freq==="day";
const sched=(h,k)=>isDaily(h)&&h.active&&h.days[dow(k)]&&k>=(h.since||S.created);
const shownOn=(h,k)=>isDaily(h)?sched(h,k):(h.active&&k>=(h.since||S.created));
function pStart(h,k){return h.freq==="week"?add(k,-dow(k)):k.slice(0,8)+"01";}
function pNext(h,s){if(h.freq==="week")return add(s,7);let[y,m]=s.split("-").map(Number);m++;if(m>12){m=1;y++;}return y+"-"+pad(m)+"-01";}
function pPrev(h,s){if(h.freq==="week")return add(s,-7);let[y,m]=s.split("-").map(Number);m--;if(m<1){m=12;y--;}return y+"-"+pad(m)+"-01";}
function pCount(h,s){const e=pNext(h,s);let n=0;for(let k=s;k<e;k=add(k,1))if(isDone(h,k))n++;return n;}
const pMet=(h,s)=>pCount(h,s)>=(h.per||1);
function pStreak(h){let s=pStart(h,TODAY());if(!pMet(h,s))s=pPrev(h,s);const lo=pStart(h,h.since||S.created);let n=0,g=0;while(g++<600&&s>=lo&&pMet(h,s)){n++;s=pPrev(h,s);}return n;}
function pBest(h){let s=pStart(h,h.since||S.created),b=0,c=0,g=0;const end=pStart(h,TODAY());while(g++<600&&s<=end){if(pMet(h,s)){c++;b=Math.max(b,c);}else if(s<end)c=0;s=pNext(h,s);}return b;}
const streakTxt=(h,n)=>h.freq==="week"?t("streakW",n):h.freq==="month"?t("streakM",n):t("streak",n);
function isDone(h,k){const v=((day(k).h)||{})[h.id]||0;return h.type==="count"?v>=(h.target||1):v>=1;}
function streak(h){if(!isDaily(h))return pStreak(h);let k=TODAY();if(!isDone(h,k))k=add(k,-1);let n=0,guard=0;
  while(guard++<2000&&k>=(h.since||S.created)){if(h.days[dow(k)]){if(isDone(h,k))n++;else if(!day(k).soft)break;}k=add(k,-1);}return n;}
function bestStreak(h){if(!isDaily(h))return pBest(h);let best=0,cur=0;const st=h.since||S.created;for(let k=st;k<=TODAY();k=add(k,1)){if(!h.days[dow(k)])continue;if(isDone(h,k)){cur++;best=Math.max(best,cur);}else if(k<TODAY()&&!day(k).soft)cur=0;}return best;}
function dayHabits(k){const hs=S.habits.filter(h=>sched(h,k));const dn_=hs.filter(h=>isDone(h,k)).length;return {n:day(k).soft?dn_:hs.length,done:dn_};}

/* ================= CICLE ================= */
function periods(){
  const ds=Object.keys(S.days).filter(k=>(S.days[k].flow||0)>=2).sort();const out=[];
  for(const k of ds){const l=out[out.length-1];if(l&&dn(k)-dn(l.end)<=2){l.end=k;l.n=dn(k)-dn(l.start)+1;}else out.push({start:k,end:k,n:1});}
  return out;
}
let _cs=null,_csKey="";
function cstats(){
  const sig=JSON.stringify(S.cycle)+"|"+TODAY()+"|"+Object.keys(S.days).filter(k=>S.days[k].flow||S.days[k].temp||S.days[k].lh).map(k=>k+(S.days[k].flow||"")+(S.days[k].temp||"")+(S.days[k].lh||"")).join(",");
  if(_cs&&_csKey===sig)return _cs;
  const P=periods();const lens=[];
  for(let i=1;i<P.length;i++){const l=dn(P[i].start)-dn(P[i-1].start);if(l>=15&&l<=90)lens.push(l);}
  const rl=lens.slice(-6);const avg=rl.length?Math.round(mean(rl)):S.cycle.len;
  const pl=P.filter((p,i)=>i<P.length-1||dn(TODAY())-dn(p.end)>2).slice(-6).map(p=>p.n);
  const plen=pl.length?Math.round(mean(pl)):S.cycle.plen;
  let sd=null;if(rl.length>=2){const m=mean(rl);sd=Math.sqrt(mean(rl.map(x=>(x-m)*(x-m))));}
  const mn=rl.length?Math.min(...rl):null,mx=rl.length?Math.max(...rl):null;
  const irregular=rl.length>=3&&(mx-mn)>=8;
  _cs={P,lens,rl,avg,plen,sd,mn,mx,irregular,ov:{}};_csKey=sig;return _cs;
}
/* Ovulació d'un cicle: test LH positiu > canvi de temperatura (regla 3 sobre 6) > 14 dies abans de la regla següent > estimació */
function cycleOv(i){
  const st=cstats();if(st.ov[i])return st.ov[i];const P=st.P;const p=P[i],nx=P[i+1];
  const end=nx?add(nx.start,-1):TODAY();let r=null;
  for(let k=add(p.start,5);k<=end&&!r;k=add(k,1)){if(day(k).lh==="pos")r={ov:add(k,1),src:"lh"};}
  if(!r){const tp=[];for(let k=p.start;k<=end;k=add(k,1)){const v=day(k).temp;if(v)tp.push({k,v});}
    for(let j=6;j+2<tp.length&&!r;j++){const base=Math.max(...tp.slice(j-6,j).map(x=>x.v));if(tp[j].v>base&&tp[j+1].v>base&&tp[j+2].v>=base+0.2)r={ov:add(tp[j].k,-1),src:"temp"};}}
  if(!r&&nx)r={ov:add(nx.start,-14),src:"next"};
  if(!r)r={ov:add(p.start,Math.max(st.avg-14,8)),src:"est"};
  st.ov[i]=r;return r;
}
function phaseFor(dayN,ovDay,plen){if(dayN<=plen)return "men";if(dayN<ovDay-1)return "fol";if(dayN<=ovDay+1)return "ovu";return "lut";}
function subPhase(dayN,ovDay,plen){
  if(dayN<=2)return "m1";if(dayN<=plen)return "m2";if(dayN<ovDay-3)return "f1";if(dayN<ovDay)return "f2";if(dayN===ovDay)return "ov";
  if(dayN<=ovDay+4)return "l1";if(dayN<=ovDay+9)return "l2";return "l3";
}
function cycleAt(k){
  const st=cstats();const P=st.P;let i=-1;for(let j=0;j<P.length;j++){if(P[j].start<=k)i=j;else break;}
  if(i<0)return null;const p=P[i];const nxt=P[i+1];
  const len=nxt?dn(nxt.start)-dn(p.start):st.avg;const dayN=dn(k)-dn(p.start)+1;
  if(!nxt&&dayN>Math.max(st.avg,st.mx||0)+45)return null;
  const o=cycleOv(i);let ovDay=dn(o.ov)-dn(p.start)+1;if(ovDay<=p.n+1)ovDay=p.n+2;
  const plen=Math.max(p.n,1);
  return {i,start:p.start,dayN,len,plen,ovDay,ov:o.ov,ovSrc:o.src,phase:phaseFor(dayN,ovDay,plen),sub:subPhase(dayN,ovDay,plen),closed:!!nxt,
    late:!nxt&&dayN>(st.irregular?st.mx:st.avg)?dayN-(st.irregular?st.mx:st.avg):0};
}
function predictions(){
  const st=cstats();const P=st.P;if(!P.length)return null;const last=P[P.length-1];const today=TODAY();
  let next=add(last.start,st.avg);if(next<=today&&cycleAt(today))next=add(today,1);
  let lo=null,hi=null;
  if(st.irregular){const s=Math.max(st.sd||0,4);lo=add(last.start,Math.round(st.avg-s));hi=add(last.start,Math.round(st.avg+s));if(lo<=today)lo=add(today,1);if(hi<lo)hi=add(lo,4);if(next<lo)next=lo;if(next>hi)next=hi;}
  const list=[];for(let i=0;i<(st.irregular?1:6);i++)list.push(add(next,i*st.avg));
  const ci=cycleAt(today);let ovu=add(next,-14);
  // si l'ovulació del cicle actual ja s'ha detectat, la propera regla s'estima 14 dies després
  if(ci&&!ci.closed&&(ci.ovSrc==="lh"||ci.ovSrc==="temp")){const n2=add(ci.ov,14);if(n2>today){next=n2;lo=hi=null;list[0]=n2;}ovu=null;}
  return {next,list,lo,hi,irregular:st.irregular,ovu,fertFrom:ovu?add(ovu,-5):null,fertTo:ovu?add(ovu,1):null};
}
function calMarks(fromK,toK){
  const st=cstats();const P=st.P;const m={};const set=(k,f)=>{if(k<fromK||k>toK)return;(m[k]=m[k]||{})[f]=true;};
  const today=TODAY();
  if(S.cycle.fertile)for(let i=0;i<P.length;i++){const o=cycleOv(i);if(o.src==="est"&&st.irregular)continue;if(o.src==="est"&&o.ov<=today&&!P[i+1]){}
    const len=P[i+1]?dn(P[i+1].start)-dn(P[i].start):st.avg;if(len<20&&o.src!=="lh"&&o.src!=="temp")continue;
    for(let d=-5;d<=1;d++)set(add(o.ov,d),"fert");set(o.ov,"ovu");}
  const pr=predictions();
  if(pr){
    if(pr.lo&&pr.hi){for(let k=pr.lo;k<=pr.hi;k=add(k,1))if(k>today)set(k,"win");set(pr.next,"pred");}
    else pr.list.forEach((s,ci)=>{for(let d=0;d<st.plen;d++){const k=add(s,d);if(k>today)set(k,"pred");}
      if(S.cycle.fertile&&ci>0&&!st.irregular){const ov=add(s,-14);for(let d=-5;d<=1;d++){const k=add(ov,d);if(k>today)set(k,"fert");}if(ov>today)set(ov,"ovu");}});
    if(S.cycle.fertile&&pr.ovu&&!st.irregular){for(let d=-5;d<=1;d++){const k=add(pr.ovu,d);if(k>today)set(k,"fert");}if(pr.ovu>today)set(pr.ovu,"ovu");}
  }
  return m;
}

/* ================= GUIA PER ETAPA DEL CICLE ================= */
/* Tendències generals (1–5). Es barregen amb les teves dades quan n'hi ha prou. */
const SUBPROF={m1:{e:2,m:2.6},m2:{e:3,m:3.2},f1:{e:4,m:3.9},f2:{e:4.5,m:4.2},ov:{e:4.6,m:4.2},l1:{e:3.6,m:3.7},l2:{e:3.2,m:3.4},l3:{e:2.5,m:2.7}};
const SUBORD=["m1","m2","f1","f2","ov","l1","l2","l3"];
const GUIDE={
ca:{
 m1:{best:"Tasques tranquil·les i de revisió, ordenar idees, fer balanç i decidir amb calma. Millor no omplir l'agenda de plans socials ni de reunions llargues.",food:"Ferro (llenties, cigrons, espinacs, cloïsses, carn vermella magra) amb vitamina C (cítrics, pebrot, kiwi), que n'ajuda l'absorció. Omega-3 (sardines, salmó, nous) i gingebre poden alleujar les rampes. Molta aigua i infusions calentes.",move:"Caminar, ioga suau o estiraments. Si et ve de gust, exercici moderat: sovint alleuja les rampes.",rest:"Dorm 8–9 h si pots i fes pauses durant el dia. Calor a la panxa per a les rampes."},
 m2:{best:"Planificar: escriure objectius, organitzar la setmana i reprendre el ritme a poc a poc.",food:"Continua amb ferro i vitamina C per recuperar el que has perdut. Proteïna a cada àpat (ous, llegums, peix).",move:"Torna a pujar la intensitat a poc a poc: caminar ràpid, bici, força lleugera.",rest:"7,5–8 h. L'energia va remuntant."},
 f1:{best:"Aprendre coses noves, començar projectes, estudiar, pluja d'idees i tasques creatives. La concentració i la memòria solen estar en forma.",food:"Menjar fresc i variat: verdura, fruita, cereals integrals, proteïna i fermentats (iogurt, kéfir). El cos gestiona millor el sucre: bon moment per a àpats més lleugers.",move:"Entrenaments intensos i de força: el cos es recupera millor. Bon moment per provar esports nous.",rest:"7–8 h. Encara que tinguis molta energia, no retallis son."},
 f2:{best:"Presentacions, reunions, negociar, fer contactes, entrevistes i quedar amb gent: la comunicació i la seguretat solen estar al màxim.",food:"Fibra i crucíferes (bròquil, col, coliflor), fruits vermells i verdura de colors (antioxidants), zinc (llavors de carbassa, marisc).",move:"El millor moment per a l'esforç màxim: HIIT, curses, marques personals. Escalfa bé.",rest:"7–8 h."},
 ov:{best:"Converses importants, demanar coses, treballar en equip i fer-te visible. Energia i sociabilitat altes.",food:"Fibra, crucíferes i antioxidants (fruita i verdura de colors). Beu molta aigua.",move:"Intensitat alta si et ve de gust. Escalfa bé.",rest:"7–8 h."},
 l1:{best:"Feina de concentració i de detall: tancar tasques, revisar, números i administració.",food:"Carbohidrats complexos (civada, arròs integral, moniato) i proteïna: la gana puja una mica perquè el cos gasta més. Magnesi (fruits secs, llavors, cacau pur).",move:"Força i resistència moderada. Notaràs més la calor: hidrata't bé.",rest:"7,5–8 h. La progesterona pot donar més son: aprofita-ho."},
 l2:{best:"Organitzar, rutines i acabar el que tens obert. Bona fase per a feina individual i constant.",food:"Magnesi i vitamina B6 (plàtan, cigrons, nous, xocolata negra 70%+), calci (iogurt, formatge, ametlles). Àpats regulars per evitar baixades d'energia.",move:"Exercici moderat: pilates, bici, caminar, força suau.",rest:"8 h. Habitació fresca: la temperatura corporal és més alta i el son pot ser més lleuger."},
 l3:{best:"Tasques conegudes i amb poca pressió: escriure, ordenar, creativitat més introspectiva. Si estàs irritable, ajorna decisions importants i converses difícils.",food:"Menys sal, sucre, cafeïna i alcohol, que empitjoren la inflor i l'ansietat. El calci i la vitamina B6 ajuden a reduir els símptomes premenstruals. Per als antulls, carbohidrats complexos i xocolata negra en lloc de dolços.",move:"Suau i regular: caminar, ioga, nedar. Ajuda l'ànim i la inflor.",rest:"8–9 h, horari regular i menys pantalles a la nit."}
},
en:{
 m1:{best:"Quiet, review-type tasks: sorting ideas, taking stock and deciding calmly. Better not to pack your diary with social plans or long meetings.",food:"Iron (lentils, chickpeas, spinach, clams, lean red meat) with vitamin C (citrus, peppers, kiwi) to help absorption. Omega-3 (sardines, salmon, walnuts) and ginger may ease cramps. Plenty of water and warm drinks.",move:"Walking, gentle yoga or stretching. If you feel like it, moderate exercise often eases cramps.",rest:"Sleep 8–9 h if you can and take breaks. Warmth on your belly for cramps."},
 m2:{best:"Planning: write goals, organise your week and ease back into your rhythm.",food:"Keep up iron and vitamin C to replace what you lost. Protein at every meal (eggs, pulses, fish).",move:"Build intensity back up gradually: brisk walks, cycling, light strength.",rest:"7.5–8 h. Energy is picking up."},
 f1:{best:"Learning, starting projects, studying, brainstorming and creative work. Focus and memory are usually good.",food:"Fresh, varied food: veg, fruit, whole grains, protein and fermented foods (yoghurt, kefir). Your body handles sugar better: a good time for lighter meals.",move:"Hard and strength workouts: you recover better. A good time to try new sports.",rest:"7–8 h. Even with lots of energy, don't cut sleep."},
 f2:{best:"Presentations, meetings, negotiating, networking, interviews and seeing people: communication and confidence tend to peak.",food:"Fibre and cruciferous veg (broccoli, cabbage, cauliflower), berries and colourful veg (antioxidants), zinc (pumpkin seeds, shellfish).",move:"Best time for max effort: HIIT, races, personal bests. Warm up well.",rest:"7–8 h."},
 ov:{best:"Important conversations, asking for things, teamwork and being visible. High energy and sociability.",food:"Fibre, cruciferous veg and antioxidants (colourful fruit and veg). Drink plenty of water.",move:"High intensity if you feel like it. Warm up well.",rest:"7–8 h."},
 l1:{best:"Focused, detail-oriented work: wrapping up tasks, reviewing, numbers and admin.",food:"Complex carbs (oats, brown rice, sweet potato) and protein: appetite rises a little because you burn more. Magnesium (nuts, seeds, pure cocoa).",move:"Strength and moderate endurance. You'll feel the heat more: hydrate well.",rest:"7.5–8 h. Progesterone can make you sleepier: make the most of it."},
 l2:{best:"Organising, routines and finishing what's open. Good for steady, independent work.",food:"Magnesium and vitamin B6 (banana, chickpeas, walnuts, 70%+ dark chocolate), calcium (yoghurt, cheese, almonds). Regular meals to avoid energy dips.",move:"Moderate exercise: pilates, cycling, walking, light strength.",rest:"8 h. Keep your room cool: body temperature is higher and sleep can be lighter."},
 l3:{best:"Familiar, low-pressure tasks: writing, tidying, more introspective creativity. If you're irritable, postpone big decisions and difficult conversations.",food:"Less salt, sugar, caffeine and alcohol, which worsen bloating and anxiety. Calcium and vitamin B6 help reduce PMS symptoms. For cravings, complex carbs and dark chocolate instead of sweets.",move:"Gentle and regular: walking, yoga, swimming. Helps mood and bloating.",rest:"8–9 h, a regular schedule and fewer screens at night."}
}};
const G=sp=>GUIDE[S.lang==="en"?"en":"ca"][sp];
const subName=sp=>SUBTX[S.lang==="en"?"en":"ca"][sp].n;

/* ================= EMOCIONS PERSONALITZADES ================= */
const feelName=f=>L().feelL[f]||((S.feelCustom||[]).find(c=>c.id===f)||{}).name||f;
const allFeel=()=>FEEL.concat((S.feelCustom||[]).map(c=>c.id));
function addFeel(v){const nm=String(v||"").trim().slice(0,30);if(!nm)return;S.feelCustom=S.feelCustom||[];
  let c=S.feelCustom.find(x=>x.name.toLowerCase()===nm.toLowerCase());const bi=FEEL.find(f=>L().feelL[f].toLowerCase()===nm.toLowerCase());
  const id=bi||(c?c.id:null)||("c"+Date.now().toString(36));if(!bi&&!c)S.feelCustom.push({id,name:nm});
  const d=ensure(EDIT);d.feel=d.feel||[];if(!d.feel.includes(id))d.feel.push(id);clean(EDIT);changed();}
function delFeel(id){S.feelCustom=(S.feelCustom||[]).filter(c=>c.id!==id);Object.keys(S.days).forEach(k=>{const d=S.days[k];if(d.feel){d.feel=d.feel.filter(f=>f!==id);clean(k);}});changed();}
let feelT;function setFeelTxt(v){const d=ensure(EDIT);d.feelTxt=v;clearTimeout(feelT);feelT=setTimeout(()=>{clean(EDIT);save();},400);}

/* ================= PERFIL PERSONAL (les teves dades per etapa) ================= */
let _pf=null,_pfKey="";
function profile(){
  const td=TODAY();const sig=td+"|"+JSON.stringify(S.days).length+"|"+cstats().P.length;if(_pf&&_pfKey===sig)return _pf;
  const subs={};SUBORD.forEach(s=>subs[s]={n:0,m:[],e:[],sl:[],sym:{},feel:{},notes:[]});const all={m:[],e:[],sl:[]};
  Object.keys(S.days).forEach(k=>{if(k>td)return;const ci=cycleAt(k);const d=S.days[k];
    if(d.mood)all.m.push(d.mood);if(d.energy)all.e.push(d.energy);if(d.sleep!=null)all.sl.push(d.sleep);
    if(!ci)return;const b=subs[ci.sub];b.n++;if(d.mood)b.m.push(d.mood);if(d.energy)b.e.push(d.energy);if(d.sleep!=null)b.sl.push(d.sleep);
    (d.sym||[]).forEach(s=>b.sym[s]=(b.sym[s]||0)+1);(d.feel||[]).forEach(f=>b.feel[f]=(b.feel[f]||0)+1);
    const tx=(d.feelTxt||d.note||"").trim();if(tx)b.notes.push({k,i:ci.i,dayN:ci.dayN,tx});});
  _pf={subs,om:mean(all.m),oe:mean(all.e),os:mean(all.sl)};_pfKey=sig;return _pf;
}
/* Previsió per a una etapa: ciència + les teves dades (com més dies registris, més pes tenen les teves) */
function forecast(sp){
  const pf=profile(),b=pf.subs[sp],base=SUBPROF[sp];const cl=x=>Math.max(1,Math.min(5,x));
  const bl=(arr,baseV,overall)=>{const bAdj=cl((overall||3.3)+(baseV-3.4)*0.8);if(!arr.length)return {v:bAdj,n:0};const w=arr.length/(arr.length+4);return {v:cl(w*mean(arr)+(1-w)*bAdj),n:arr.length};};
  const E=bl(b.e,base.e,pf.oe),M=bl(b.m,base.m,pf.om);
  const sym=Object.entries(b.sym).filter(([s,c])=>c>=2&&c/Math.max(b.n,1)>=0.3).sort((a,c)=>c[1]-a[1]).slice(0,3).map(([s,c])=>({s,p:Math.round(c*100/b.n)}));
  const feel=Object.entries(b.feel).filter(([f,c])=>c>=2).sort((a,c)=>c[1]-a[1]).slice(0,3).map(([f])=>f);
  const slMine=b.sl.length>=3?mean(b.sl):null;
  const moreSleep=E.v<2.5||(slMine!=null&&pf.os!=null&&slMine<pf.os-0.5);
  return {e:E.v,eN:E.n,m:M.v,mN:M.n,n:b.n,sym,feel,slMine,moreSleep};
}
/* Posició al cicle de qualsevol dia, també futur */
function posAt(k){
  const td=TODAY();if(k<=td){const ci=cycleAt(k);return ci?{dayN:ci.dayN,sub:ci.sub,est:ci.ovSrc==="est"}:null;}
  const ci=cycleAt(td);if(!ci)return null;const pr=predictions();const st=cstats();
  let dayN=ci.dayN+dn(k)-dn(td),ovDay=ci.ovDay,plen=ci.plen,est=ci.ovSrc==="est";
  if(pr&&k>=pr.next){dayN=dn(k)-dn(pr.next)+1;plen=st.plen;ovDay=Math.max(st.avg-14,plen+2);est=true;}
  return {dayN,sub:subPhase(dayN,ovDay,plen),est,period:pr&&k>=pr.next&&dayN<=plen};
}
const eCol=e=>e<2.5?"var(--terra)":e<3.5?"var(--sand)":"var(--sage)";
const lvlTxt=v=>L().lvl[Math.max(0,Math.min(4,Math.round(v)-1))];
const moodTxt=v=>L().moodL[Math.max(0,Math.min(4,Math.round(v)-1))];
function lastNote(sp,ci){const b=profile().subs[sp];const prev=b.notes.filter(x=>x.i<ci.i);if(!prev.length)return null;
  const li=Math.max(...prev.map(x=>x.i));const same=prev.filter(x=>x.i===li);same.sort((a,c)=>Math.abs(a.dayN-ci.dayN)-Math.abs(c.dayN-ci.dayN));return same[0];}


/* ================= SÍMPTOMES LLIURES ================= */
const symName=s=>L().symL[s]||((S.symCustom||[]).find(c=>c.id===s)||{}).name||s;
const symCount=()=>{const c={};Object.values(S.days).forEach(d=>(d.sym||[]).forEach(s=>c[s]=(c[s]||0)+1));return c;};
const allSym=()=>{const c=symCount();return SYM.concat((S.symCustom||[]).map(x=>x.id)).map((s,i)=>[s,i]).sort((a,b)=>(c[b[0]]||0)-(c[a[0]]||0)||a[1]-b[1]).map(x=>x[0]);};
function addSym(v){const d=ensure(EDIT);let n=0;
  String(v||"").split(/[,;\n]/).forEach(p=>{const nm=p.trim().replace(/\s+/g," ").slice(0,40);if(!nm)return;const lo=nm.toLowerCase();
    const bi=SYM.find(s=>I18N.ca.symL[s].toLowerCase()===lo||I18N.en.symL[s].toLowerCase()===lo);let c=S.symCustom.find(x=>x.name.toLowerCase()===lo);
    const id=bi||(c?c.id:"s"+Date.now().toString(36)+(n++));if(!bi&&!c)S.symCustom.push({id,name:cap(nm)});
    d.sym=d.sym||[];if(!d.sym.includes(id))d.sym.push(id);});
  clean(EDIT);changed();}
function delSym(id){S.symCustom=S.symCustom.filter(c=>c.id!==id);Object.keys(S.days).forEach(k=>{const d=S.days[k];if(d.sym){d.sym=d.sym.filter(f=>f!==id);clean(k);}});changed();}
