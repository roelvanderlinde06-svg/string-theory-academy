const modules = [
  {id:"M1",title:"Wiskundige fundamenten",desc:"De formele taal van theoretische natuurkunde.",lessons:["Functies, limieten en continuïteit","Afgeleiden en differentiaalrekening","Integralen en integratietechnieken","Lineaire algebra en vectorruimten","Complexe getallen en complexe analyse","Gewone differentiaalvergelijkingen","Meervoudige calculus","Tensorrekening","Differentiaalmeetkunde","Groepentheorie en Lie-algebra’s","Variatierekening"]},
  {id:"M2",title:"Klassieke en moderne natuurkunde",desc:"De fysische principes waarop snaartheorie voortbouwt.",lessons:["Lagrangiaanse mechanica","Hamiltoniaanse mechanica","Speciale relativiteit"," Elektromagnetisme en ijktheorie","Kwantummechanica","Spin en angular momentum","Kwantumveldentheorie","Algemene relativiteit","Kromming en Einsteinvergelijkingen"]},
  {id:"M3",title:"De basis van snaartheorie",desc:"Van relativistische snaar naar kwantisatie.",lessons:["Waarom snaartheorie?","Relativistische puntdeeltjes","De Nambu–Goto-actie","Het wereldblad","De Polyakov-actie","Symmetrieën en ijkfixatie","Kwantisatie van de snaar","Open en gesloten snaren","Spectrum en massaloze toestanden"]},
  {id:"M4",title:"Bosonische snaartheorie",desc:"De eerste consistente kwantumsnaartheorie.",lessons:["De vrije bosonische snaar","Conforme veldentheorie op het wereldblad","Virasoro-algebra","Kritieke dimensie","Ghosts en BRST-kwantisatie","Snaarinteracties en amplitudes","Tachyon en beperkingen"]},
  {id:"M5",title:"Superstrings en D-branen",desc:"Supersymmetrie, branen en vijf consistente theorieën.",lessons:["Supersymmetrie in de snaartheorie","Ramond- en Neveu–Schwarz-sector","GSO-projectie","Type I, IIA en IIB","Heterotische snaartheorieën","D-branen","Open snaren op D-branen","T-dualiteit","S-dualiteit"]},
  {id:"M6",title:"Compactificatie en M-theorie",desc:"Extra dimensies en de verbinding tussen snaartheorieën.",lessons:["Kaluza–Klein-compactificatie","Calabi–Yau-variëteiten","Moduli en moduli-stabilisatie","Fluxcompactificatie","M-theorie en elf dimensies","Branen en dualiteiten","String landscape"]},
  {id:"M7",title:"Zwarte gaten en kwantumzwaartekracht",desc:"Entropie, Hawkingstraling en informatie.",lessons:["Schwarzschild- en Kerr-geometrie","Bekenstein–Hawking-entropie","Hawkingstraling","Zwarte gaten in snaartheorie","Microtoestanden en entropietelling","De informatieparadox","Fuzzballs en complementarity"]},
  {id:"M8",title:"Holografie en AdS/CFT",desc:"Ruimte-tijd, kwantuminformatie en holografische dualiteit.",lessons:["Het holografisch principe","Anti-de Sitter-ruimte","Conforme veldentheorie","De AdS/CFT-correspondentie","Bulk en grensvlak","Ryu–Takayanagi-formule","Entanglement en geometrie","ER=EPR: status en interpretaties"]},
  {id:"M9",title:"Kosmologie en onderzoek",desc:"Snaartheorie in de context van het heelal.",lessons:["Snaarkosmologie","Branekosmologie","Pre-Big-Bang-scenario’s","Ekpyrotische kosmologie","Inflatie en snaartheorie","Donkere energie en de kosmologische constante","Swampland-programma","Fenomenologie en experimentele beperkingen"]}
];

const lessonData = {
  title:"Functies, limieten en continuïteit",
  intro:"Wiskunde is niet slechts gereedschap dat je achteraf op natuurkunde toepast. In theoretische natuurkunde beschrijven wiskundige structuren vaak precies welke toestanden mogelijk zijn en hoe een systeem verandert. We beginnen daarom met functies en limieten: de basis van calculus.",
  sections:[
    ["1. Wat is een functie?","Een functie is een regel die aan ieder element uit een verzameling invoerwaarden precies één uitvoerwaarde toekent. We schrijven bijvoorbeeld f: ℝ → ℝ. Dat betekent dat de functie reële getallen als invoer neemt en reële getallen als uitvoer geeft.","Voorbeeld: f(x) = x². Als x = 3, dan is f(3) = 9. De variabele x is de invoer; f(x) is de bijbehorende uitvoer."],
    ["2. Waarom hebben we limieten nodig?","Een limiet beschrijft waar de functiewaarde naartoe beweegt wanneer de invoer een bepaalde waarde nadert. De functie hoeft op dat punt zelf niet eens gedefinieerd te zijn.","We noteren: limₓ→a f(x) = L. Lees dit als: wanneer x steeds dichter bij a komt, nadert f(x) de waarde L."],
    ["3. Een concreet voorbeeld","Neem f(x) = (x² − 1)/(x − 1). Rechtstreeks invullen van x = 1 geeft 0/0. Dat is geen getal en dus geen antwoord. Voor x ≠ 1 kunnen we de teller ontbinden: x² − 1 = (x − 1)(x + 1).","Daarom geldt voor x ≠ 1: f(x) = x + 1. Als x naar 1 nadert, nadert x + 1 naar 2. Dus de limiet is 2, ook al is de oorspronkelijke breuk bij x = 1 niet gedefinieerd."],
    ["4. Continuïteit","Intuïtief is een functie continu bij een punt als de grafiek daar geen sprong, gat of oneindige onderbreking heeft. Formeel moet aan drie voorwaarden zijn voldaan: f(a) bestaat, de limiet limₓ→a f(x) bestaat, en die limiet is gelijk aan f(a).","Continuïteit is belangrijk omdat veel natuurkundige modellen veronderstellen dat grootheden zich geleidelijk gedragen. Of die aanname geldig is, hangt af van het model en de fysische situatie."]
  ],
  formula:"limₓ→a f(x) = L",
  note:"Let op: een limiet gaat over het gedrag in de buurt van een punt, niet noodzakelijk over de functiewaarde precies op dat punt."
};

const state = JSON.parse(localStorage.getItem("sta-progress") || '{"completed":[],"solved":[],"notes":""}');
let currentReview = null;

function save(){localStorage.setItem("sta-progress",JSON.stringify(state));updateProgress();}
function totalLessons(){return modules.reduce((n,m)=>n+m.lessons.length,0)}
function completedCount(){return state.completed.length}
function updateProgress(){
  const pct=Math.round(completedCount()/totalLessons()*100);
  document.getElementById("overallProgress").textContent=pct+"% voltooid";
  document.getElementById("progressNumber").textContent=pct+"%";
  document.getElementById("progressRing").style.background=`conic-gradient(var(--blue) ${pct*3.6}deg,#e9edf2 0deg)`;
  document.getElementById("progressCaption").textContent=completedCount()?`${completedCount()} van ${totalLessons()} lessen afgerond.`:"Je studiepad begint hier.";
  document.getElementById("lessonCount").textContent=completedCount();
  document.getElementById("exerciseCount").textContent=state.solved.length;
  document.getElementById("curriculumPercent").textContent=pct+"%";
  document.getElementById("curriculumBar").style.width=pct+"%";
}
function lessonKey(mi,li){return `${mi}-${li}`}
function renderModules(){
  const dash=document.getElementById("dashboardModules");
  dash.innerHTML=modules.slice(0,3).map((m,i)=>moduleCard(m,i)).join("");
  document.getElementById("moduleList").innerHTML=modules.map((m,i)=>{
    const done=m.lessons.filter((_,j)=>state.completed.includes(lessonKey(i,j))).length;
    return `<div class="module-row"><div class="module-row-head"><div class="module-badge">${m.id}</div><div><h3>${m.title}</h3><p>${m.desc}</p></div></div><div class="module-lessons">${m.lessons.map((l,j)=>`<button class="lesson-link" data-open-lesson="${i},${j}"><span>${l}</span><small>${state.completed.includes(lessonKey(i,j))?"✓ Voltooid":"Open les →"}</small></button>`).join("")}</div><div class="module-meta"><span>${done}/${m.lessons.length} lessen voltooid</span><span>${Math.round(done/m.lessons.length*100)}%</span></div><div class="bar"><span style="width:${done/m.lessons.length*100}%"></span></div></div>`;
  }).join("");
  dash.querySelectorAll("[data-module]").forEach(b=>b.addEventListener("click",()=>showView("curriculum")));
  document.querySelectorAll("[data-open-lesson]").forEach(b=>b.addEventListener("click",()=>{const [mi,li]=b.dataset.openLesson.split(",").map(Number);openLesson(mi,li)}));
}
function moduleCard(m,i){
 const done=m.lessons.filter((_,j)=>state.completed.includes(lessonKey(i,j))).length;
 return `<div class="module-card" data-module="${i}"><div class="module-number">${m.id}</div><h3>${m.title}</h3><p>${m.desc}</p><div class="bar"><span style="width:${done/m.lessons.length*100}%"></span></div><div class="module-meta"><span>${m.lessons.length} lessen</span><span>${done} afgerond</span></div></div>`;
}
function showView(id){
 document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id===id));
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===id));
 window.scrollTo({top:0,behavior:"smooth"});
}
function openLesson(mi=0,li=0){
 const m=modules[mi],name=m.lessons[li];
 showView("lesson");
 const index=document.querySelector(".lesson-layout .lesson-index");
 index.innerHTML=`<div class="book-index-kicker">INHOUD</div><h3>${m.title}</h3><div class="book-index-list">${m.lessons.map((l,j)=>`<button class="lesson-link ${j===li?"active":""}" data-li="${j}"><span class="book-index-number">${String(j+1).padStart(2,"0")}</span><span>${l}</span></button>`).join("")}</div>`;
 index.querySelectorAll("[data-li]").forEach(b=>b.addEventListener("click",()=>openLesson(mi,Number(b.dataset.li))));
 const previous=li>0?`<button class="secondary-btn" id="prevLesson">← Vorige les</button>`:`<span></span>`;
 const next=li<m.lessons.length-1?`<button class="secondary-btn" id="nextLesson">Volgende les →</button>`:`<span></span>`;
 const done=state.completed.includes(lessonKey(mi,li));
 let bodyContent="";
 if(mi===0&&li===0){
   bodyContent=`<p class="book-lead">${lessonData.intro}</p>
   <div class="book-learning"><strong>Wat je in dit hoofdstuk leert</strong><ul><li>Het begrip functie en domein/bereik precies definiëren.</li><li>Een limiet interpreteren en berekenen.</li><li>Het verschil begrijpen tussen een functiewaarde en een limiet.</li><li>Continuïteit formuleren met een formele definitie.</li></ul></div>
   <h3 id="par-1">1. Wat is een functie?</h3><p>${lessonData.sections[0][1]}</p><p>${lessonData.sections[0][2]}</p>
   <h3 id="par-2">2. Waarom hebben we limieten nodig?</h3><p>${lessonData.sections[1][1]}</p><p>${lessonData.sections[1][2]}</p>
   <h3 id="par-3">3. Een concreet voorbeeld</h3><p>${lessonData.sections[2][1]}</p><p>${lessonData.sections[2][2]}</p>
   <div class="book-equation"><span class="equation-label">BELANGRIJKE RELATIE</span><div class="formula">${lessonData.formula}</div></div>
   <h3 id="par-4">4. Continuïteit</h3><p>${lessonData.sections[3][1]}</p><p>${lessonData.sections[3][2]}</p>
   <div class="definition"><strong>Onthoud</strong><br>${lessonData.note}</div>
   <h3 id="par-5">5. Samenvatting</h3><p>Een functie koppelt invoerwaarden aan uitvoerwaarden. Een limiet beschrijft het gedrag van de functie in de buurt van een punt. Continuïteit vereist dat de functiewaarde bestaat en gelijk is aan de limiet.</p>
   <h3 id="par-6">6. Controleer je begrip</h3><ol><li>Wat is het verschil tussen f(a) en limₓ→a f(x)?</li><li>Waarom mag je bij het vereenvoudigen van de breuk de factor x − 1 alleen wegdelen als x ≠ 1?</li><li>Welke drie voorwaarden definiëren continuïteit in een punt?</li></ol>`;
 } else {
   const outline = [
     "Centrale begrippen en definities",
     "Fysische of wiskundige uitgangspunten",
     "De belangrijkste vergelijking(en)",
     "Afleiding en interpretatie",
     "Voorbeelden en toepassingen",
     "Grenzen, aannames en wetenschappelijke status"
   ];
   bodyContent=`<p class="book-lead">Dit hoofdstuk hoort bij <strong>${m.title}</strong>. Het is ontworpen als een doorlopend studieboekhoofdstuk: eerst de begrippen en intuïtie, daarna de formele wiskunde, afleidingen en toepassingen.</p>
   <div class="book-learning"><strong>Leerdoelen</strong><ul><li>De centrale begrippen nauwkeurig definiëren.</li><li>De relevante symbolen en vergelijkingen zelfstandig kunnen lezen.</li><li>De belangrijkste resultaten stap voor stap kunnen afleiden.</li><li>De aannames en geldigheidsgrenzen van het model herkennen.</li></ul></div>
   <h3 id="par-1">1. Inleiding en motivatie</h3><p>Een goed begrip van ${name.toLowerCase()} begint met de vraag welk natuurkundig probleem dit onderwerp probeert te beschrijven. In dit onderdeel bouwen we de intuïtie op en plaatsen we het onderwerp in de historische en theoretische context.</p>
   <h3 id="par-2">2. Begrippen en definities</h3><p>Hier worden alle nieuwe begrippen formeel gedefinieerd. Iedere variabele, index en operator krijgt een expliciete betekenis. Ook maken we onderscheid tussen definities, aannames en resultaten die uit eerdere theorie volgen.</p>
   <h3 id="par-3">3. Wiskundige formulering</h3><p>De wiskundige beschrijving wordt opgebouwd vanuit de benodigde voorkennis. Elke vergelijking wordt toegelicht: wat stelt zij voor, welke eenheden of dimensies hebben de grootheden en onder welke voorwaarden geldt zij?</p>
   <h3 id="par-4">4. Afleiding stap voor stap</h3><p>In de volledige uitwerking worden tussenstappen niet overgeslagen. We benoemen telkens welke algebraïsche, analytische of fysische regel wordt gebruikt en waarom die hier mag worden toegepast.</p>
   <h3 id="par-5">5. Voorbeelden en toepassingen</h3><p>Na de theorie volgen uitgewerkte voorbeelden en toepassingen. Eerst worden de methode en redenering volledig voorgedaan; daarna volgen opgaven die je zelfstandig kunt maken.</p>
   <div class="definition"><strong>Wetenschappelijke status</strong><br>Bij dit onderwerp onderscheiden we gevestigde resultaten, mathematische gevolgtrekkingen, actieve onderzoeksprogramma’s en speculatieve hypothesen. Die categorieën worden niet door elkaar gehaald.</div>
   <h3 id="par-6">6. Samenvatting en zelftoets</h3><p>De kernbegrippen, belangrijkste vergelijkingen en voorwaarden worden samengevat. De bijbehorende opgaven en cumulatieve herhaling toetsen zowel deze les als relevante voorkennis uit eerdere hoofdstukken.</p>
   <div class="content-status"><strong>Inhoud in ontwikkeling</strong><p>De boekindeling en navigatie zijn nu aanwezig. De volledige inhoudelijke uitwerking van dit hoofdstuk moet nog worden toegevoegd; deze tekst is een hoofdstukstructuur en geen vervanging voor de uiteindelijke lesstof.</p></div>`;
 }
 const toc=mi===0&&li===0?["Wat is een functie?","Waarom limieten?","Concreet voorbeeld","Continuïteit","Samenvatting","Controleer je begrip"]:["Inleiding en motivatie","Begrippen en definities","Wiskundige formulering","Afleiding stap voor stap","Voorbeelden en toepassingen","Samenvatting en zelftoets"];
 document.getElementById("lessonContent").innerHTML=`
 <div class="book-toolbar"><span>${m.id} · HOOFDSTUK ${String(li+1).padStart(2,"0")}</span><span>${name}</span></div>
 <header class="book-heading"><div class="eyebrow">${m.title.toUpperCase()}</div><h2>${name}</h2><p class="book-subtitle">String Theory Academy · Studietekst</p></header>
 <div class="book-body">${bodyContent}</div>
 <div class="book-footer-nav">${previous}<button class="primary-btn" id="completeLesson">${done?"Hoofdstuk voltooid ✓":"Markeer als voltooid"}</button>${next}</div>`;
 document.getElementById("completeLesson").onclick=()=>{if(!state.completed.includes(lessonKey(mi,li)))state.completed.push(lessonKey(mi,li));save();renderModules();openLesson(mi,li)};
 if(li>0)document.getElementById("prevLesson").onclick=()=>openLesson(mi,li-1);
 if(li<m.lessons.length-1)document.getElementById("nextLesson").onclick=()=>openLesson(mi,li+1);
}
const questions=[
 {id:"q1",type:"concept",q:"Wat beschrijft een limiet?",a:["De functiewaarde exact op één punt","Het gedrag van een functie wanneer de invoer een punt nadert","De helling van iedere functie"],correct:1,explain:"Een limiet beschrijft het naderingsgedrag. De functie hoeft op het naderingspunt zelf niet gedefinieerd te zijn."},
 {id:"q2",type:"math",q:"Vereenvoudig (x² − 1)/(x − 1) voor x ≠ 1.",a:["x − 1","x + 1","x² + 1"],correct:1,explain:"Gebruik het verschil van twee kwadraten: x² − 1 = (x − 1)(x + 1). Deel vervolgens teller en noemer door x − 1, mits x ≠ 1."},
 {id:"q3",type:"apply",q:"Een functie heeft een gat bij x = 2, maar de limiet als x naar 2 nadert bestaat. Kan de functie continu worden gemaakt door één functiewaarde te definiëren?",a:["Ja, als de functiewaarde gelijk wordt gekozen aan de limiet","Nee, een gat kan nooit worden hersteld","Alleen als de limiet nul is"],correct:0,explain:"Ja. Als de limiet bestaat en eindig is, kan je f(2) gelijk aan die limiet definiëren. Dan voldoet de functie op dat punt aan de continuïteitsvoorwaarde."}
];
function renderPractice(){
 const q=questions.find(x=>!state.solved.includes(x.id))||questions[0];
 document.getElementById("practiceContent").innerHTML=`<div class="eyebrow">WISKUNDIGE FUNDAMENTEN · STARTNIVEAU</div><h2>Controleer je begrip</h2><p>Beantwoord de vraag. Je kunt je keuze controleren en daarna de uitleg bestuderen.</p><div class="question"><label>${q.q}</label>${q.a.map((a,i)=>`<label class="answer-option"><input type="radio" name="answer" value="${i}"> ${a}</label>`).join("")}<button class="primary-btn" id="checkAnswer">Controleer antwoord</button><div class="feedback" id="answerFeedback"></div></div><div class="module-meta"><span>${state.solved.length} opgaven correct afgerond</span><span>Oefen rustig en redeneer zorgvuldig</span></div>`;
 document.getElementById("checkAnswer").onclick=()=>{
  const selected=document.querySelector('input[name="answer"]:checked');
  const box=document.getElementById("answerFeedback");
  if(!selected){box.className="feedback show bad";box.textContent="Selecteer eerst een antwoord.";return;}
  const correct=Number(selected.value)===q.correct;
  box.className="feedback show "+(correct?"good":"bad");
  box.innerHTML=(correct?"Correct. ":"Nog niet juist. ")+q.explain;
  if(correct&&!state.solved.includes(q.id)){state.solved.push(q.id);save();}
 };
}
function startReview(type){
 currentReview=type;
 const q=questions.find(x=>x.type===type)||questions[0];
 const labels={concept:"Begripsherhaling",math:"Wiskundige herhaling",apply:"Toepassingsherhaling"};
 const area=document.getElementById("reviewQuestion");
 area.innerHTML=`<div class="eyebrow">${labels[type].toUpperCase()}</div><h2>${q.q}</h2>${q.a.map((a,i)=>`<label class="answer-option"><input type="radio" name="reviewAnswer" value="${i}"> ${a}</label>`).join("")}<button class="primary-btn" id="checkReview">Controleer</button><div class="feedback" id="reviewFeedback"></div>`;
 document.getElementById("checkReview").onclick=()=>{const s=document.querySelector('input[name="reviewAnswer"]:checked'),f=document.getElementById("reviewFeedback");if(!s){f.className="feedback show bad";f.textContent="Kies eerst een antwoord.";return;}const ok=Number(s.value)===q.correct;f.className="feedback show "+(ok?"good":"bad");f.textContent=(ok?"Goed! ":"Nog niet. ")+q.explain;};
}
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-goto]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.goto)));
document.getElementById("continueBtn").onclick=()=>openLesson(0,0);
document.querySelectorAll("[data-review]").forEach(b=>b.addEventListener("click",()=>startReview(b.dataset.review)));
document.getElementById("notesArea").value=state.notes||"";
document.getElementById("saveNotes").onclick=()=>{state.notes=document.getElementById("notesArea").value;save();document.getElementById("saveStatus").textContent="Opgeslagen in deze browser.";};
renderModules();renderPractice();updateProgress();
