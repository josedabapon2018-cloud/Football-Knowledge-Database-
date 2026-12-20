const KEY="fkd.database.v2";
const categories=["players","clubs","competitions","coaches","nationalTeams","federations","stadiums","referees","seasons","matches","awards","tactics","alerts"];
const fieldDefs={
  "players": [
    [
      "fullName",
      "Nombre completo"
    ],
    [
      "birthDate",
      "Fecha de nacimiento",
      "date"
    ],
    [
      "birthPlace",
      "Lugar de nacimiento"
    ],
    [
      "nationality",
      "Nacionalidad"
    ],
    [
      "position",
      "Posición principal"
    ],
    [
      "secondaryPosition",
      "Posiciones secundarias"
    ],
    [
      "preferredFoot",
      "Pie hábil",
      "select",
      "Derecho|Izquierdo|Ambidiestro"
    ],
    [
      "height",
      "Estatura (cm)",
      "number"
    ],
    [
      "currentClub",
      "Club actual"
    ],
    [
      "shirtNumber",
      "Dorsal",
      "number"
    ],
    [
      "career",
      "Trayectoria por clubes",
      "textarea"
    ],
    [
      "seasonStats",
      "Estadísticas por temporada",
      "textarea"
    ],
    [
      "nationalTeam",
      "Selección nacional"
    ],
    [
      "internationalCaps",
      "Partidos internacionales",
      "number"
    ],
    [
      "honours",
      "Títulos y premios",
      "textarea"
    ],
    [
      "notableMatches",
      "Partidos destacados",
      "textarea"
    ],
    [
      "status",
      "Estado",
      "select",
      "Activo|Retirado|Sin club|Otro"
    ]
  ],
  "clubs": [
    [
      "officialName",
      "Nombre oficial"
    ],
    [
      "shortName",
      "Nombre corto"
    ],
    [
      "country",
      "País"
    ],
    [
      "city",
      "Ciudad"
    ],
    [
      "founded",
      "Año de fundación",
      "number"
    ],
    [
      "clubType",
      "Tipo de club",
      "select",
      "Masculino|Femenino|Otro"
    ],
    [
      "league",
      "Liga / competición principal"
    ],
    [
      "stadium",
      "Estadio"
    ],
    [
      "capacity",
      "Aforo",
      "number"
    ],
    [
      "manager",
      "Entrenador actual"
    ],
    [
      "president",
      "Presidente"
    ],
    [
      "colours",
      "Colores"
    ],
    [
      "nickname",
      "Apodo"
    ],
    [
      "rivals",
      "Rivalidades"
    ],
    [
      "titles",
      "Títulos",
      "textarea"
    ],
    [
      "historicSquads",
      "Plantillas históricas",
      "textarea"
    ],
    [
      "seasons",
      "Temporadas destacadas",
      "textarea"
    ],
    [
      "clubHistory",
      "Historia del club",
      "textarea"
    ]
  ],
  "competitions": [
    [
      "officialName",
      "Nombre oficial"
    ],
    [
      "shortName",
      "Abreviatura"
    ],
    [
      "country",
      "País / ámbito"
    ],
    [
      "confederation",
      "Confederación",
      "select",
      "FIFA|UEFA|CONMEBOL|CONCACAF|AFC|CAF|OFC|Nacional|Otra"
    ],
    [
      "competitionType",
      "Tipo",
      "select",
      "Clubes|Selecciones"
    ],
    [
      "gender",
      "Categoría",
      "select",
      "Masculina|Femenina|Mixta"
    ],
    [
      "level",
      "Nivel / división"
    ],
    [
      "format",
      "Formato",
      "select",
      "Liga|Eliminación directa|Fase de grupos + eliminatorias|Liga y eliminatorias|Otro"
    ],
    [
      "frequency",
      "Periodicidad"
    ],
    [
      "founded",
      "Año de fundación",
      "number"
    ],
    [
      "currentHolder",
      "Campeón vigente"
    ],
    [
      "mostSuccessful",
      "Club / selección más laureada"
    ],
    [
      "editions",
      "Ediciones y campeones",
      "textarea"
    ],
    [
      "participants",
      "Participantes / clasificación",
      "textarea"
    ],
    [
      "rules",
      "Reglamento y criterios",
      "textarea"
    ]
  ],
  "coaches": [
    [
      "fullName",
      "Nombre completo"
    ],
    [
      "birthDate",
      "Fecha de nacimiento",
      "date"
    ],
    [
      "nationality",
      "Nacionalidad"
    ],
    [
      "coachingRole",
      "Cargo / especialidad"
    ],
    [
      "currentTeam",
      "Equipo actual"
    ],
    [
      "career",
      "Trayectoria de equipos y periodos",
      "textarea"
    ],
    [
      "style",
      "Estilo de juego"
    ],
    [
      "formations",
      "Formaciones habituales"
    ],
    [
      "honours",
      "Títulos y premios",
      "textarea"
    ],
    [
      "notableSeasons",
      "Temporadas destacadas",
      "textarea"
    ]
  ],
  "nationalTeams": [
    [
      "officialName",
      "Nombre oficial"
    ],
    [
      "country",
      "País"
    ],
    [
      "confederation",
      "Confederación"
    ],
    [
      "nickname",
      "Apodo"
    ],
    [
      "federation",
      "Federación"
    ],
    [
      "association",
      "Estadio / sede habitual"
    ],
    [
      "coach",
      "Seleccionador actual"
    ],
    [
      "captain",
      "Capitán"
    ],
    [
      "ranking",
      "Ranking (con fecha)"
    ],
    [
      "honours",
      "Títulos y participaciones",
      "textarea"
    ],
    [
      "historicSquads",
      "Plantillas históricas",
      "textarea"
    ],
    [
      "rivalries",
      "Rivalidades",
      "textarea"
    ]
  ],
  "federations": [
    [
      "officialName",
      "Nombre oficial"
    ],
    [
      "acronym",
      "Sigla"
    ],
    [
      "country",
      "País / ámbito"
    ],
    [
      "confederation",
      "Confederación"
    ],
    [
      "founded",
      "Año de fundación",
      "number"
    ],
    [
      "headquarters",
      "Sede"
    ],
    [
      "president",
      "Presidente"
    ],
    [
      "memberSince",
      "Afiliación FIFA / confederación"
    ],
    [
      "competitions",
      "Competiciones organizadas",
      "textarea"
    ],
    [
      "responsibilities",
      "Funciones y jurisdicción",
      "textarea"
    ]
  ],
  "stadiums": [
    [
      "officialName",
      "Nombre oficial"
    ],
    [
      "otherNames",
      "Otros nombres"
    ],
    [
      "country",
      "País"
    ],
    [
      "city",
      "Ciudad"
    ],
    [
      "address",
      "Dirección"
    ],
    [
      "opened",
      "Inauguración",
      "number"
    ],
    [
      "capacity",
      "Capacidad",
      "number"
    ],
    [
      "surface",
      "Superficie",
      "select",
      "Césped natural|Césped artificial|Híbrido|Otra"
    ],
    [
      "homeClub",
      "Club / selección local"
    ],
    [
      "architect",
      "Arquitecto"
    ],
    [
      "renovations",
      "Ampliaciones y remodelaciones",
      "textarea"
    ],
    [
      "historicEvents",
      "Partidos y eventos destacados",
      "textarea"
    ]
  ],
  "referees": [
    [
      "fullName",
      "Nombre completo"
    ],
    [
      "nationality",
      "Nacionalidad"
    ],
    [
      "birthDate",
      "Fecha de nacimiento",
      "date"
    ],
    [
      "association",
      "Asociación"
    ],
    [
      "category",
      "Categoría / nivel"
    ],
    [
      "careerStart",
      "Debut profesional",
      "number"
    ],
    [
      "international",
      "Árbitro internacional desde",
      "number"
    ],
    [
      "majorTournaments",
      "Torneos dirigidos",
      "textarea"
    ],
    [
      "notableMatches",
      "Partidos destacados",
      "textarea"
    ],
    [
      "careerStatus",
      "Estado",
      "select",
      "Activo|Retirado"
    ]
  ],
  "seasons": [
    [
      "seasonName",
      "Nombre de temporada"
    ],
    [
      "competition",
      "Competición"
    ],
    [
      "country",
      "País"
    ],
    [
      "startDate",
      "Fecha de inicio",
      "date"
    ],
    [
      "endDate",
      "Fecha de término",
      "date"
    ],
    [
      "champion",
      "Campeón"
    ],
    [
      "runnerUp",
      "Subcampeón"
    ],
    [
      "topScorer",
      "Máximo goleador"
    ],
    [
      "topAssists",
      "Máximo asistente"
    ],
    [
      "finalTable",
      "Clasificación final",
      "textarea"
    ],
    [
      "keyEvents",
      "Hechos destacados",
      "textarea"
    ]
  ],
  "matches": [
    [
      "matchDate",
      "Fecha del partido",
      "date"
    ],
    [
      "competition",
      "Competición"
    ],
    [
      "stage",
      "Fase / instancia"
    ],
    [
      "homeTeam",
      "Equipo local"
    ],
    [
      "homeScore",
      "Goles local",
      "number"
    ],
    [
      "awayTeam",
      "Equipo visitante"
    ],
    [
      "awayScore",
      "Goles visitante",
      "number"
    ],
    [
      "venue",
      "Estadio / ciudad"
    ],
    [
      "attendance",
      "Asistencia",
      "number"
    ],
    [
      "goals",
      "Goleadores y minutos",
      "textarea"
    ],
    [
      "lineups",
      "Alineaciones",
      "textarea"
    ],
    [
      "summary",
      "Resumen del partido",
      "textarea"
    ],
    [
      "importance",
      "Importancia histórica"
    ]
  ],
  "awards": [
    [
      "officialName",
      "Nombre oficial del premio"
    ],
    [
      "organiser",
      "Organizador"
    ],
    [
      "country",
      "País / ámbito"
    ],
    [
      "awardCategory",
      "Categoría",
      "select",
      "Individual|Equipo|Entrenador|Jugador|Otro"
    ],
    [
      "edition",
      "Edición / año",
      "number"
    ],
    [
      "winner",
      "Ganador"
    ],
    [
      "clubOrTeam",
      "Club / selección del ganador"
    ],
    [
      "runnerUp",
      "Segundo lugar"
    ],
    [
      "nominees",
      "Nominados",
      "textarea"
    ],
    [
      "criteria",
      "Criterios de elección",
      "textarea"
    ],
    [
      "history",
      "Historial de ganadores",
      "textarea"
    ]
  ],
  "tactics": [
    [
      "conceptType",
      "Tipo de concepto",
      "select",
      "Sistema|Formación|Principio|Fase de juego|Presión|Salida de balón|Transición|Otro"
    ],
    [
      "phase",
      "Fase de juego",
      "select",
      "Ataque|Defensa|Transición ofensiva|Transición defensiva|ABP|Todas"
    ],
    [
      "formation",
      "Formación / estructura"
    ],
    [
      "principles",
      "Principios clave",
      "textarea"
    ],
    [
      "roles",
      "Roles y responsabilidades",
      "textarea"
    ],
    [
      "strengths",
      "Ventajas",
      "textarea"
    ],
    [
      "weaknesses",
      "Debilidades",
      "textarea"
    ],
    [
      "examples",
      "Equipos / entrenadores de ejemplo",
      "textarea"
    ],
    [
      "variations",
      "Variantes y ajustes",
      "textarea"
    ]
  ],
  "alerts": [
    [
      "changeType",
      "Tipo de cambio",
      "select",
      "Fichaje|Cesión|Regreso de cesión|Cambio de dorsal|Cambio de entrenador|Retiro|Ascenso|Descenso|Cambio de nombre|Otro"
    ],
    [
      "entity",
      "Jugador / club / entrenador"
    ],
    [
      "fromEntity",
      "Origen"
    ],
    [
      "toEntity",
      "Destino"
    ],
    [
      "effectiveDate",
      "Fecha efectiva",
      "date"
    ],
    [
      "announcementDate",
      "Fecha de anuncio",
      "date"
    ],
    [
      "status",
      "Estado",
      "select",
      "Rumor|Confirmado|Cancelado|Revisar"
    ],
    [
      "source",
      "Fuente / enlace"
    ],
    [
      "details",
      "Detalles del movimiento",
      "textarea"
    ],
    [
      "reviewDate",
      "Fecha para revisar",
      "date"
    ]
  ]
};
const labels={players:"Jugadores",clubs:"Clubes",competitions:"Competiciones",coaches:"Entrenadores",nationalTeams:"Selecciones",federations:"Federaciones",stadiums:"Estadios",referees:"Árbitros",seasons:"Temporadas",matches:"Partidos históricos",awards:"Premios",tactics:"Táctica",alerts:"Alertas"};
const icons={players:"♙",clubs:"▣",competitions:"♜",coaches:"♟",nationalTeams:"⚑",federations:"⌂",stadiums:"⌑",referees:"◉",seasons:"◷",matches:"⚽",awards:"✦",tactics:"⌘",alerts:"♧"};
const enLabels={players:"Players",clubs:"Clubs",competitions:"Competitions",coaches:"Coaches",nationalTeams:"National teams",federations:"Federations",stadiums:"Stadiums",referees:"Referees",seasons:"Seasons",matches:"Historic matches",awards:"Awards",tactics:"Tactics",alerts:"Alerts"};
const tr={
es:{home:"Inicio",welcome:"TU ENCICLOPEDIA FUTBOLÍSTICA",title:"EL FÚTBOL, DOCUMENTADO.",subtitle:"Construye tu propia base de conocimiento: trayectorias, clubes, competiciones y momentos históricos.",add:"＋ Nueva ficha",search:"Buscar en toda la base...",local:"Almacenamiento local",recent:"ÚLTIMAS FICHAS",explore:"EXPLORAR MÓDULOS",all:"Todos",none:"Todavía no hay fichas",noneHint:"Crea tu primer registro. Se guardará en este dispositivo.",name:"Nombre",country:"País / nacionalidad",role:"Rol / categoría",start:"Año inicio",end:"Año término",description:"Descripción / trayectoria",notes:"Notas adicionales",save:"Guardar",cancel:"Cancelar",edit:"Editar",delete:"Eliminar",confirmDelete:"¿Eliminar esta ficha? Esta acción no se puede deshacer.",export:"Exportar JSON",csv:"Exportar CSV",pdf:"Imprimir / guardar PDF",import:"Importar JSON",backup:"RESPALDO Y DATOS",count:"registros",noResults:"No se encontraron registros.",alertNote:"Centro de seguimiento manual. Registra aquí movimientos o cambios que quieras revisar; no detecta fichajes automáticamente.",historyNote:"Documenta temporadas, partidos destacados y premios históricos. Separa los datos confirmados de tus notas.",tacticsNote:"Guarda conceptos, sistemas, formaciones, principios y análisis tácticos.",localNote:"Los datos viven en el almacenamiento de este navegador. Exporta respaldos regularmente; borrar los datos del navegador puede eliminarlos.",settings:"Datos y ajustes",emptySearch:"Prueba con otro nombre, país o descripción.",importConfirm:"¿Reemplazar todos los datos actuales por este respaldo?",importOk:"Respaldo importado correctamente.",importBad:"El archivo no es un respaldo FKD válido.",saved:"Ficha guardada.",record:"FICHA",allModules:"TODOS LOS MÓDULOS",type:"Tipo",date:"Fecha",printTitle:"Football Knowledge Database",end:"Año término",appearance:"Apariencia",status:"Estado de las funciones"},
en:{home:"Home",welcome:"YOUR FOOTBALL ENCYCLOPEDIA",title:"FOOTBALL, DOCUMENTED.",subtitle:"Build your own knowledge base: careers, clubs, competitions and historic moments.",add:"＋ New record",search:"Search the whole database...",local:"Local storage",recent:"RECENT RECORDS",explore:"EXPLORE MODULES",all:"All",none:"No records yet",noneHint:"Create your first entry. It will be saved on this device.",name:"Name",country:"Country / nationality",role:"Role / category",start:"Start year",end:"End year",description:"Description / career",notes:"Additional notes",save:"Save",cancel:"Cancel",edit:"Edit",delete:"Delete",confirmDelete:"Delete this record? This cannot be undone.",export:"Export JSON",csv:"Export CSV",pdf:"Print / save PDF",import:"Import JSON",backup:"BACKUP & DATA",count:"records",noResults:"No records found.",alertNote:"Manual tracking centre. Record movements or changes you want to review; transfers are not detected automatically.",historyNote:"Document seasons, notable matches and historical awards. Separate confirmed facts from your notes.",tacticsNote:"Save tactical concepts, systems, formations, principles and analysis.",localNote:"Your data lives in this browser's storage. Export backups regularly; clearing browser data may erase it.",settings:"Data & settings",emptySearch:"Try another name, country or description.",importConfirm:"Replace all current data with this backup?",importOk:"Backup imported successfully.",importBad:"This is not a valid FKD backup.",saved:"Record saved.",record:"RECORD",allModules:"ALL MODULES",type:"Type",date:"Date",printTitle:"Football Knowledge Database",end:"End year",appearance:"Appearance",status:"Feature status"}
};
let lang="es",page="dashboard",editing=null,db=load();
function emptyDB(){return Object.fromEntries(categories.map(k=>[k,[]]))}
function load(){try{let saved=localStorage.getItem(KEY);if(!saved)saved=localStorage.getItem("fkd.database.v1");const raw=JSON.parse(saved||"{}");const data=Object.fromEntries(categories.map(k=>[k,Array.isArray(raw[k])?raw[k]:[]]));if(!categories.some(k=>data[k].length))return starterData();return data}catch{return starterData()}}
function starterData(){const d=emptyDB();const now=Date.now();d.matches=[
{id:"starter-match-2005",name:"Liverpool 3–3 AC Milan (Liverpool ganó por penales)",country:"Turquía · Estambul",role:"Final de UEFA Champions League",startYear:"2005",endYear:"2005",description:"Final disputada el 25 de mayo de 2005. Milan ganaba 3–0 al descanso; Liverpool igualó y ganó la tanda de penales.",notes:"Partido histórico conocido como el Milagro de Estambul.",createdAt:now},
{id:"starter-match-1999",name:"Manchester United 2–1 Bayern München",country:"España · Barcelona",role:"Final de UEFA Champions League",startYear:"1999",endYear:"1999",description:"Final del 26 de mayo de 1999. Manchester United remontó en el tiempo añadido para ganar el título.",notes:"Temporada del triplete del Manchester United.",createdAt:now},
{id:"starter-match-2014",name:"Alemania 1–0 Argentina",country:"Brasil · Río de Janeiro",role:"Final de Copa Mundial FIFA",startYear:"2014",endYear:"2014",description:"Final del 13 de julio de 2014. Alemania ganó en la prórroga con gol de Mario Götze.",notes:"",createdAt:now}
];d.awards=[
{id:"starter-award-2023",name:"Lionel Messi — Balón de Oro 2023",country:"Argentina",role:"Balón de Oro masculino",startYear:"2023",endYear:"2023",description:"Ganador del Balón de Oro 2023.",notes:"",createdAt:now},
{id:"starter-award-2022",name:"Karim Benzema — Balón de Oro 2022",country:"Francia",role:"Balón de Oro masculino",startYear:"2022",endYear:"2022",description:"Ganador del Balón de Oro 2022.",notes:"",createdAt:now},
{id:"starter-award-2021",name:"Lionel Messi — Balón de Oro 2021",country:"Argentina",role:"Balón de Oro masculino",startYear:"2021",endYear:"2021",description:"Ganador del Balón de Oro 2021.",notes:"",createdAt:now}
];return d}

function persist(){try{localStorage.setItem(KEY,JSON.stringify(db));return true}catch(e){alert("No se pudo guardar. Puede que el almacenamiento del navegador esté lleno.");return false}}
function t(k){return tr[lang][k]||k}
function label(k){return lang==="en"?(enLabels[k]||labels[k]||k):(labels[k]||k)}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function all(){return categories.flatMap(c=>db[c].map(r=>({...r,category:c})))}
function dateText(ts){return ts?new Date(ts).toLocaleDateString(lang==="es"?"es-CL":"en-GB"):""}
function nav(){document.getElementById("navigation").innerHTML=[["dashboard","◫",t("home")],...categories.map(c=>[c,icons[c],label(c)]),["settings","⚙",t("settings")]].map(([p,i,l])=>'<button class="nav-item '+(page===p?"active":"")+'" data-page="'+p+'"><span class="nav-icon">'+i+'</span><span>'+esc(l)+'</span></button>').join("")}
function card(r){const details=(fieldDefs[r.category]||[]).filter(([key])=>r.extra?.[key]!==undefined&&String(r.extra[key]).trim()!=="").map(([key,label])=>'<div class="extra-detail"><b>'+esc(label)+'</b><span>'+esc(String(r.extra[key]))+'</span></div>').join("");return '<article class="record-card"><div class="record-top"><span class="tag">'+esc(label(r.category))+'</span><span class="record-date">'+dateText(r.createdAt)+'</span></div><h3>'+esc(r.name)+'</h3><p class="record-meta">'+[r.country,r.role,[r.startYear,r.endYear].filter(Boolean).join("–")].filter(Boolean).map(esc).join(" · ")+'</p><p>'+esc(r.description||"")+'</p>'+(details?'<div class="extra-details">'+details+'</div>':'')+(r.notes?'<p class="record-notes">'+esc(r.notes)+'</p>':'')+'<div class="record-actions"><button class="text-button" data-edit="'+esc(r.id)+'">'+t("edit")+'</button><button class="text-button danger" data-delete="'+esc(r.id)+'">'+t("delete")+'</button></div></article>'}
function empty(title=t("none")){return '<div class="empty-state"><b>'+esc(title)+'</b>'+t("noneHint")+'</div>'}
function dashboard(){const records=all().sort((a,b)=>b.createdAt-a.createdAt);return '<div class="page-heading"><div><div class="eyebrow">'+t("welcome")+'</div><h1>'+t("title")+'</h1><p>'+t("subtitle")+'</p></div><button class="button primary" id="addRecord">'+t("add")+'</button></div><div class="stats">'+[["players",label("players")],["clubs",label("clubs")],["competitions",label("competitions")],["coaches",label("coaches")]].map(([k,l])=>'<div class="stat"><span>'+esc(l)+'</span><strong>'+db[k].length+'</strong></div>').join("")+'</div><div class="section-title"><h2>'+t("explore")+'</h2><span>'+all().length+' '+t("count")+'</span></div><div class="quick-grid">'+categories.map(k=>'<button class="quick-card" data-page="'+k+'"><span class="quick-icon">'+icons[k]+'</span><b>'+esc(label(k))+'</b><small>'+db[k].length+' '+t("count")+'</small></button>').join("")+'</div><div class="section-title"><h2>'+t("recent")+'</h2><span>FKD / DATABASE</span></div><div class="records">'+(records.length?records.slice(0,6).map(card).join(""):empty())+'</div>'+backupPanel()}
function backupPanel(){return '<div class="section-title"><h2>'+t("backup")+'</h2><span>LOCAL-FIRST</span></div><div class="panel backup-panel"><p>'+t("localNote")+'</p><div class="toolbar"><button class="button secondary" id="exportJson">'+t("export")+'</button><button class="button secondary" id="exportCsv">'+t("csv")+'</button><button class="button secondary" id="printPdf">'+t("pdf")+'</button><label class="button secondary" for="importFile">'+t("import")+'</label><input id="importFile" type="file" accept=".json,application/json" hidden></div></div>'}
function categoryPage(c){const records=db[c].slice().sort((a,b)=>b.createdAt-a.createdAt);let note=c==="alerts"?t("alertNote"):c==="history"||c==="seasons"||c==="matches"||c==="awards"?t("historyNote"):c==="tactics"?t("tacticsNote"):"Fichas enciclopédicas editables. Conserva la trayectoria histórica y añade contexto en las notas.";return '<div class="page-heading"><div><div class="eyebrow">FKD / '+t("record")+'</div><h1>'+esc(label(c))+'</h1><p>'+esc(note)+'</p></div><button class="button primary" id="addRecord">'+t("add")+'</button></div><div class="toolbar"><input class="filter filter-search" id="moduleSearch" type="search" placeholder="'+t("search")+'"><span class="eyebrow">'+records.length+' '+t("count")+'</span></div><div class="records" id="recordList">'+(records.length?records.map(card).join(""):empty())+'</div>'}
function settings(){return '<div class="page-heading"><div><div class="eyebrow">FKD / CONFIGURATION</div><h1>'+t("settings")+'</h1><p>'+t("localNote")+'</p></div></div>'+backupPanel()+'<div class="panel info-panel"><h3>'+t("appearance")+'</h3><div class="toolbar"><button class="button secondary" data-theme="dark">Oscuro</button><button class="button secondary" data-theme="light">Claro</button><button class="button secondary" data-theme="green">Verde</button></div><h3>'+t("status")+'</h3><ul><li>Fichas y almacenamiento local: disponibles.</li><li>Importación y exportación JSON/CSV: disponibles.</li><li>PDF: mediante impresión del navegador.</li><li>Cuenta privada y sincronización en nube: pendientes de configurar con un proveedor y credenciales.</li><li>Detección automática de transferencias y notificaciones push: pendientes de una fuente de datos y servicio de notificaciones.</li></ul><p>No se envían tus registros a un servidor desde esta versión.</p></div>'}
function render(){nav();let root=document.getElementById("pageContent");root.innerHTML=page==="dashboard"?dashboard():page==="settings"?settings():categoryPage(page);document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));document.getElementById("breadcrumb").textContent="FKD / "+(page==="dashboard"?t("home"):page==="settings"?t("settings"):label(page)).toUpperCase();document.getElementById("globalSearch").placeholder=t("search");document.getElementById("languageToggle").textContent=lang.toUpperCase()+" / "+(lang==="es"?"EN":"ES");bind()}
function openEditor(id=null){editing=id;let item=id?db[page].find(x=>x.id===id):null;const form=document.getElementById("recordForm");form.reset();form.elements.name.value=item?.name||"";form.elements.country.value=item?.country||"";form.elements.role.value=item?.role||"";form.elements.startYear.value=item?.startYear||"";form.elements.endYear.value=item?.endYear||"";form.elements.description.value=item?.description||"";form.elements.notes.value=item?.notes||"";const extra=item?.extra||{};document.getElementById("specificFields").innerHTML=(fieldDefs[page]||[]).map(([key,label,type="text",opts=""])=>{const value=extra[key]??"";let control=type==="textarea"?'<textarea name="extra.'+key+'" rows="2" maxlength="3000">'+esc(value)+'</textarea>':type==="select"?'<select name="extra.'+key+'"><option value="">Seleccionar...</option>'+opts.split("|").map(v=>'<option '+(value===v?'selected':'')+'>'+esc(v)+'</option>').join("")+'</select>':'<input name="extra.'+key+'" type="'+type+'" '+(type==="number"?'step="any"':'')+' value="'+esc(value)+'">';return '<label><span>'+esc(label)+'</span>'+control+'</label>'}).join("");document.getElementById("specificFields").insertAdjacentHTML("afterbegin",'<div class="specific-heading">DATOS ESPECÍFICOS · '+esc(label(page)).toUpperCase()+'</div>');document.getElementById("dialogTitle").textContent=(id?t("edit"):t("add").replace("＋ ",""))+" · "+label(page);document.getElementById("recordDialog").showModal()}
function bind(){document.querySelectorAll("[data-theme]").forEach(b=>b.addEventListener("click",()=>setTheme(b.dataset.theme)));document.getElementById("addRecord")?.addEventListener("click",()=>openEditor());document.getElementById("exportJson")?.addEventListener("click",exportJSON);document.getElementById("exportCsv")?.addEventListener("click",exportCSV);document.getElementById("printPdf")?.addEventListener("click",printAllPDF);document.getElementById("importFile")?.addEventListener("change",importJSON);document.getElementById("moduleSearch")?.addEventListener("input",e=>{const q=e.target.value.toLowerCase();const found=db[page].filter(r=>[r.name,r.country,r.role,r.description,r.notes].join(" ").toLowerCase().includes(q));document.getElementById("recordList").innerHTML=found.length?found.map(r=>card({...r,category:page})).join(""):empty(t("noResults"))})}
function setTheme(theme){document.documentElement.dataset.theme=theme;localStorage.setItem("fkd.theme",theme)}
const savedTheme=localStorage.getItem("fkd.theme");if(savedTheme)setTheme(savedTheme);
function locate(id){for(const c of categories){const i=db[c].findIndex(r=>r.id===id);if(i>=0)return {c,i,record:db[c][i]}}return null}
document.getElementById("navigation").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b){page=b.dataset.page;render()}});
document.getElementById("pageContent").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]"),go=e.target.closest("[data-page]");if(edit){const found=locate(edit.dataset.edit);if(found){page=found.c;render();openEditor(edit.dataset.edit)}}if(del){const found=locate(del.dataset.delete);if(found&&confirm(t("confirmDelete"))){db[found.c].splice(found.i,1);persist();render()}}if(go){page=go.dataset.page;render()}});
document.getElementById("languageToggle").addEventListener("click",()=>{lang=lang==="es"?"en":"es";document.documentElement.lang=lang;render()});
document.getElementById("globalSearch").addEventListener("input",e=>{const q=e.target.value.trim().toLowerCase();if(!q){page="dashboard";render();return}const found=all().filter(r=>[r.name,r.country,r.role,r.description,r.notes,label(r.category)].join(" ").toLowerCase().includes(q));page="search";document.getElementById("breadcrumb").textContent="FKD / SEARCH";document.getElementById("pageContent").innerHTML='<div class="page-heading"><div><div class="eyebrow">FKD / SEARCH</div><h1>RESULTADOS</h1><p>'+found.length+' '+t("count")+'</p></div></div><div class="records">'+(found.length?found.map(card).join(""):empty(t("noResults")))+'</div>'});
document.getElementById("recordForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const extra={};for(const [key,value] of f.entries())if(key.startsWith("extra."))extra[key.slice(6)]=String(value).trim();const item={id:editing||((crypto.randomUUID&&crypto.randomUUID())||String(Date.now())),name:String(f.get("name")).trim(),country:String(f.get("country")).trim(),role:String(f.get("role")).trim(),startYear:String(f.get("startYear")).trim(),endYear:String(f.get("endYear")).trim(),description:String(f.get("description")).trim(),notes:String(f.get("notes")).trim(),extra,createdAt:editing?(locate(editing)?.record.createdAt||Date.now()):Date.now(),updatedAt:Date.now()};if(!item.name)return;if(editing){const found=locate(editing);if(found)db[found.c][found.i]=item}else db[page].push(item);persist();document.getElementById("recordDialog").close();render();});
document.getElementById("closeDialog").addEventListener("click",()=>document.getElementById("recordDialog").close());document.getElementById("cancelDialog").addEventListener("click",()=>document.getElementById("recordDialog").close());
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function printAllPDF(){let report=document.getElementById("printReport");if(!report){report=document.createElement("main");report.id="printReport";document.body.appendChild(report)}report.innerHTML='<h1>Football Knowledge Database</h1><p>'+new Date().toLocaleDateString()+'</p>'+categories.map(c=>'<section><h2>'+esc(label(c))+'</h2>'+(db[c].length?db[c].map(r=>'<article><h3>'+esc(r.name)+'</h3><p>'+esc([r.country,r.role,[r.startYear,r.endYear].filter(Boolean).join("–")].filter(Boolean).join(" · "))+'</p><p>'+esc(r.description||"")+'</p><p>'+esc(r.notes||"")+'</p></article>').join(""):'<p>Sin registros</p>')+'</section>').join("");window.print()}
function exportJSON(){download(new Blob([JSON.stringify({app:"FKD",version:2,exportedAt:new Date().toISOString(),data:db},null,2)],{type:"application/json"}),"fkd-backup-"+new Date().toISOString().slice(0,10)+".json")}
function exportCSV(){const rows=[["module","id","name","country","role","startYear","endYear","description","notes","createdAt"],...all().map(r=>[r.category,r.id,r.name,r.country,r.role,r.startYear,r.endYear,r.description,r.notes,new Date(r.createdAt).toISOString()])];const csv=rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");download(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}),"fkd-export-"+new Date().toISOString().slice(0,10)+".csv")}
async function importJSON(e){const file=e.target.files?.[0];if(!file)return;try{const parsed=JSON.parse(await file.text()),incoming=parsed.data||parsed;if(!incoming||!categories.some(c=>Array.isArray(incoming[c])))throw Error("schema");if(!confirm(t("importConfirm")))return;db=Object.fromEntries(categories.map(c=>[c,(incoming[c]||[]).filter(r=>r&&typeof r.name==="string").map(r=>({...r,id:r.id||String(Date.now()+Math.random()),createdAt:r.createdAt||Date.now()}))]));persist();page="dashboard";render();alert(t("importOk"))}catch{alert(t("importBad"))}finally{e.target.value=""}}
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();
