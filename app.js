const STORE_KEY = "fkd.database.v1";
const categories = ["players","clubs","competitions","coaches","history","tactics","alerts"];
const labels = {players:"Jugadores",clubs:"Clubes",competitions:"Competiciones",coaches:"Entrenadores",history:"Historia",tactics:"Táctica",alerts:"Alertas"};
const translations = {
  es:{dashboard:"Inicio",players:"Jugadores",clubs:"Clubes",competitions:"Competiciones",coaches:"Entrenadores",history:"Historia",tactics:"Táctica",alerts:"Alertas",localData:"Datos guardados en este dispositivo",welcome:"TU ENCICLOPEDIA FUTBOLÍSTICA",title:"EL FÚTBOL, DOCUMENTADO.",subtitle:"Construye tu propia base de conocimiento. Registra trayectorias, clubes, competiciones y momentos históricos.",add:"＋ Añadir ficha",playersStat:"Jugadores",clubsStat:"Clubes",competitionsStat:"Competiciones",coachesStat:"Entrenadores",quick:"EXPLORAR LA BASE DE DATOS",recent:"REGISTROS RECIENTES",recentHint:"Tus últimas fichas añadidas",empty:"Todavía no hay fichas",emptyHint:"Empieza creando tu primer registro. La información se guarda localmente en este dispositivo.",search:"Buscar en FKD...",all:"Todos los registros",country:"País",description:"Descripción",save:"Guardar ficha",noResults:"No se encontraron registros.",export:"Exportar JSON",import:"Importar JSON",alertNote:"Las alertas son anotaciones manuales. La detección automática de transferencias aún no está disponible.",historyNote:"Aquí puedes documentar temporadas, partidos destacados y premios históricos.",tacticsNote:"Registra conceptos, sistemas, formaciones y principios tácticos."},
  en:{dashboard:"Home",players:"Players",clubs:"Clubs",competitions:"Competitions",coaches:"Coaches",history:"History",tactics:"Tactics",alerts:"Alerts",localData:"Data saved on this device",welcome:"YOUR FOOTBALL ENCYCLOPEDIA",title:"FOOTBALL, DOCUMENTED.",subtitle:"Build your own knowledge base. Record careers, clubs, competitions and historic moments.",add:"＋ Add record",playersStat:"Players",clubsStat:"Clubs",competitionsStat:"Competitions",coachesStat:"Coaches",quick:"EXPLORE THE DATABASE",recent:"RECENT RECORDS",recentHint:"Your latest entries",empty:"No records yet",emptyHint:"Start by creating your first entry. Information is stored locally on this device.",search:"Search FKD...",all:"All records",country:"Country",description:"Description",save:"Save record",noResults:"No records found.",export:"Export JSON",import:"Import JSON",alertNote:"Alerts are manual notes. Automatic transfer detection is not available yet.",historyNote:"Document seasons, notable matches and historical awards here.",tacticsNote:"Record concepts, systems, formations and tactical principles."}
};
let language = "es";
let currentPage = "dashboard";
let activeCategory = "players";
let db = loadDatabase();
function loadDatabase(){try{return JSON.parse(localStorage.getItem(STORE_KEY))||{players:[],clubs:[],competitions:[],coaches:[],history:[],tactics:[],alerts:[]}}catch{return {players:[],clubs:[],competitions:[],coaches:[],history:[],tactics:[],alerts:[]}}}
function save(){localStorage.setItem(STORE_KEY,JSON.stringify(db))}
function t(key){return translations[language][key]||key}
function esc(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function allRecords(){return categories.flatMap(category=>(db[category]||[]).map(item=>({...item,category})))}
function renderDashboard(){
 const count=key=>(db[key]||[]).length;
 const recent=allRecords().sort((a,b)=>b.createdAt-a.createdAt).slice(0,3);
 return `<div class="page-heading"><div><div class="eyebrow">${t("welcome")}</div><h1>${t("title")}</h1><p>${t("subtitle")}</p></div><button class="button primary" id="addRecord">${t("add")}</button></div>
 <div class="stats">${[["players",t("playersStat")],["clubs",t("clubsStat")],["competitions",t("competitionsStat")],["coaches",t("coachesStat")]].map(([k,l])=>`<div class="stat"><span>${l}</span><strong>${count(k)}</strong></div>`).join("")}</div>
 <div class="section-title"><h2>${t("quick")}</h2><span>FKD / DATABASE</span></div><div class="quick-grid">
 ${[["players","♙"],["clubs","▣"],["competitions","♜"],["coaches","♟"],["history","◷"],["tactics","⌘"],["alerts","♧"]].map(([k,ic])=>`<button class="quick-card" data-page="${k}"><span class="quick-icon">${ic}</span><b>${labels[k]}</b><small>${count(k)} registros</small></button>`).join("")}</div>
 <div class="section-title"><h2>${t("recent")}</h2><span>${t("recentHint")}</span></div><div class="records">${recent.length?recent.map(recordCard).join(""):`<div class="empty-state"><b>${t("empty")}</b>${t("emptyHint")}</div>`}</div>
 <div class="section-title"><h2>RESPALDO DE DATOS</h2><span>LOCAL-FIRST</span></div><div class="toolbar"><button class="button secondary" id="exportJson">${t("export")}</button><label class="button secondary" for="importFile">${t("import")}</label><input id="importFile" type="file" accept="application/json,.json" hidden></div>`;
}
function recordCard(item){return `<article class="record-card"><span class="tag">${esc(labels[item.category]||item.category)}</span><h3>${esc(item.name)}</h3><p>${esc(item.country||"")}${item.country&&item.description?" · ":""}${esc(item.description||"")}</p></article>`}
function renderCategory(category){
 const records=(db[category]||[]).slice().sort((a,b)=>b.createdAt-a.createdAt);
 let note=category==="alerts"?t("alertNote"):category==="history"?t("historyNote"):category==="tactics"?t("tacticsNote"):"";
 return `<div class="page-heading"><div><div class="eyebrow">ENCICLOPEDIA / FKD</div><h1>${esc(labels[category])}</h1><p>${note||"Fichas históricas y enciclopédicas editables."}</p></div><button class="button primary" id="addRecord">${t("add")}</button></div>
 <div class="toolbar"><select class="filter" id="countryFilter"><option value=""> ${t("all")} </option>${[...new Set(records.map(x=>x.country).filter(Boolean))].sort().map(c=>`<option>${esc(c)}</option>`).join("")}</select><span class="eyebrow">${records.length} REGISTROS</span></div>
 <div class="records" id="recordList">${records.length?records.map(recordCard).join(""):`<div class="empty-state"><b>${t("empty")}</b>${t("emptyHint")}</div>`}</div>`;
}
function render(){
 const content=document.getElementById("pageContent");
 content.innerHTML=currentPage==="dashboard"?renderDashboard():renderCategory(currentPage);
 document.getElementById("breadcrumb").textContent="ENCICLOPEDIA / "+(currentPage==="dashboard"?"INICIO":labels[currentPage].toUpperCase());
 document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===currentPage));
 document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));
 document.getElementById("globalSearch").placeholder=t("search");
 document.getElementById("languageToggle").textContent=language.toUpperCase()+" / "+(language==="es"?"EN":"ES");
 bindPageActions();
}
function openDialog(){
 const dialog=document.getElementById("recordDialog");
 document.getElementById("dialogTitle").textContent=(language==="es"?"Nueva ficha: ":"New record: ")+labels[activeCategory];
 document.getElementById("recordForm").reset();dialog.showModal();
}
function bindPageActions(){
 document.getElementById("addRecord")?.addEventListener("click",openDialog);
 document.getElementById("exportJson")?.addEventListener("click",exportJson);
 document.getElementById("importFile")?.addEventListener("change",importJson);
 document.getElementById("countryFilter")?.addEventListener("change",e=>{
  const val=e.target.value;const filtered=(db[currentPage]||[]).filter(x=>!val||x.country===val);
  document.getElementById("recordList").innerHTML=filtered.length?filtered.map(x=>recordCard({...x,category:currentPage})).join():`<div class="empty-state">${t("noResults")}</div>`;
 });
}
function exportJson(){
 const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),data:db},null,2)],{type:"application/json"});
 download(blob,"fkd-backup-"+new Date().toISOString().slice(0,10)+".json");
}
function download(blob,name){const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();URL.revokeObjectURL(url)}
async function importJson(e){
 const file=e.target.files[0];if(!file)return;
 try{const parsed=JSON.parse(await file.text());const incoming=parsed.data||parsed;if(!categories.every(k=>Array.isArray(incoming[k]||[])))throw Error("invalid");if(!confirm("¿Reemplazar los datos actuales con el respaldo?"))return;db=Object.fromEntries(categories.map(k=>[k,incoming[k]||[]]));save();render();alert("Respaldo importado.");}catch{alert("El archivo no es un respaldo FKD válido.");}e.target.value="";
}
document.getElementById("navigation").addEventListener("click",e=>{const button=e.target.closest("[data-page]");if(!button)return;currentPage=button.dataset.page;activeCategory=currentPage==="dashboard"?"players":currentPage;render()});
document.getElementById("pageContent").addEventListener("click",e=>{const button=e.target.closest("[data-page]");if(button){currentPage=button.dataset.page;activeCategory=currentPage;render()}});
document.getElementById("languageToggle").addEventListener("click",()=>{language=language==="es"?"en":"es";document.documentElement.lang=language;render()});
document.getElementById("globalSearch").addEventListener("input",e=>{
 const q=e.target.value.trim().toLowerCase();if(!q){render();return}
 currentPage="players";activeCategory="players";
 const found=allRecords().filter(x=>[x.name,x.country,x.description,labels[x.category]].join(" ").toLowerCase().includes(q));
 document.getElementById("pageContent").innerHTML=`<div class="page-heading"><div><div class="eyebrow">FKD / SEARCH</div><h1>RESULTADOS</h1><p>${found.length} coincidencias</p></div></div><div class="records">${found.length?found.map(recordCard).join():`<div class="empty-state">${t("noResults")}</div>`}</div>`;
});
document.getElementById("recordForm").addEventListener("submit",e=>{
 e.preventDefault();const form=new FormData(e.currentTarget);const name=String(form.get("name")).trim();if(!name)return;
 db[activeCategory].push({id:crypto.randomUUID?crypto.randomUUID():String(Date.now()),name,country:String(form.get("country")).trim(),description:String(form.get("description")).trim(),createdAt:Date.now()});
 save();document.getElementById("recordDialog").close();render();
});
document.getElementById("closeDialog").addEventListener("click",()=>document.getElementById("recordDialog").close());
document.getElementById("cancelDialog").addEventListener("click",()=>document.getElementById("recordDialog").close());
if("serviceWorker" in navigator && location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();