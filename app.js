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
      "competitiveStatus",
      "Condición competitiva",
      "multiselect",
      "Profesional|Semiprofesional|Amateur|Formativo|Filial|Reserva"
    ],
    [
      "founded",
      "Año de fundación",
      "number"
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
      "Ámbito",
      "select",
      "Clubes|Selecciones"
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
const relationDefs={
players:{currentClub:{categories:["clubs"]},nationalTeam:{categories:["nationalTeams"]},formerClubs:{categories:["clubs"],multiple:true},coaches:{categories:["coaches"],multiple:true},competitions:{categories:["competitions"],multiple:true},seasons:{categories:["seasons"],multiple:true},matches:{categories:["matches"],multiple:true},awards:{categories:["awards"],multiple:true}},
clubs:{league:{categories:["competitions"]},stadium:{categories:["stadiums"]},manager:{categories:["coaches"]},players:{categories:["players"],multiple:true},coaches:{categories:["coaches"],multiple:true},nationalTeam:{categories:["nationalTeams"]},federation:{categories:["federations"]},competitions:{categories:["competitions"],multiple:true},seasons:{categories:["seasons"],multiple:true},matches:{categories:["matches"],multiple:true},awards:{categories:["awards"],multiple:true},tactics:{categories:["tactics"],multiple:true}},
competitions:{organiser:{categories:["federations"]},currentHolder:{categories:["clubs","nationalTeams"]},mostSuccessful:{categories:["clubs","nationalTeams"]},teams:{categories:["clubs","nationalTeams"],multiple:true},players:{categories:["players"],multiple:true},coaches:{categories:["coaches"],multiple:true},referees:{categories:["referees"],multiple:true},matches:{categories:["matches"],multiple:true},awards:{categories:["awards"],multiple:true},seasons:{categories:["seasons"],multiple:true}},
coaches:{currentTeam:{categories:["clubs","nationalTeams"]},teams:{categories:["clubs","nationalTeams"],multiple:true},players:{categories:["players"],multiple:true},matches:{categories:["matches"],multiple:true},awards:{categories:["awards"],multiple:true},tactics:{categories:["tactics"],multiple:true},competitions:{categories:["competitions"],multiple:true},seasons:{categories:["seasons"],multiple:true}},
nationalTeams:{federation:{categories:["federations"]},association:{categories:["stadiums"]},coach:{categories:["coaches"]},competitions:{categories:["competitions"],multiple:true},players:{categories:["players"],multiple:true},matches:{categories:["matches"],multiple:true},seasons:{categories:["seasons"],multiple:true}},
federations:{competitions:{categories:["competitions"],multiple:true},nationalTeams:{categories:["nationalTeams"],multiple:true},stadiums:{categories:["stadiums"],multiple:true},referees:{categories:["referees"],multiple:true}},
stadiums:{homeClub:{categories:["clubs","nationalTeams"],multiple:true},matches:{categories:["matches"],multiple:true},competitions:{categories:["competitions"],multiple:true}},
referees:{majorTournaments:{categories:["competitions"],multiple:true},competitions:{categories:["competitions"],multiple:true},matches:{categories:["matches"],multiple:true}},
seasons:{competition:{categories:["competitions"]},champion:{categories:["clubs","nationalTeams"]},runnerUp:{categories:["clubs","nationalTeams"]},topScorer:{categories:["players"]},topAssists:{categories:["players"]},participants:{categories:["clubs","nationalTeams"],multiple:true},matches:{categories:["matches"],multiple:true},coaches:{categories:["coaches"],multiple:true},referees:{categories:["referees"],multiple:true},awards:{categories:["awards"],multiple:true}},
matches:{competition:{categories:["competitions"]},season:{categories:["seasons"]},homeTeam:{categories:["clubs","nationalTeams"]},awayTeam:{categories:["clubs","nationalTeams"]},venue:{categories:["stadiums"]},referees:{categories:["referees"],multiple:true},scorers:{categories:["players"],multiple:true},players:{categories:["players"],multiple:true},coaches:{categories:["coaches"],multiple:true},awards:{categories:["awards"],multiple:true}},
awards:{organiser:{categories:["federations"]},competition:{categories:["competitions"]},season:{categories:["seasons"]},winner:{categories:["players","coaches","clubs","nationalTeams"]},clubOrTeam:{categories:["clubs","nationalTeams"]},runnerUp:{categories:["players","coaches","clubs","nationalTeams"]},nominees:{categories:["players","coaches","clubs","nationalTeams"],multiple:true}},
tactics:{examples:{categories:["clubs","nationalTeams","coaches"],multiple:true},competitions:{categories:["competitions"],multiple:true},matches:{categories:["matches"],multiple:true},players:{categories:["players"],multiple:true}},
alerts:{entity:{categories:["players","clubs","coaches","competitions","nationalTeams","referees"]},fromEntity:{categories:["clubs","nationalTeams"]},toEntity:{categories:["clubs","nationalTeams"]},competition:{categories:["competitions"]},season:{categories:["seasons"]},match:{categories:["matches"]}}
};
for(const [m,defs] of Object.entries(relationDefs))for(const [k,d] of Object.entries(defs))if(!(fieldDefs[m]||[]).some(x=>x[0]===k)){const labels={competitions:"Competiciones vinculadas",seasons:"Temporadas vinculadas",teams:"Equipos participantes",players:"Jugadores vinculados",organiser:"Federación organizadora",scorers:"Goleadores",referees:"Árbitros",participants:"Participantes",examples:"Equipos y entrenadores de ejemplo"};fieldDefs[m].push([k,labels[k]||k,d.multiple?"relation-multi":"relation"])}
const countryCodes="AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
function countries(){const dn=new Intl.DisplayNames([lang==="es"?"es":"en"],{type:"region"});return countryCodes.map(code=>dn.of(code)).filter(Boolean).sort((a,b)=>a.localeCompare(b,lang==="es"?"es":"en"))}
const relationFieldLabels={competitions:"Competiciones",seasons:"Temporadas",teams:"Equipos participantes",players:"Jugadores",organiser:"Federación organizadora",scorers:"Goleadores",referees:"Árbitros",participants:"Participantes",examples:"Equipos y entrenadores de ejemplo",formerClubs:"Clubes anteriores",coaches:"Entrenadores",matches:"Partidos",awards:"Premios",federation:"Federación",stadium:"Estadio",nationalTeams:"Selecciones nacionales",referees:"Árbitros",tactics:"Conceptos tácticos",competition:"Competición",season:"Temporada",currentClub:"Club actual",nationalTeam:"Selección nacional",league:"Competición principal",stadium:"Estadio",manager:"Entrenador",currentTeam:"Equipo actual",federation:"Federación",association:"Estadio / sede habitual",coach:"Seleccionador",homeClub:"Clubes / selecciones locales",competition:"Competición",champion:"Campeón",runnerUp:"Subcampeón",topScorer:"Máximo goleador",topAssists:"Máximo asistente",homeTeam:"Equipo local",awayTeam:"Equipo visitante",venue:"Estadio",winner:"Ganador",clubOrTeam:"Club / selección",nominees:"Nominados",entity:"Entidad",fromEntity:"Origen",toEntity:"Destino",currentHolder:"Campeón vigente",mostSuccessful:"Más laureado"};
const relationFieldLabelsEn={competitions:"Competitions",seasons:"Seasons",teams:"Participating teams",players:"Players",organiser:"Organising federation",scorers:"Goalscorers",referees:"Referees",participants:"Participants",examples:"Example teams and coaches",formerClubs:"Former clubs",coaches:"Coaches",matches:"Matches",awards:"Awards",federation:"Federation",stadium:"Stadium",nationalTeams:"National teams",referees:"Referees",tactics:"Tactical concepts",competition:"Competition",season:"Season",currentClub:"Current club",nationalTeam:"National team",league:"Main competition",stadium:"Stadium",manager:"Manager",currentTeam:"Current team",federation:"Federation",association:"Stadium / usual venue",coach:"Head coach",homeClub:"Home clubs / teams",competition:"Competition",champion:"Champion",runnerUp:"Runner-up",topScorer:"Top scorer",topAssists:"Top assists",homeTeam:"Home team",awayTeam:"Away team",venue:"Stadium",winner:"Winner",clubOrTeam:"Club / national team",nominees:"Nominees",entity:"Entity",fromEntity:"From",toEntity:"To",currentHolder:"Current champion",mostSuccessful:"Most successful"};
let relationCache={};
function relationRecords(def){return def.categories.flatMap(c=>db[c].map(r=>({category:c,id:r.id,name:r.name,label:def.categories.length>1?r.name+" · "+label(c):r.name}))).sort((a,b)=>a.label.localeCompare(b.label,lang==="es"?"es":"en"))}
function relationControl(module,key,caption,def,item){const dom="rel-"+module+"-"+key,choices=relationRecords(def);relationCache[dom]=choices;const saved=item?.links?.[key],old=item?.extra?.[key],legacyNames=typeof old==="string"?old.split(/[;,]+/).map(x=>norm(x)).filter(Boolean):[],ids=def.multiple?(Array.isArray(saved)?saved:legacyNames.map(n=>choices.find(c=>norm(c.name)===n)).filter(Boolean)):(saved?[saved]:[]),selected=ids.map(v=>choices.find(c=>c.id===v.id&&c.category===v.category)).filter(Boolean),oldValue=typeof old==="string"?old:"",list=dom+"-options",hidden=def.multiple?JSON.stringify(selected.map(x=>({category:x.category,id:x.id}))):JSON.stringify(selected[0]?{category:selected[0].category,id:selected[0].id}:null);const options=choices.map(x=>'<option value="'+esc(x.label)+'"></option>').join("");return '<label class="relation-field"><span>'+esc(lang==="en"?(relationFieldLabelsEn[key]||relationFieldLabels[key]||caption):(relationFieldLabels[key]||caption))+'</span><div class="relation-control"><input type="search" id="'+dom+'" list="'+list+'" data-rel-input="'+dom+'" value="'+esc(def.multiple?"":(selected[0]?.label||oldValue))+'" placeholder="'+(lang==="es"?"Escribe para buscar y selecciona una ficha":"Type to search and select a record")+'"><datalist id="'+list+'">'+options+'</datalist><input type="hidden" name="'+(def.multiple?"links.":"link.")+key+'" data-rel-value="'+dom+'" value="'+esc(hidden)+'">'+(def.multiple?'<button type="button" class="button secondary relation-add" data-rel-add="'+dom+'">'+(lang==="es"?"Añadir":"Add")+'</button>':'')+'</div>'+(def.multiple?'<div class="relation-chips" data-rel-chips="'+dom+'">'+selected.map(x=>'<span class="relation-chip">'+esc(x.label)+' <button type="button" data-rel-remove="'+dom+'" data-rel-id="'+esc(x.id)+'" data-rel-category="'+esc(x.category)+'">×</button></span>').join("")+'</div>':'')+'<small class="relation-help">'+(def.multiple?(lang==="es"?"Puedes vincular varios registros.":"You can link multiple records."): (lang==="es"?"Elige una ficha ya creada.":"Choose an existing record."))+'</small></label>'}
const labels={players:"Jugadores",clubs:"Clubes",competitions:"Competiciones",coaches:"Entrenadores",nationalTeams:"Selecciones",federations:"Federaciones",stadiums:"Estadios",referees:"Árbitros",seasons:"Temporadas",matches:"Partidos históricos",awards:"Premios",tactics:"Táctica",alerts:"Alertas"};
const icons={players:"♙",clubs:"▣",competitions:"♜",coaches:"♟",nationalTeams:"⚑",federations:"⌂",stadiums:"⌑",referees:"◉",seasons:"◷",matches:"⚽",awards:"✦",tactics:"⌘",alerts:"♧"};
const enLabels={players:"Players",clubs:"Clubs",competitions:"Competitions",coaches:"Coaches",nationalTeams:"National teams",federations:"Federations",stadiums:"Stadiums",referees:"Referees",seasons:"Seasons",matches:"Historic matches",awards:"Awards",tactics:"Tactics",alerts:"Alerts"};
const tr={
es:{generalData:"DATOS GENERALES",moduleNote:"Fichas de consulta: registra los datos principales y completa los campos específicos de cada categoría.",searchModule:"Buscar en este módulo...",sort:"Ordenar",sortRecent:"Actualizados recientemente",sortOldest:"Más antiguos",sortAZ:"Nombre A–Z",searchTitle:"RESULTADOS DE BÚSQUEDA",searchFor:"Búsqueda",dark:"Oscuro",light:"Claro",green:"Verde",localAvailable:"Almacenamiento local: disponible.",backupAvailable:"Respaldos JSON y exportación CSV: disponibles.",pdfAvailable:"Documento PDF: se genera mediante impresión del navegador.",cloudPending:"Cuentas y sincronización en la nube: todavía no implementadas.",monitorPending:"Seguimiento automático y notificaciones push: todavía no implementados.",privacyNote:"La aplicación no envía tus fichas a un servidor. Mantén copias JSON fuera del navegador.",importTooLarge:"El archivo supera el límite de 5 MB.",home:"Inicio",welcome:"TU ENCICLOPEDIA FUTBOLÍSTICA",title:"EL FÚTBOL, DOCUMENTADO.",subtitle:"Construye tu propia base de conocimiento: trayectorias, clubes, competiciones y momentos históricos.",add:"＋ Nueva ficha",search:"Buscar en toda la base...",local:"Almacenamiento local",recent:"ÚLTIMAS FICHAS",explore:"EXPLORAR MÓDULOS",all:"Todos",none:"Todavía no hay fichas",noneHint:"Crea tu primer registro. Se guardará en este dispositivo.",name:"Nombre",country:"País / nacionalidad",role:"Rol / categoría",start:"Año inicio",end:"Año término",description:"Descripción / trayectoria",notes:"Notas adicionales",save:"Guardar",cancel:"Cancelar",edit:"Editar",delete:"Eliminar",confirmDelete:"¿Eliminar esta ficha? Esta acción no se puede deshacer.",export:"Exportar JSON",csv:"Exportar CSV",pdf:"Imprimir / guardar PDF",import:"Importar JSON",backup:"RESPALDO Y DATOS",count:"registros",noResults:"No se encontraron registros.",alertNote:"Centro de seguimiento manual. Registra aquí movimientos o cambios que quieras revisar; no detecta fichajes automáticamente.",historyNote:"Documenta temporadas, partidos destacados y premios históricos. Separa los datos confirmados de tus notas.",tacticsNote:"Guarda conceptos, sistemas, formaciones, principios y análisis tácticos.",localNote:"Los datos viven en el almacenamiento de este navegador. Exporta respaldos regularmente; borrar los datos del navegador puede eliminarlos.",settings:"Datos y ajustes",emptySearch:"Prueba con otro nombre, país o descripción.",importConfirm:"¿Reemplazar todos los datos actuales por este respaldo?",importOk:"Respaldo importado correctamente.",importBad:"El archivo no es un respaldo FKD válido.",saved:"Ficha guardada.",record:"FICHA",allModules:"TODOS LOS MÓDULOS",type:"Tipo",date:"Fecha",printTitle:"Football Knowledge Database",end:"Año término",appearance:"Apariencia",status:"Estado de las funciones",integrity:"INTEGRIDAD DE DATOS",integrityNote:"Comprueba nombres repetidos, IDs duplicados, relaciones rotas y fichas sin nombre, sin modificar tus datos.",audit:"Revisar base"},
en:{generalData:"GENERAL INFORMATION",moduleNote:"Reference records: add core information and complete the fields specific to each category.",searchModule:"Search this module...",sort:"Sort",sortRecent:"Recently updated",sortOldest:"Oldest first",sortAZ:"Name A–Z",searchTitle:"SEARCH RESULTS",searchFor:"Search",dark:"Dark",light:"Light",green:"Green",localAvailable:"Local storage: available.",backupAvailable:"JSON backups and CSV export: available.",pdfAvailable:"PDF document: generated through the browser print dialog.",cloudPending:"Accounts and cloud sync: not implemented yet.",monitorPending:"Automatic monitoring and push notifications: not implemented yet.",privacyNote:"The app does not send your records to a server. Keep JSON backups outside the browser.",importTooLarge:"The file exceeds the 5 MB limit.",home:"Home",welcome:"YOUR FOOTBALL ENCYCLOPEDIA",title:"FOOTBALL, DOCUMENTED.",subtitle:"Build your own knowledge base: careers, clubs, competitions and historic moments.",add:"＋ New record",search:"Search the whole database...",local:"Local storage",recent:"RECENT RECORDS",explore:"EXPLORE MODULES",all:"All",none:"No records yet",noneHint:"Create your first entry. It will be saved on this device.",name:"Name",country:"Country / nationality",role:"Role / category",start:"Start year",end:"End year",description:"Description / career",notes:"Additional notes",save:"Save",cancel:"Cancel",edit:"Edit",delete:"Delete",confirmDelete:"Delete this record? This cannot be undone.",export:"Export JSON",csv:"Export CSV",pdf:"Print / save PDF",import:"Import JSON",backup:"BACKUP & DATA",count:"records",noResults:"No records found.",alertNote:"Manual tracking centre. Record movements or changes you want to review; transfers are not detected automatically.",historyNote:"Document seasons, notable matches and historical awards. Separate confirmed facts from your notes.",tacticsNote:"Save tactical concepts, systems, formations, principles and analysis.",localNote:"Your data lives in this browser's storage. Export backups regularly; clearing browser data may erase it.",settings:"Data & settings",emptySearch:"Try another name, country or description.",importConfirm:"Replace all current data with this backup?",importOk:"Backup imported successfully.",importBad:"This is not a valid FKD backup.",saved:"Record saved.",record:"RECORD",allModules:"ALL MODULES",type:"Type",date:"Date",printTitle:"Football Knowledge Database",end:"End year",appearance:"Appearance",status:"Feature status",integrity:"DATA INTEGRITY",integrityNote:"Check duplicate names, broken relationships and incomplete records without changing your data.",audit:"Check database"}
};
let lang="es",page="dashboard",editing=null,searchQuery="",db=load();
function emptyDB(){return Object.fromEntries(categories.map(k=>[k,[]]))}
function load(){try{const current=localStorage.getItem(KEY),legacy=current?null:localStorage.getItem("fkd.database.v1");if(!current&&!legacy)return starterData();const raw=JSON.parse(current||legacy);const data=Object.fromEntries(categories.map(k=>[k,Array.isArray(raw[k])?raw[k].filter(r=>r&&typeof r==="object"&&!Array.isArray(r)).map(r=>{const clean={...r};delete clean.startYear;delete clean.endYear;clean.extra=clean.extra&&typeof clean.extra==="object"&&!Array.isArray(clean.extra)?clean.extra:{};clean.links=clean.links&&typeof clean.links==="object"&&!Array.isArray(clean.links)?clean.links:{};return clean}):[]]));return data}catch{return starterData()}}
function starterData(){const d=emptyDB();const now=Date.now();d.matches=[
{id:"starter-match-2005",name:"Liverpool 3–3 AC Milan (Liverpool ganó por penales)",country:"Turquía · Estambul",role:"Final de UEFA Champions League",description:"Final disputada el 25 de mayo de 2005. Milan ganaba 3–0 al descanso; Liverpool igualó y ganó la tanda de penales.",notes:"Partido histórico conocido como el Milagro de Estambul.",createdAt:now},
{id:"starter-match-1999",name:"Manchester United 2–1 Bayern München",country:"España · Barcelona",role:"Final de UEFA Champions League",description:"Final del 26 de mayo de 1999. Manchester United remontó en el tiempo añadido para ganar el título.",notes:"Temporada del triplete del Manchester United.",createdAt:now},
{id:"starter-match-2014",name:"Alemania 1–0 Argentina",country:"Brasil · Río de Janeiro",role:"Final de Copa Mundial FIFA",description:"Final del 13 de julio de 2014. Alemania ganó en la prórroga con gol de Mario Götze.",notes:"",createdAt:now}
];d.awards=[
{id:"starter-award-2023",name:"Lionel Messi — Balón de Oro 2023",country:"Argentina",role:"Balón de Oro masculino",description:"Ganador del Balón de Oro 2023.",notes:"",createdAt:now},
{id:"starter-award-2022",name:"Karim Benzema — Balón de Oro 2022",country:"Francia",role:"Balón de Oro masculino",description:"Ganador del Balón de Oro 2022.",notes:"",createdAt:now},
{id:"starter-award-2021",name:"Lionel Messi — Balón de Oro 2021",country:"Argentina",role:"Balón de Oro masculino",description:"Ganador del Balón de Oro 2021.",notes:"",createdAt:now}
];return d}


const fieldLabelsEn={
fullName:"Full name",birthDate:"Date of birth",birthPlace:"Place of birth",nationality:"Nationality",position:"Main position",secondaryPosition:"Secondary positions",preferredFoot:"Preferred foot",height:"Height (cm)",currentClub:"Current club",shirtNumber:"Shirt number",career:"Career history",seasonStats:"Season statistics",nationalTeam:"National team",internationalCaps:"International appearances",honours:"Honours and awards",notableMatches:"Notable matches",status:"Status",
officialName:"Official name",shortName:"Short name",country:"Country / scope",city:"City",competitiveStatus:"Competitive status",founded:"Year founded",clubType:"Club type",league:"Main league / competition",stadium:"Stadium",capacity:"Capacity",manager:"Current manager",president:"President",colours:"Colours",nickname:"Nickname",rivals:"Rivalries",rivalries:"Rivalries",titles:"Titles",historicSquads:"Historic squads",seasons:"Notable seasons",clubHistory:"Club history",
confederation:"Confederation",competitionType:"Competition type",gender:"Category",level:"Level / division",format:"Format",frequency:"Frequency",currentHolder:"Current holder",mostSuccessful:"Most successful club / team",editions:"Editions and winners",participants:"Participants / qualification",rules:"Rules and criteria",
coachingRole:"Role / speciality",currentTeam:"Current team",style:"Playing style",formations:"Usual formations",notableSeasons:"Notable seasons",
federation:"Federation",association:"Association / home venue",coach:"Current head coach",captain:"Captain",ranking:"Ranking (with date)",headquarters:"Headquarters",acronym:"Abbreviation",memberSince:"FIFA / confederation affiliation",competitions:"Organised competitions",responsibilities:"Responsibilities and jurisdiction",
otherNames:"Other names",address:"Address",opened:"Opening year",surface:"Surface",homeClub:"Home club / team",architect:"Architect",renovations:"Extensions and renovations",historicEvents:"Notable matches and events",
category:"Category / level",careerStart:"Professional debut",international:"International referee since",majorTournaments:"Major tournaments",careerStatus:"Career status",
seasonName:"Season name",competition:"Competition",startDate:"Start date",endDate:"End date",champion:"Champion",runnerUp:"Runner-up",topScorer:"Top scorer",topAssists:"Top assists",finalTable:"Final table",keyEvents:"Key events",
matchDate:"Match date",stage:"Stage",homeTeam:"Home team",homeScore:"Home goals",awayTeam:"Away team",awayScore:"Away goals",venue:"Stadium / city",attendance:"Attendance",goals:"Goalscorers and minutes",lineups:"Line-ups",summary:"Match summary",importance:"Historical significance",
organiser:"Organiser",awardCategory:"Award category",edition:"Edition / year",winner:"Winner",clubOrTeam:"Winner's club / team",nominees:"Nominees",criteria:"Selection criteria",history:"Winners history",
conceptType:"Concept type",phase:"Game phase",formation:"Formation / structure",principles:"Key principles",roles:"Roles and responsibilities",strengths:"Strengths",weaknesses:"Weaknesses",examples:"Example teams / coaches",variations:"Variations and adjustments",
changeType:"Change type",entity:"Player / club / coach",fromEntity:"From",toEntity:"To",effectiveDate:"Effective date",announcementDate:"Announcement date",source:"Source / link",details:"Movement details",reviewDate:"Review date"
};
const optionLabelsEn={"Derecho":"Right","Izquierdo":"Left","Ambidiestro":"Both feet","Activo":"Active","Retirado":"Retired","Sin club":"Without a club","Otro":"Other","Masculino":"Men's","Femenino":"Women's","Nacional":"National","Otra":"Other","Clubes":"Clubs","Selecciones":"National teams","Masculina":"Men's","Femenina":"Women's","Mixta":"Mixed","Profesional":"Professional","Semiprofesional":"Semi-professional","Amateur":"Amateur","Formativo":"Youth development","Filial":"Reserve affiliate","Reserva":"Reserve team","Liga":"League","Eliminación directa":"Knockout","Fase de grupos + eliminatorias":"Group stage + knockout","Liga y eliminatorias":"League + knockout","Césped natural":"Natural grass","Césped artificial":"Artificial turf","Híbrido":"Hybrid","Individual":"Individual","Equipo":"Team","Entrenador":"Coach","Jugador":"Player","Sistema":"System","Formación":"Formation","Principio":"Principle","Fase de juego":"Game phase","Presión":"Pressing","Salida de balón":"Build-up","Transición":"Transition","Ataque":"Attack","Defensa":"Defence","Transición ofensiva":"Attacking transition","Transición defensiva":"Defensive transition","Todas":"All","ABP":"Set pieces","Fichaje":"Transfer","Cesión":"Loan","Regreso de cesión":"Return from loan","Cambio de dorsal":"Shirt number change","Cambio de entrenador":"Manager change","Retiro":"Retirement","Ascenso":"Promotion","Descenso":"Relegation","Cambio de nombre":"Name change","Rumor":"Rumour","Confirmado":"Confirmed","Cancelado":"Cancelled","Revisar":"Review"};
function fieldText(key,spanish){return lang==="en"?(fieldLabelsEn[key]||spanish):spanish}
function optionText(value){return lang==="en"?(optionLabelsEn[value]||value):value}
function norm(value){return String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}
function searchableText(r){const extra=Object.entries(r.extra||{}).flatMap(([k,v])=>[fieldText(k,k),v]);const keys=new Set(Object.keys(r.links||{}));if(r.category==="players"||r.category==="coaches")keys.add("competitions");if(r.category==="competitions"){keys.add("teams");keys.add("players");keys.add("coaches")}const linked=[...keys].flatMap(k=>relationRefs(r,k).map(ref=>locate(ref?.id)?.record?.name||""));return norm([r.name,r.country,r.role,r.description,r.notes,label(r.category),...extra,...linked].join(" "))}

function persist(){try{localStorage.setItem(KEY,JSON.stringify(db));return true}catch(e){alert("No se pudo guardar. Puede que el almacenamiento del navegador esté lleno.");return false}}
function removeReferences(category,id){for(const c of categories)for(const record of db[c])for(const [key,value] of Object.entries(record.links||{})){if(Array.isArray(value))record.links[key]=value.filter(ref=>!(ref?.category===category&&ref?.id===id));else if(value?.category===category&&value?.id===id)delete record.links[key]}}
function auditDatabase(){let broken=0,duplicates=0,duplicateIds=0,missingNames=0;const ids=new Set();for(const c of categories){const seen=new Set();for(const record of db[c]){if(record.id&&ids.has(record.id))duplicateIds++;if(record.id)ids.add(record.id);const key=norm(record.name);if(!key)missingNames++;else if(seen.has(key))duplicates++;else seen.add(key);for(const value of Object.values(record.links||{})){for(const ref of (Array.isArray(value)?value:[value]))if(ref&&(!ref.id||!categories.includes(ref.category)||!db[ref.category].some(target=>target.id===ref.id)))broken++}}}alert(lang==="es"?"Revisión de la base\\n\\nRegistros: "+all().length+"\\nNombres duplicados en un mismo módulo: "+duplicates+"\\nIDs duplicados: "+duplicateIds+"\\nRelaciones rotas: "+broken+"\\nFichas sin nombre: "+missingNames+"\\n\\n"+(broken||missingNames?"Conviene corregir estos problemas.":"No se detectaron problemas estructurales."):"Database check\\n\\nRecords: "+all().length+"\\nDuplicate names in a module: "+duplicates+"\\nDuplicate IDs: "+duplicateIds+"\\nBroken links: "+broken+"\\nRecords without names: "+missingNames+"\\n\\n"+(broken||missingNames?"These issues should be fixed.":"No structural issues were detected."))}
function t(k){return tr[lang][k]||k}
function label(k){return lang==="en"?(enLabels[k]||labels[k]||k):(labels[k]||k)}
function esc(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function all(){return categories.flatMap(c=>db[c].map(r=>({...r,category:c})))}
function dateText(ts){return ts?new Date(ts).toLocaleDateString(lang==="es"?"es-CL":"en-GB"):""}
function nav(){document.getElementById("navigation").innerHTML=[["dashboard","◫",t("home")],...categories.map(c=>[c,icons[c],label(c)]),["settings","⚙",t("settings")]].map(([p,i,l])=>'<button class="nav-item '+(page===p?"active":"")+'" data-page="'+p+'"><span class="nav-icon">'+i+'</span><span>'+esc(l)+'</span></button>').join("")}

function relationRefs(r,key){const refs=[],add=ref=>{if(ref?.id&&ref?.category&&!refs.some(x=>x.id===ref.id&&x.category===ref.category))refs.push(ref)},addMany=value=>(Array.isArray(value)?value:value?[value]:[]).forEach(add);addMany(r.links?.[key]);if(r.category==="competitions"&&key==="teams"){for(const club of db.clubs){const comps=[...(Array.isArray(club.links?.competitions)?club.links.competitions:club.links?.competitions?[club.links.competitions]:[]),...(club.links?.league?[club.links.league]:[])];if(comps.some(x=>x?.id===r.id&&x?.category==="competitions"))add({category:"clubs",id:club.id})}for(const team of db.nationalTeams){const comps=Array.isArray(team.links?.competitions)?team.links.competitions:team.links?.competitions?[team.links.competitions]:[];if(comps.some(x=>x?.id===r.id&&x?.category==="competitions"))add({category:"nationalTeams",id:team.id})}}if(r.category==="players"&&key==="competitions"){for(const clubRef of [r.links?.currentClub,...(r.links?.formerClubs||[])]){const found=locate(clubRef?.id);if(found?.c==="clubs"){addMany(found.record.links?.competitions);add(found.record.links?.league)}}}if(r.category==="coaches"&&key==="competitions"){for(const teamRef of [r.links?.currentTeam,...(r.links?.teams||[])]){const found=locate(teamRef?.id);if(found?.c==="clubs"){addMany(found.record.links?.competitions);add(found.record.links?.league)}else if(found?.c==="nationalTeams")addMany(found.record.links?.competitions)}}if(r.category==="competitions"&&(key==="players"||key==="coaches")){const linkedClubs=relationRefs(r,"teams").filter(x=>x.category==="clubs");for(const club of db.clubs){const comps=[...(Array.isArray(club.links?.competitions)?club.links.competitions:club.links?.competitions?[club.links.competitions]:[]),...(club.links?.league?[club.links.league]:[])];if(comps.some(x=>x.id===r.id&&x.category==="competitions")&&!linkedClubs.some(x=>x.id===club.id))linkedClubs.push({category:"clubs",id:club.id})}for(const clubRef of linkedClubs){const found=locate(clubRef.id);if(found?.c!=="clubs")continue;const club=found.record;if(key==="players"){addMany(club.links?.players);for(const p of db.players){const current=p.links?.currentClub,former=p.links?.formerClubs||[];if((current?.id===club.id&&current?.category==="clubs")||former.some(x=>x.id===club.id&&x.category==="clubs"))add({category:"players",id:p.id})}}else{addMany(club.links?.coaches);add(club.links?.manager);for(const c of db.coaches){const current=c.links?.currentTeam,teams=c.links?.teams||[];if((current?.id===club.id&&current?.category==="clubs")||teams.some(x=>x.id===club.id&&x.category==="clubs"))add({category:"coaches",id:c.id})}}}}return refs}
function linkedNames(r){const keys=new Set([...Object.keys(r.links||{}),...(r.category==="players"||r.category==="coaches"?["competitions"]:r.category==="competitions"?["teams","players","coaches"]:[])]);return [...keys].map(k=>{const names=relationRefs(r,k).map(x=>{const f=locate(x?.id);return f&&f.c===x.category?f.record.name:null}).filter(Boolean);return names.length?'<div class="linked-detail"><b>'+esc(lang==="en"?(relationFieldLabelsEn[k]||relationFieldLabels[k]||k):(relationFieldLabels[k]||k))+'</b><span>'+names.map(esc).join(", ")+'</span></div>':""}).join("")}
function card(r){const details=(fieldDefs[r.category]||[]).filter(([key])=>r.extra?.[key]!==undefined&&String(r.extra[key]).trim()!==""&&!relationDefs[r.category]?.[key]).map(([key,label])=>'<div class="extra-detail"><b>'+esc(fieldText(key,label))+'</b><span>'+esc(String(r.extra[key]))+'</span></div>').join("");return '<article class="record-card"><div class="record-top"><span class="tag">'+esc(label(r.category))+'</span><span class="record-date">'+dateText(r.createdAt)+'</span></div><h3>'+esc(r.name)+'</h3><p class="record-meta">'+[r.country,r.role].filter(Boolean).map(esc).join(" · ")+'</p>'+(r.description?'<p>'+esc(r.description)+'</p>':'')+(details?'<div class="extra-details">'+details+'</div>':'')+(linkedNames(r)?'<div class="linked-details">'+linkedNames(r)+'</div>':'')+(r.notes?'<p class="record-notes">'+esc(r.notes)+'</p>':'')+'<div class="record-actions"><button class="text-button" data-edit="'+esc(r.id)+'">'+t("edit")+'</button><button class="text-button danger" data-delete="'+esc(r.id)+'">'+t("delete")+'</button></div></article>'}function empty(title=t("none"),hint=t("noneHint")){return '<div class="empty-state"><b>'+esc(title)+'</b><span>'+esc(hint)+'</span></div>'}
function dashboard(){const records=all().sort((a,b)=>(b.updatedAt||b.createdAt||0)-(a.updatedAt||a.createdAt||0));return '<div class="page-heading"><div><div class="eyebrow">'+t("welcome")+'</div><h1>'+t("title")+'</h1><p>'+t("subtitle")+'</p></div><button class="button primary" id="addRecord">'+t("add")+'</button></div><div class="stats">'+[["players",label("players")],["clubs",label("clubs")],["competitions",label("competitions")],["coaches",label("coaches")]].map(([k,l])=>'<div class="stat"><span>'+esc(l)+'</span><strong>'+db[k].length+'</strong></div>').join("")+'</div><div class="section-title"><h2>'+t("explore")+'</h2><span>'+all().length+' '+t("count")+'</span></div><div class="quick-grid">'+categories.map(k=>'<button class="quick-card" data-page="'+k+'"><span class="quick-icon" aria-hidden="true">'+icons[k]+'</span><b>'+esc(label(k))+'</b><small>'+db[k].length+' '+t("count")+'</small></button>').join("")+'</div><div class="section-title"><h2>'+t("recent")+'</h2><span>FKD / DATABASE</span></div><div class="records">'+(records.length?records.slice(0,6).map(card).join(""):empty())+'</div>'+backupPanel()}
function backupStatusText(){let last="";try{last=localStorage.getItem("fkd.lastBackup")||""}catch{}if(!last)return lang==="es"?"Todavía no has exportado un respaldo JSON.":"You have not exported a JSON backup yet.";const date=new Date(last);if(Number.isNaN(date.getTime()))return lang==="es"?"No se pudo verificar la fecha del último respaldo.":"Could not verify the last backup date.";const days=Math.floor((Date.now()-date.getTime())/86400000);return lang==="es"?(days>=7?"Último respaldo: "+date.toLocaleDateString("es-CL")+". Han pasado "+days+" días; conviene exportar uno nuevo.":"Último respaldo: "+date.toLocaleDateString("es-CL")+"."):(days>=7?"Last backup: "+date.toLocaleDateString("en-GB")+". It is "+days+" days old; consider exporting a new one.":"Last backup: "+date.toLocaleDateString("en-GB")+".")}
function backupPanel(){return '<div class="section-title"><h2>'+t("backup")+'</h2><span>LOCAL-FIRST</span></div><div class="panel backup-panel"><p>'+t("localNote")+'</p><p id="backupStatus" class="backup-status">'+esc(backupStatusText())+'</p><div class="toolbar"><button class="button secondary" id="exportJson">'+t("export")+'</button><button class="button secondary" id="exportCsv">'+t("csv")+'</button><button class="button secondary" id="printPdf">'+t("pdf")+'</button><label class="button secondary import-label" for="importFile">'+t("import")+'</label><input id="importFile" type="file" accept=".json,application/json" hidden></div></div>'}
function categoryPage(c){const records=db[c].slice().sort((a,b)=>(b.updatedAt||b.createdAt||0)-(a.updatedAt||a.createdAt||0));let note=c==="alerts"?t("alertNote"):["seasons","matches","awards"].includes(c)?t("historyNote"):c==="tactics"?t("tacticsNote"):t("moduleNote");return '<div class="page-heading"><div><div class="eyebrow">FKD / '+t("record")+'</div><h1>'+esc(label(c))+'</h1><p>'+esc(note)+'</p></div><button class="button primary" id="addRecord">'+t("add")+'</button></div><div class="toolbar module-toolbar"><input class="filter filter-search" id="moduleSearch" type="search" placeholder="'+t("searchModule")+'" aria-label="'+t("searchModule")+'"><select class="filter" id="sortRecords" aria-label="'+t("sort")+'"><option value="updated">'+t("sortRecent")+'</option><option value="oldest">'+t("sortOldest")+'</option><option value="az">'+t("sortAZ")+'</option></select><span class="eyebrow" id="recordCount">'+records.length+' '+t("count")+'</span></div><div class="records" id="recordList">'+(records.length?records.map(card).join(""):empty())+'</div>'}
function searchPage(){const found=all().filter(r=>searchableText(r).includes(norm(searchQuery))).sort((a,b)=>(b.updatedAt||b.createdAt||0)-(a.updatedAt||a.createdAt||0));return '<div class="page-heading"><div><div class="eyebrow">FKD / SEARCH</div><h1>'+t("searchTitle")+'</h1><p>'+found.length+' '+t("count")+' · '+t("searchFor")+' «'+esc(searchQuery)+'»</p></div></div><div class="records">'+(found.length?found.map(card).join(""):empty(t("noResults"),t("emptySearch")))+'</div>'}
function settings(){return '<div class="page-heading"><div><div class="eyebrow">FKD / CONFIGURATION</div><h1>'+t("settings")+'</h1><p>'+t("localNote")+'</p></div></div>'+backupPanel()+'<div class="panel info-panel"><h3>'+t("appearance")+'</h3><div class="toolbar"><button class="button secondary" data-theme="dark">'+t("dark")+'</button><button class="button secondary" data-theme="light">'+t("light")+'</button><button class="button secondary" data-theme="green">'+t("green")+'</button></div><h3>'+t("integrity")+'</h3><p>'+t("integrityNote")+'</p><button class="button secondary" id="auditDatabase">'+t("audit")+'</button><h3>'+t("status")+'</h3><ul><li>'+t("localAvailable")+'</li><li>'+t("backupAvailable")+'</li><li>'+t("pdfAvailable")+'</li><li>'+t("cloudPending")+'</li><li>'+t("monitorPending")+'</li></ul><p>'+t("privacyNote")+'</p></div>'}
function render(){nav();let root=document.getElementById("pageContent");root.innerHTML=page==="dashboard"?dashboard():page==="settings"?settings():page==="search"?searchPage():categoryPage(page);document.querySelectorAll("[data-i18n]").forEach(el=>el.textContent=t(el.dataset.i18n));document.getElementById("breadcrumb").textContent="FKD / "+(page==="dashboard"?t("home"):page==="settings"?t("settings"):label(page)).toUpperCase();document.getElementById("globalSearch").placeholder=t("search");document.getElementById("languageToggle").textContent=lang.toUpperCase()+" / "+(lang==="es"?"EN":"ES");bind()}

function openEditor(id=null){editing=id;let item=id?db[page].find(x=>x.id===id):null;const form=document.getElementById("recordForm");form.reset();relationCache={};form.elements.name.value=item?.name||"";form.elements.country.value=item?.country||"";form.elements.description.value=item?.description||"";form.elements.notes.value=item?.notes||"";form.elements.country.setAttribute("list","fkd-countries");const extra=item?.extra||{};const fields=(fieldDefs[page]||[]).map(([key,caption,type="text",opts=""])=>{if(key==="country")return "";const def=relationDefs[page]?.[key];if(def)return relationControl(page,key,caption,def,item);const value=extra[key]??"";let control=type==="multiselect"?'<input type="hidden" name="extra.'+key+'" data-multiselect-value="'+key+'" value="'+esc(JSON.stringify(Array.isArray(value)?value:[]))+'"><div class="multi-choice-grid" data-multiselect="'+key+'">'+opts.split("|").map(v=>'<label class="multi-choice"><input type="checkbox" value="'+esc(v)+'" '+((Array.isArray(value)?value:[]).includes(v)?'checked':'')+'><span>'+esc(optionText(v))+'</span></label>').join("")+'</div>':type==="textarea"?'<textarea name="extra.'+key+'" rows="3" maxlength="5000">'+esc(value)+'</textarea>':type==="select"?'<select name="extra.'+key+'" data-select-key="'+key+'"><option value="">'+(lang==="en"?"Select...":"Seleccionar...")+'</option>'+opts.split("|").map(v=>'<option value="'+esc(v)+'" '+(String(value)===v?'selected':'')+'>'+esc(optionText(v))+'</option>').join("")+'</select>'+(opts.split("|").some(v=>/^(otro|otra|other)/i.test(v))?'<div class="other-option-field" data-other-wrap="'+key+'" hidden><span>'+(lang==="en"?"Specify the other option":"Especifica cuál")+'</span><input name="extra.'+key+'Other" data-other-input="'+key+'" maxlength="160" value="'+esc(extra[key+"Other"]||"")+'" placeholder="'+(lang==="en"?"Enter the specific value":"Escribe el valor específico")+'"></div>':''):key==="nationality"?'<input name="extra.'+key+'" list="fkd-countries" value="'+esc(value)+'">':'<input name="extra.'+key+'" type="'+type+'" '+(type==="number"?'step="any" min="0"':'')+' value="'+esc(value)+'" '+(type==="number"?'inputmode="decimal"':'')+'>';return '<label><span>'+esc(fieldText(key,caption))+'</span>'+control+'</label>'}).join("");document.getElementById("specificFields").innerHTML='<div class="specific-heading">'+(lang==="en"?"MODULE-SPECIFIC DATA":"DATOS ESPECÍFICOS")+' · '+esc(label(page)).toUpperCase()+'</div><datalist id="fkd-countries">'+countries().map(x=>'<option value="'+esc(x)+'"></option>').join("")+'</datalist>'+fields;document.querySelector('[data-i18n="name"]').textContent=t("name");document.querySelector('[data-i18n="country"]').textContent=t("country");document.querySelector('[data-i18n="description"]').textContent=t("description");document.querySelector('[data-i18n="notes"]').textContent=t("notes");document.getElementById("dialogTitle").textContent=(id?t("edit"):t("add").replace("＋ ",""))+" · "+label(page);updateOtherOptionFields();document.getElementById("recordDialog").showModal()}function bind(){document.querySelectorAll("[data-theme]").forEach(b=>b.addEventListener("click",()=>setTheme(b.dataset.theme)));document.getElementById("addRecord")?.addEventListener("click",()=>openEditor());document.getElementById("exportJson")?.addEventListener("click",exportJSON);document.getElementById("auditDatabase")?.addEventListener("click",auditDatabase);document.getElementById("exportCsv")?.addEventListener("click",exportCSV);document.getElementById("printPdf")?.addEventListener("click",printAllPDF);document.getElementById("importFile")?.addEventListener("change",importJSON);document.getElementById("moduleSearch")?.addEventListener("input",filterModule);document.getElementById("sortRecords")?.addEventListener("change",filterModule)}
function filterModule(){const q=norm(document.getElementById("moduleSearch")?.value||"");const sort=document.getElementById("sortRecords")?.value||"updated";let found=db[page].filter(r=>!q||searchableText({...r,category:page}).includes(q));found.sort((a,b)=>sort==="az"?a.name.localeCompare(b.name,lang==="es"?"es":"en"):sort==="oldest"?(a.createdAt||0)-(b.createdAt||0):(b.updatedAt||b.createdAt||0)-(a.updatedAt||a.createdAt||0));const count=document.getElementById("recordCount");if(count)count.textContent=found.length+" "+t("count");document.getElementById("recordList").innerHTML=found.length?found.map(r=>card({...r,category:page})).join(""):empty(q?t("noResults"):t("none"),q?t("emptySearch"):t("noneHint"))}
function setTheme(theme){if(!["dark","light","green"].includes(theme))return;document.documentElement.dataset.theme=theme;try{localStorage.setItem("fkd.theme",theme)}catch{}}
try{const savedTheme=localStorage.getItem("fkd.theme");if(savedTheme)setTheme(savedTheme)}catch{}
function locate(id){for(const c of categories){const i=db[c].findIndex(r=>r.id===id);if(i>=0)return {c,i,record:db[c][i]}}return null}
document.querySelector(".mobile-brand").addEventListener("click",()=>{page="dashboard";searchQuery="";document.getElementById("globalSearch").value="";render()});
document.getElementById("navigation").addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b){page=b.dataset.page;searchQuery="";document.getElementById("globalSearch").value="";render()}});
document.getElementById("pageContent").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),del=e.target.closest("[data-delete]"),go=e.target.closest("[data-page]");if(edit){const found=locate(edit.dataset.edit);if(found){page=found.c;render();openEditor(edit.dataset.edit)}}if(del){const found=locate(del.dataset.delete);if(found&&confirm(t("confirmDelete"))){const previous=JSON.stringify(db);db[found.c].splice(found.i,1);removeReferences(found.c,del.dataset.delete);if(persist())render();else db=JSON.parse(previous)}}if(go){page=go.dataset.page;render()}});
document.getElementById("languageToggle").addEventListener("click",()=>{lang=lang==="es"?"en":"es";document.documentElement.lang=lang;render()});
document.getElementById("globalSearch").addEventListener("input",e=>{searchQuery=e.target.value.trim();page=searchQuery?"search":"dashboard";render()});

function updateOtherOptionFields(){document.querySelectorAll("#specificFields select[data-select-key]").forEach(select=>{const key=select.dataset.selectKey,wrap=document.querySelector('[data-other-wrap="'+key+'"]'),input=document.querySelector('[data-other-input="'+key+'"]');if(!wrap||!input)return;const other=/^(otro|otra|other)/i.test(select.value.trim());wrap.hidden=!other;input.required=other;if(!other)input.value=""})}
document.getElementById("recordForm").addEventListener("change",e=>{if(e.target.matches("#specificFields select[data-select-key]"))updateOtherOptionFields();const group=e.target.closest("[data-multiselect]");if(group){const key=group.dataset.multiselect,hidden=document.querySelector('[data-multiselect-value="'+key+'"]');if(hidden)hidden.value=JSON.stringify([...group.querySelectorAll('input[type="checkbox"]:checked')].map(x=>x.value))}});
document.getElementById("recordForm").addEventListener("click",e=>{const add=e.target.closest("[data-rel-add]"),remove=e.target.closest("[data-rel-remove]");if(remove){const id=remove.dataset.relRemove,hidden=document.querySelector('[data-rel-value="'+id+'"]'),arr=JSON.parse(hidden.value||"[]").filter(x=>!(x.id===remove.dataset.relId&&x.category===remove.dataset.relCategory));hidden.value=JSON.stringify(arr);refreshRelationChips(id);return}if(add){const id=add.dataset.relAdd,input=document.querySelector('[data-rel-input="'+id+'"]'),hidden=document.querySelector('[data-rel-value="'+id+'"]'),choice=(relationCache[id]||[]).find(x=>norm(x.label)===norm(input.value));if(!choice){input.setCustomValidity(lang==="es"?"Selecciona una ficha existente de la lista.":"Choose an existing record from the list.");input.reportValidity();return}input.setCustomValidity("");const arr=JSON.parse(hidden.value||"[]");if(!arr.some(x=>x.id===choice.id&&x.category===choice.category))arr.push({category:choice.category,id:choice.id});hidden.value=JSON.stringify(arr);input.value="";refreshRelationChips(id)}});
function refreshRelationChips(id){const hidden=document.querySelector('[data-rel-value="'+id+'"]'),host=document.querySelector('[data-rel-chips="'+id+'"]');if(!hidden||!host)return;const arr=JSON.parse(hidden.value||"[]"),choices=relationCache[id]||[];host.innerHTML=arr.map(v=>{const x=choices.find(c=>c.id===v.id&&c.category===v.category);return x?'<span class="relation-chip">'+esc(x.label)+' <button type="button" data-rel-remove="'+id+'" data-rel-id="'+esc(x.id)+'" data-rel-category="'+esc(x.category)+'">×</button></span>':""}).join("")}
document.getElementById("recordForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget),extra={},links={};for(const [key,value] of f.entries()){if(key.startsWith("extra.")){const k=key.slice(6);if(k==="competitiveStatus"){try{extra[k]=JSON.parse(String(value)||"[]")}catch{extra[k]=[]}}else extra[k]=String(value).trim()}else if(key.startsWith("link.")){const k=key.slice(5);let v=null;try{v=JSON.parse(value)}catch{}if(value&&value!=="null"&&(!v||!locate(v.id)||locate(v.id).c!==v.category)){alert(lang==="es"?"Elige una ficha existente para «"+k+"».":"Choose an existing record for "+k+".");return}if(v)links[k]=v}else if(key.startsWith("links.")){const k=key.slice(6);let arr=[];try{arr=JSON.parse(value||"[]")}catch{}if(!Array.isArray(arr)||arr.some(v=>!locate(v.id)||locate(v.id).c!==v.category)){alert(lang==="es"?"Hay una relación inválida en «"+k+"».":"There is an invalid relation in "+k+".");return}links[k]=arr}}for(const [k,def] of Object.entries(relationDefs[page]||{})){const control=document.querySelector('[data-rel-input="rel-'+page+'-'+k+'"]');if(!control)continue;const v=control.value.trim();if(!def.multiple&&!v)delete links[k];if(!def.multiple&&v){const choice=(relationCache[control.dataset.relInput]||[]).find(x=>norm(x.label)===norm(v));if(!choice){control.setCustomValidity(lang==="es"?"Debes seleccionar una ficha existente de la lista.":"Select an existing record from the list.");control.reportValidity();return}links[k]={category:choice.category,id:choice.id};control.setCustomValidity("")}if(def.multiple&&v){alert(lang==="es"?"Pulsa «Añadir» para guardar esta relación.":"Press Add to save this relationship.");control.focus();return}}const now=Date.now(),existing=editing?locate(editing)?.record:null,item={id:editing||(crypto.randomUUID?crypto.randomUUID():String(now)+"-"+Math.random().toString(36).slice(2)),name:String(f.get("name")||"").trim(),country:String(f.get("country")||"").trim(),role:existing?.role||"",description:String(f.get("description")||"").trim(),notes:String(f.get("notes")||"").trim(),extra,links,createdAt:existing?.createdAt||now,updatedAt:now};if(!item.name){e.currentTarget.elements.name.focus();return}const duplicate=db[page].find(record=>record.id!==item.id&&norm(record.name)===norm(item.name));if(duplicate&&!confirm(lang==="es"?"Ya existe una ficha con ese nombre en este módulo. ¿Quieres crear otra igualmente?":"A record with this name already exists in this module. Create another anyway?"))return;const previous=JSON.stringify(db);if(editing){const found=locate(editing);if(found)db[found.c][found.i]=item}else db[page].push(item);if(!persist()){db=JSON.parse(previous);return}document.getElementById("recordDialog").close();render()});document.getElementById("closeDialog").addEventListener("click",()=>document.getElementById("recordDialog").close());document.getElementById("cancelDialog").addEventListener("click",()=>document.getElementById("recordDialog").close());
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}

function printAllPDF(){let report=document.getElementById("printReport");if(!report){report=document.createElement("main");report.id="printReport";document.body.appendChild(report)}report.innerHTML='<h1>Football Knowledge Database</h1><p>'+new Date().toLocaleDateString()+'</p>'+categories.map(c=>'<section><h2>'+esc(label(c))+'</h2>'+(db[c].length?db[c].map(r=>'<article><h3>'+esc(r.name)+'</h3><p>'+esc([r.country,r.role].filter(Boolean).join(" · "))+'</p><p>'+esc(r.description||"")+'</p>'+(fieldDefs[c]||[]).filter(([k])=>r.extra?.[k]).map(([k,l])=>'<p><b>'+esc(fieldText(k,l))+':</b> '+esc(r.extra[k])+'</p>').join("")+'<p>'+esc(r.notes||"")+'</p></article>').join(""):'<p>'+t("none")+'</p>')+'</section>').join("");window.print()}
function exportJSON(){const now=new Date().toISOString();download(new Blob([JSON.stringify({app:"FKD",version:4,exportedAt:now,data:db},null,2)],{type:"application/json"}),"fkd-backup-"+now.slice(0,10)+".json");try{localStorage.setItem("fkd.lastBackup",now)}catch{}const status=document.getElementById("backupStatus");if(status)status.textContent=backupStatusText()}

function exportCSV(){const rows=[["module","id","name","country","role","description","notes","extra_json","links_json","createdAt","updatedAt"],...all().map(r=>[r.category,r.id,r.name,r.country,r.role,r.description,r.notes,JSON.stringify(r.extra||{}),JSON.stringify(r.links||{}),new Date(r.createdAt||Date.now()).toISOString(),new Date(r.updatedAt||r.createdAt||Date.now()).toISOString()])];const csv=rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");download(new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}),"fkd-export-"+new Date().toISOString().slice(0,10)+".csv")}

async function importJSON(e){const file=e.target.files?.[0];if(!file)return;try{if(file.size>5*1024*1024)throw Error("size");const parsed=JSON.parse(await file.text()),incoming=parsed.data||parsed;if(!incoming||!categories.every(c=>Array.isArray(incoming[c])))throw Error("schema");const now=Date.now(),used=new Set(),next=Object.fromEntries(categories.map(c=>[c,incoming[c].map((r,i)=>{if(!r||typeof r!=="object"||Array.isArray(r)||typeof r.name!=="string"||!r.name.trim())throw Error("record");const id=typeof r.id==="string"&&r.id.trim()?r.id.trim():"import-"+now+"-"+c+"-"+i;if(used.has(id))throw Error("duplicate-id");used.add(id);return {...r,id,country:String(r.country||""),role:String(r.role||""),description:String(r.description||""),notes:String(r.notes||""),extra:r.extra&&typeof r.extra==="object"&&!Array.isArray(r.extra)?r.extra:{},links:r.links&&typeof r.links==="object"&&!Array.isArray(r.links)?r.links:{},createdAt:Number(r.createdAt)||now,updatedAt:Number(r.updatedAt)||Number(r.createdAt)||now}})]));const valid=Object.fromEntries(categories.map(c=>[c,new Set(next[c].map(r=>r.id))]));let removedLinks=0;for(const c of categories)for(const record of next[c])for(const [key,value] of Object.entries(record.links)){if(Array.isArray(value)){const clean=value.filter(ref=>ref&&categories.includes(ref.category)&&valid[ref.category].has(ref.id));removedLinks+=value.length-clean.length;if(clean.length)record.links[key]=clean;else delete record.links[key]}else if(value&&(!categories.includes(value.category)||!valid[value.category].has(value.id))){delete record.links[key];removedLinks++}}const total=categories.reduce((n,c)=>n+next[c].length,0);if(!confirm(t("importConfirm")+" ("+total+" "+t("count")+")"))return;const previous=db;db=next;if(!persist()){db=previous;return}page="dashboard";searchQuery="";document.getElementById("globalSearch").value="";render();alert(t("importOk")+(removedLinks?(lang==="es"?" Se descartaron "+removedLinks+" relaciones que apuntaban a fichas inexistentes.":" "+removedLinks+" links to missing records were removed."):""))}catch(error){alert(error.message==="size"?t("importTooLarge"):t("importBad"))}finally{e.target.value=""}}
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
render();
