// GEOPÓLEM — Dataset interno de focos (hotspots) y nodos del sistema-mundo
// Fuentes abiertas. Prototipo editorial. No sustituye fuentes oficiales.

export const CATEGORIES = {
  conflicto:   { id:'conflicto',  label:'Conflictos',         color:'#ef4444', icon:'⚔' },
  agua:        { id:'agua',       label:'Agua / Clima',       color:'#22d3ee', icon:'≈' },
  energia:     { id:'energia',    label:'Energía',            color:'#f59e0b', icon:'⚡' },
  ia:          { id:'ia',         label:'IA / Narrativa',     color:'#a78bfa', icon:'◬' },
  migracion:   { id:'migracion',  label:'Migración',          color:'#fb923c', icon:'→' },
  salud:       { id:'salud',      label:'Salud',              color:'#34d399', icon:'+' },
  ddhh:        { id:'ddhh',       label:'Derechos Humanos',   color:'#f472b6', icon:'§' },
  sistema:     { id:'sistema',    label:'Sistema-mundo',      color:'#94a3b8', icon:'◯' },
  chokepoint:  { id:'chokepoint', label:'Chokepoint',         color:'#fbbf24', icon:'⌖' },
  defensa:     { id:'defensa',    label:'Defensa / Rearme',   color:'#f97316', icon:'◆' },
};

export const REGIONS = [
  'Europa del Este','MENA','Sahel','Cuerno de África','Asia del Sur',
  'Asia-Pacífico','América Latina','Norteamérica','Eurasia','Global'
];

// Hotspots editoriales (lat/lng aproximados para placement en mapa equirectangular)
export const FOCOS = [
  {
    id: 'rearme-global',
    title: 'Rearme global — gasto militar récord',
    region: 'Global',
    category: 'defensa',
    intensity: 4,
    coords: { lat: 50.0, lng: 10.0 },
    summary: 'El gasto militar mundial alcanzó 2,887 billones de dólares en 2025, con Europa y Asia-Oceanía como zonas de aceleración y una concentración del 51% en EE.UU., China y Rusia.',
    foda: {
      F: ['Disuasión reforzada', 'Base industrial de defensa en expansión', 'Interoperabilidad OTAN acelerada'],
      O: ['Innovación dual-use', 'Reindustrialización europea', 'Nuevas doctrinas de defensa aérea, drones y ciber'],
      D: ['Presión fiscal', 'Dependencia de proveedores críticos', 'Cuellos de botella en munición y semiconductores'],
      A: ['Carreras armamentísticas regionales', 'Militarización de IA y espacio', 'Riesgo de escalada por error de cálculo'],
    },
    pestel: {
      P: 'Competencia sistémica EE.UU.–China–Rusia, rearme europeo y nuevas alianzas regionales.',
      E: 'Desvío presupuestario hacia defensa, presión fiscal y expansión del complejo militar-industrial.',
      S: 'Debate social entre seguridad, bienestar y fatiga de guerra.',
      T: 'Drones, defensa aérea, munición inteligente, IA militar, espacio y guerra electrónica.',
      A: 'Huella industrial, minerales críticos y energía para cadenas de defensa.',
      L: 'Controles de exportación, sanciones, compras públicas y compromisos OTAN.',
    },
    actores: {
      gobiernos: ['EE.UU.','China','Rusia','miembros OTAN','India','Japón','Corea del Sur','Australia'],
      empresas: ['Lockheed Martin','RTX','Northrop Grumman','Rheinmetall','BAE Systems','Leonardo','Thales'],
      organismos: ['SIPRI','OTAN','UE','ONU','OSCE'],
      armados: ['Fuerzas armadas nacionales','mandos conjuntos','comandos espaciales y ciber'],
      sociedad: ['Industria dual-use','universidades','trabajadores defensa','contribuyentes','ONGs de control armamentístico'],
    },
    risks: [
      { name:'Carrera armamentística Europa–Rusia', prob:0.75, impact:0.85, speed:0.55, contain:0.45 },
      { name:'Choque industrial por munición y defensa aérea', prob:0.7, impact:0.65, speed:0.6, contain:0.55 },
      { name:'Escalada Indo-Pacífico', prob:0.45, impact:0.95, speed:0.75, contain:0.35 },
      { name:'Militarización acelerada de IA', prob:0.8, impact:0.75, speed:0.85, contain:0.25 },
    ],
    scenarios: {
      base:        { title:'Rearme sostenido y gestión de disuasión', señales:['Presupuestos plurianuales','Compras conjuntas UE','Aumento producción munición'], indicadores:['Gasto defensa/PIB','Pedidos defensa aérea','Capacidad 155mm'], impacto:{ agua:1, energia:3, alimentos:1, migracion:1, seguridad:4 } },
      escalada:    { title:'Carrera regional acelerada', señales:['Incidentes Báltico/Mar Negro','Crisis Taiwán','Ciberataques críticos'], indicadores:['Alertas OTAN','Movimientos navales','Contratos urgentes'], impacto:{ agua:1, energia:4, alimentos:2, migracion:2, seguridad:5 } },
      ruptura:     { title:'Conflicto entre grandes potencias', señales:['Cierre rutas marítimas','Ataques a satélites','Movilización parcial'], indicadores:['Brent','seguros marítimos','alertas espacio/ciber'], impacto:{ agua:3, energia:5, alimentos:5, migracion:5, seguridad:5 } },
      desescalada: { title:'Control de armas y compras coordinadas', señales:['Canales militares reabiertos','acuerdos export control','transparencia presupuestaria'], indicadores:['Tratados','reducción incidentes','auditorías gasto'], impacto:{ agua:1, energia:2, alimentos:1, migracion:1, seguridad:2 } },
    },
  },
  {
    id: 'ukr-rus',
    title: 'Ucrania – Rusia',
    region: 'Europa del Este',
    category: 'conflicto',
    intensity: 5,
    coords: { lat: 49.0, lng: 32.0 },
    summary: 'Guerra de desgaste con frente estabilizado, presión sobre infraestructura energética y campañas híbridas (cíber, drones, narrativa).',
    foda: {
      F: ['Apoyo OTAN sostenido', 'Industria de drones ucraniana madura', 'Cohesión política interna UA'],
      O: ['Reconstrucción europea coordinada', 'Integración a cadenas industriales UE', 'Estándares de defensa interoperables'],
      D: ['Demografía y reclutamiento', 'Dependencia de ayuda externa', 'Infraestructura energética golpeada'],
      A: ['Fatiga de aliados', 'Escalada nuclear táctica', 'Sabotaje a cables submarinos'],
    },
    pestel: {
      P: 'Presión electoral en aliados clave; ampliación OTAN.',
      E: 'Costes fiscales de reconstrucción y subsidios energéticos.',
      S: 'Desplazamiento masivo y trauma colectivo.',
      T: 'Guerra de drones, EW, IA en targeting.',
      A: 'Daños ambientales severos (Kakhovka, suelos).',
      L: 'Inmunidad estatal, tribunales especiales, sanciones.',
    },
    actores: {
      gobiernos: ['Ucrania', 'Rusia', 'EE.UU.', 'UE', 'Polonia', 'Turquía'],
      empresas: ['Naftogaz', 'Gazprom', 'Lockheed Martin', 'Rheinmetall'],
      organismos: ['OTAN', 'ONU', 'OSCE', 'CPI'],
      armados: ['FFAA UA', 'FFAA RU', 'Wagner/Africa Corps', 'Brigadas voluntarias'],
      sociedad: ['Diáspora UA', 'ONGs humanitarias', 'OSINT (Bellingcat)'],
    },
    risks: [
      { name: 'Escalada nuclear táctica',   prob: 0.15, impact: 0.95, speed: 0.8, contain: 0.3 },
      { name: 'Colapso red eléctrica UA',   prob: 0.55, impact: 0.7,  speed: 0.6, contain: 0.5 },
      { name: 'Sabotaje cables Báltico',    prob: 0.45, impact: 0.6,  speed: 0.9, contain: 0.4 },
      { name: 'Fatiga apoyo occidental',    prob: 0.6,  impact: 0.75, speed: 0.3, contain: 0.5 },
    ],
    scenarios: {
      base:        { title:'Statu quo de desgaste', señales:['Línea de frente <5km/mes','Apoyo militar estable','Inflación controlada'], indicadores:['Producción 155mm','Tasa drones/día','Sanciones nuevas'], impacto:{ agua:1, energia:3, alimentos:2, migracion:2, seguridad:3 } },
      escalada:    { title:'Apertura de frentes y golpes profundos', señales:['Ataques OTAN-este','Movilización RU','Drones largo alcance'], indicadores:['Lanzamientos misiles/sem','Ciberataques críticos','Cierre espacio aéreo'], impacto:{ agua:2, energia:4, alimentos:3, migracion:4, seguridad:5 } },
      ruptura:     { title:'Uso de arma no convencional o colapso de estado', señales:['Empleo táctico nuclear','Crisis sucesoria Kremlin','Defección masiva'], indicadores:['Alertas IAEA','Movimientos cabezas nucleares','Vacío de mando'], impacto:{ agua:3, energia:5, alimentos:4, migracion:5, seguridad:5 } },
      desescalada: { title:'Alto el fuego negociado, congelado', señales:['Canales Estambul/Doha','Intercambios prisioneros','Pausa ataques infra'], indicadores:['Reuniones técnicas','Comercio cereales','Retorno refugiados'], impacto:{ agua:1, energia:2, alimentos:1, migracion:1, seguridad:2 } },
    },
  },
  {
    id: 'isr-gaza-irn',
    title: 'Israel – Gaza – Irán',
    region: 'MENA',
    category: 'conflicto',
    intensity: 5,
    coords: { lat: 31.5, lng: 34.5 },
    summary: 'Crisis humanitaria en Gaza, frentes con Hezbollah y Houthi, intercambio directo Israel–Irán y riesgo de guerra regional.',
    foda: {
      F: ['Superioridad aérea IL', 'Inteligencia regional', 'Apoyo EE.UU.'],
      O: ['Acuerdos Abraham ampliados', 'Normalización con KSA condicionada'],
      D: ['Coste reputacional global', 'Polarización interna IL', 'Frente norte abierto'],
      A: ['Guerra regional Irán', 'Crisis humanitaria Gaza', 'Bloqueo Bab el-Mandeb'],
    },
    pestel: {
      P: 'Crisis legitimidad de actores, presión CIJ/CPI.',
      E: 'Primas riesgo energético, fletes Mar Rojo.',
      S: 'Trauma generacional, refugiados, antisemitismo/islamofobia.',
      T: 'Iron Dome, drones iraníes Shahed, ciberops.',
      A: 'Agua y agricultura Gaza colapsadas.',
      L: 'Casos genocidio CIJ, órdenes de arresto CPI.',
    },
    actores: {
      gobiernos: ['Israel','EE.UU.','Irán','Egipto','Qatar','Arabia Saudí','Turquía'],
      empresas: ['Elbit','Rafael','NSO','Lockheed','navieras Maersk/MSC'],
      organismos: ['ONU','UNRWA','OIEA','CIJ','CPI','Liga Árabe'],
      armados: ['FDI','Hamás','Hezbollah','Houthis','Cuerpos Quds','PMF Iraq'],
      sociedad: ['ONG humanitarias','Diásporas','Movimientos solidaridad'],
    },
    risks: [
      { name: 'Guerra abierta Israel–Irán',   prob: 0.35, impact: 0.95, speed: 0.85, contain: 0.25 },
      { name: 'Cierre Bab el-Mandeb',         prob: 0.5,  impact: 0.8,  speed: 0.9,  contain: 0.4 },
      { name: 'Frente norte Hezbollah total', prob: 0.4,  impact: 0.85, speed: 0.7,  contain: 0.3 },
      { name: 'Crisis humanitaria irreversible', prob: 0.8, impact: 0.9, speed: 0.5, contain: 0.4 },
    ],
    scenarios: {
      base:        { title:'Contención con escaramuzas', señales:['Mediación Qatar/Egipto','Pausas humanitarias','Intercambios limitados'], indicadores:['Convoyes ayuda/día','Lanzamientos Yemen','Reuniones técnicas'], impacto:{ agua:4, energia:3, alimentos:4, migracion:3, seguridad:4 } },
      escalada:    { title:'Frente norte abierto, golpes Irán', señales:['Movilización norte IL','Ataques bases EE.UU.','Drones Shahed sobre IL'], indicadores:['Cierre aeropuertos','Precios Brent','Evacuaciones'], impacto:{ agua:4, energia:5, alimentos:4, migracion:4, seguridad:5 } },
      ruptura:     { title:'Guerra regional con golpes nucleares no declarados', señales:['Ataque a Natanz/Dimona','Cierre Ormuz','Movilización general'], indicadores:['Brent >$130','Cierre rutas aéreas','Alertas OIEA'], impacto:{ agua:5, energia:5, alimentos:5, migracion:5, seguridad:5 } },
      desescalada: { title:'Alto el fuego sostenido + plan reconstrucción', señales:['Acuerdo rehenes/presos','Apertura cruces','Retiro IDF Gaza'], indicadores:['Convoyes/día','Retorno desplazados','Inversión Golfo'], impacto:{ agua:3, energia:2, alimentos:3, migracion:2, seguridad:3 } },
    },
  },
  {
    id: 'sahel',
    title: 'Sahel — Juntas militares y yihadismo',
    region: 'Sahel',
    category: 'conflicto',
    intensity: 4,
    coords: { lat: 14.5, lng: 0.5 },
    summary: 'Eje Mali–Burkina–Níger consolida AES, salida de Francia/CEDEAO, presencia rusa, expansión yihadista al golfo de Guinea.',
    foda: {
      F: ['Recursos críticos (uranio, oro, litio)','Demografía joven','Soberanía discursiva'],
      O: ['Diversificación de socios (RU/CN/TR)','Renta minera renegociada'],
      D: ['Capacidad estatal débil','Infraestructura deficiente','Economías informales'],
      A: ['Expansión JNIM/EIGS','Sequías y desplazamientos','Ruptura cadenas alimentos'],
    },
    pestel: {
      P:'Juntas militares y narrativa anti-colonial.',
      E:'Renta minera, salida CFA, deuda.',
      S:'Desplazados internos, jóvenes sin futuro.',
      T:'Drones turcos Bayraktar, comms degradadas.',
      A:'Desertificación, lago Chad, agua.',
      L:'Salida CEDEAO, salida CPI parcial.',
    },
    actores: {
      gobiernos:['Mali','Burkina Faso','Níger','Chad','Francia','Rusia','EE.UU.','Turquía','China'],
      empresas:['Orano','Barrick','Wagner/Africa Corps comercial'],
      organismos:['CEDEAO','UA','ONU MINUSMA (terminada)','AES'],
      armados:['FFAA juntas','JNIM','EIGS','Wagner/Africa Corps','milicias étnicas'],
      sociedad:['Diáspora','ONGs','OSC locales','líderes religiosos'],
    },
    risks: [
      { name:'Expansión yihadista a Golfo de Guinea', prob:0.65, impact:0.8, speed:0.6, contain:0.4 },
      { name:'Crisis alimentaria Sahel',              prob:0.7,  impact:0.75,speed:0.5, contain:0.5 },
      { name:'Choque junta vs CEDEAO',                prob:0.4,  impact:0.6, speed:0.7, contain:0.5 },
      { name:'Migración forzada hacia Magreb/UE',     prob:0.75, impact:0.7, speed:0.4, contain:0.4 },
    ],
    scenarios: {
      base:        { title:'AES consolida, frontera Golfo de Guinea presionada', señales:['Acuerdos AES','Wagner permanece','Ataques fronterizos'], indicadores:['Atentados/mes','Tropas RU/junta','Precio uranio'], impacto:{ agua:3, energia:3, alimentos:4, migracion:4, seguridad:4 } },
      escalada:    { title:'Caída de capitales costeras a yihadismo', señales:['Ataques Lomé/Cotonou','Refugiados masivos','Golpes adicionales'], indicadores:['Desplazados/sem','Salida ONGs','Cierre fronteras'], impacto:{ agua:4, energia:4, alimentos:5, migracion:5, seguridad:5 } },
      ruptura:     { title:'Estado fallido en cadena, califato territorial', señales:['Control yihadista capitales','Colapso fiscal','Hambruna declarada'], indicadores:['IPC Phase 5','Éxodo','Intervención externa'], impacto:{ agua:5, energia:4, alimentos:5, migracion:5, seguridad:5 } },
      desescalada: { title:'Pacto político regional + ayuda condicionada', señales:['Elecciones calendarizadas','Mediación regional','Retorno cooperación'], indicadores:['Inversión','Retorno IDPs','Reducción ataques'], impacto:{ agua:2, energia:2, alimentos:3, migracion:3, seguridad:3 } },
    },
  },
  {
    id: 'red-sea',
    title: 'Mar Rojo / Bab el-Mandeb',
    region: 'MENA',
    category: 'chokepoint',
    intensity: 4,
    coords: { lat: 12.5, lng: 43.5 },
    summary: 'Ataques Houthi a navegación reducen tráfico ~50%, fletes y primas suben, desvíos por Cabo de Buena Esperanza añaden 10-14 días.',
    foda: {
      F: ['Misiones EUNAVFOR/Prosperity Guardian','Ruta alternativa Cabo'],
      O: ['Reindustrialización portuaria UE','Diversificación logística'],
      D: ['Coste fletes','Emisiones extra','Vulnerabilidad navieras'],
      A: ['Ataques con misiles balísticos antibuque','Minas','Drones marítimos'],
    },
    pestel: {
      P:'Coalición ad-hoc EE.UU./UE; Yemen-Houthi.',
      E:'Fletes +200-400%, primas seguros marítimos.',
      S:'Encarecimiento bienes, presión inflación.',
      T:'Drones marítimos, balísticos antibuque.',
      A:'Más millas, más emisiones GEI.',
      L:'Derecho marítimo, zonas de exclusión.',
    },
    actores: {
      gobiernos:['EE.UU.','Reino Unido','UE','Egipto','Arabia Saudí','Yemen','Irán','China'],
      empresas:['Maersk','MSC','CMA CGM','Hapag-Lloyd','aseguradoras Lloyd\u2019s'],
      organismos:['ONU','OMI','Autoridad Canal Suez','EUNAVFOR Aspides'],
      armados:['Houthis','CENTCOM','Coalición Aspides'],
      sociedad:['Sindicatos marítimos','ONG ambientales'],
    },
    risks: [
      { name:'Cierre efectivo Bab el-Mandeb',    prob:0.5,  impact:0.85, speed:0.9, contain:0.4 },
      { name:'Daño a buque tanque grande',       prob:0.55, impact:0.7,  speed:0.95,contain:0.5 },
      { name:'Escalada Yemen continental',       prob:0.4,  impact:0.6,  speed:0.6, contain:0.5 },
      { name:'Crisis seguros marítimos',         prob:0.6,  impact:0.65, speed:0.7, contain:0.6 },
    ],
    scenarios: {
      base:        { title:'Ataques esporádicos, desvíos sostenidos', señales:['Convoyes coalición','Ataques semanales','Desvíos parciales'], indicadores:['Tráfico Suez','Fletes Shanghai-Rotterdam','Primas K&R'], impacto:{ agua:1, energia:3, alimentos:3, migracion:2, seguridad:3 } },
      escalada:    { title:'Hundimiento mayor, evacuación rutas', señales:['Tanker hundido','Cierre tránsito','Misiles a EE.UU.'], indicadores:['Brent','Seguro guerra','Cierre puertos'], impacto:{ agua:2, energia:5, alimentos:4, migracion:3, seguridad:4 } },
      ruptura:     { title:'Bloqueo total, choque Irán', señales:['Cierre Ormuz vinculado','Ataques Aramco','Movilización Golfo'], indicadores:['Brent >$130','Racionamiento UE','Crisis logística global'], impacto:{ agua:3, energia:5, alimentos:5, migracion:4, seguridad:5 } },
      desescalada: { title:'Cese hostilidades Yemen + acuerdo regional', señales:['Tregua Yemen','Levantamiento bloqueo','Retorno tráfico'], indicadores:['Tráfico Suez recupera','Fletes caen','Primas normalizan'], impacto:{ agua:1, energia:1, alimentos:1, migracion:1, seguridad:2 } },
    },
  },
  {
    id: 'istanbul',
    title: 'Canal de Estambul / Bósforo',
    region: 'Eurasia',
    category: 'chokepoint',
    intensity: 2,
    coords: { lat: 41.0, lng: 29.0 },
    summary: 'Proyecto canal paralelo TR + Convención de Montreux: cuello de botella crítico para grano y petróleo Mar Negro.',
    foda: {
      F:['Soberanía TR sobre estrechos','Acuerdo grano renovable'],
      O:['Hub logístico Trabzon-Estambul','Mediación TR'],
      D:['Riesgo accidente buques','Tensión Montreux'],
      A:['Sabotaje','Cierre por conflicto Mar Negro'],
    },
    pestel: {
      P:'Equilibrio TR–RU–OTAN.',
      E:'25% del comercio mundial de grano.',
      S:'Estambul: megaciudad y riesgo sísmico.',
      T:'Modernización flota mercante.',
      A:'Riesgo ambiental por densidad de tráfico.',
      L:'Convención de Montreux (1936).',
    },
    actores: {
      gobiernos:['Turquía','Rusia','Ucrania','UE','EE.UU.'],
      empresas:['BOTAŞ','Naftogaz','aseguradoras'],
      organismos:['ONU','OMI'],
      armados:['Marina TR','Flota Mar Negro RU'],
      sociedad:['ONG ambientales Estambul','Sindicatos marítimos'],
    },
    risks: [
      { name:'Suspensión tránsito por conflicto',   prob:0.25, impact:0.85, speed:0.9, contain:0.4 },
      { name:'Accidente grave buque tanque',        prob:0.3,  impact:0.7,  speed:0.95,contain:0.6 },
      { name:'Revisión Montreux por presión OTAN',  prob:0.2,  impact:0.6,  speed:0.3, contain:0.5 },
    ],
    scenarios: {
      base:        { title:'Tráfico normal con monitoreo TR', señales:['Acuerdo grano','Tránsito estable'], indicadores:['Buques/día','Tarifas paso'], impacto:{ agua:1, energia:2, alimentos:3, migracion:1, seguridad:2 } },
      escalada:    { title:'Restricciones por incidente naval RU/UA', señales:['Minas a la deriva','Cierre temporal'], indicadores:['Días cerrado','Cola buques'], impacto:{ agua:1, energia:3, alimentos:4, migracion:1, seguridad:3 } },
      ruptura:     { title:'Cierre indefinido, crisis grano', señales:['Conflicto Mar Negro abierto','Bloqueo Odesa'], indicadores:['Precio trigo CBOT','Crisis MENA/África'], impacto:{ agua:2, energia:4, alimentos:5, migracion:3, seguridad:4 } },
      desescalada: { title:'Acuerdo plurianual de tránsito y grano', señales:['Renovación acuerdo','Seguros estables'], indicadores:['Tráfico normaliza','Precio grano cae'], impacto:{ agua:1, energia:1, alimentos:1, migracion:1, seguridad:1 } },
    },
  },
  {
    id: 'mena-agua',
    title: 'MENA — Estrés hídrico estructural',
    region: 'MENA',
    category: 'agua',
    intensity: 4,
    coords: { lat: 30.0, lng: 38.0 },
    summary: 'Jordán, Eufrates–Tigris, Nilo, acuíferos fósiles agotándose. 12 de 17 países con mayor estrés hídrico del mundo están en MENA.',
    foda: {
      F:['Capital árabe para desalación','Solar abundante'],
      O:['Hidrógeno verde','Reutilización aguas grises'],
      D:['Subsidios distorsionan demanda','Pérdidas de red'],
      A:['Guerras del agua','Migración climática','Fallo cosechas'],
    },
    pestel: {
      P:'Disputas transfronterizas (GERD, Eufrates).',
      E:'Coste desalación, soberanía alimentaria.',
      S:'Éxodo rural, calor extremo.',
      T:'Desalación, drip irrigation, reúso.',
      A:'Sequías multianuales, salinización.',
      L:'Derecho internacional aguas compartidas débil.',
    },
    actores: {
      gobiernos:['Egipto','Etiopía','Sudán','Turquía','Irán','Irak','Siria','Arabia Saudí','Israel','Jordania'],
      empresas:['ACWA Power','Veolia','Suez','IDE Technologies'],
      organismos:['FAO','UN-Water','Banco Mundial','UNESCWA'],
      armados:['No estatales en Mesopotamia','milicias regionales'],
      sociedad:['Movimientos campesinos','jóvenes climáticos'],
    },
    risks: [
      { name:'Día cero capital MENA',                prob:0.4,  impact:0.85, speed:0.4, contain:0.5 },
      { name:'Conflicto agua transfronterizo',       prob:0.45, impact:0.8,  speed:0.5, contain:0.5 },
      { name:'Crisis alimentaria regional',          prob:0.6,  impact:0.8,  speed:0.4, contain:0.5 },
      { name:'Migración climática masiva',           prob:0.7,  impact:0.7,  speed:0.3, contain:0.4 },
    ],
    scenarios: {
      base:        { title:'Deterioro lento + inversión desalación', señales:['Megaproyectos desalación','Subsidios eficiencia'], indicadores:['Capacidad desal/cápita','Pérdidas red','Lluvias'], impacto:{ agua:5, energia:3, alimentos:4, migracion:3, seguridad:3 } },
      escalada:    { title:'Sequía multianual + choque GERD/Eufrates', señales:['Restricciones agua urbana','Cosechas malas','Tensión TR–IQ'], indicadores:['Caudales','Reservas presas','Precios trigo local'], impacto:{ agua:5, energia:3, alimentos:5, migracion:4, seguridad:4 } },
      ruptura:     { title:'Día cero capital + éxodo regional', señales:['Cortes agua urbana','Disturbios','Movilización ejército'], indicadores:['Días sin suministro','IDPs','Importaciones grano'], impacto:{ agua:5, energia:4, alimentos:5, migracion:5, seguridad:5 } },
      desescalada: { title:'Acuerdos cuenca + financiación verde', señales:['Tratados cuenca','Bonos climáticos','Cooperación tech'], indicadores:['Acuerdos firmados','Inversión $/año','Eficiencia uso'], impacto:{ agua:3, energia:2, alimentos:3, migracion:2, seguridad:2 } },
    },
  },
  {
    id: 'asia-agua',
    title: 'Asia del Sur — Glaciares e Indo',
    region: 'Asia del Sur',
    category: 'agua',
    intensity: 4,
    coords: { lat: 30.0, lng: 78.0 },
    summary: 'Retroceso de glaciares HKH alimenta Ganges, Indo, Brahmaputra. Tratado del Indo bajo presión IN–PK. Calor extremo y monzón errático.',
    foda: {
      F:['Tratado Indo (1960) aún vigente','Cooperación científica HKH'],
      O:['Sistemas alerta temprana','Riego eficiente','Reforestación'],
      D:['Sobreexplotación acuíferos','Contaminación industrial','Infra obsoleta'],
      A:['GLOF (desbordes glaciares)','Guerra IN–PK por agua','Inundaciones súbitas'],
    },
    pestel: {
      P:'India–Pakistán; China upstream.',
      E:'Agro 50% empleo regional.',
      S:'700M+ dependen de estos ríos.',
      T:'Sensores remotos, IA hidrológica.',
      A:'Pico de agua en HKH ~2050.',
      L:'Tratado Indo, revisión solicitada por IN.',
    },
    actores: {
      gobiernos:['India','Pakistán','China','Bangladés','Nepal','Bután'],
      empresas:['Hidroeléctricas IN/CN','agrotech'],
      organismos:['ICIMOD','IPCC','Banco Mundial','SAARC'],
      armados:['FFAA IN','FFAA PK'],
      sociedad:['Campesinos','urbanitas Delhi/Karachi','climáticos'],
    },
    risks: [
      { name:'Ruptura Tratado del Indo',            prob:0.3,  impact:0.85, speed:0.6, contain:0.4 },
      { name:'GLOF catastrófica',                   prob:0.45, impact:0.75, speed:0.95,contain:0.3 },
      { name:'Monzón fallido multianual',           prob:0.4,  impact:0.85, speed:0.3, contain:0.4 },
      { name:'Crisis hambruna Pakistán',            prob:0.5,  impact:0.8,  speed:0.4, contain:0.4 },
    ],
    scenarios: {
      base:        { title:'Estrés creciente, acuerdos parciales', señales:['Diálogo técnico IN–PK','Inversión riego'], indicadores:['Caudal Indo','Cosechas','Mortalidad calor'], impacto:{ agua:4, energia:3, alimentos:4, migracion:3, seguridad:3 } },
      escalada:    { title:'IN suspende Tratado, China presiona Brahmaputra', señales:['Notificación IN','Embalses CN','Maniobras militares'], indicadores:['Caudal anómalo','Cosechas PK','Movimientos tropas'], impacto:{ agua:5, energia:3, alimentos:5, migracion:4, seguridad:4 } },
      ruptura:     { title:'Conflicto agua + crisis alimentaria Pakistán', señales:['Choques fronterizos','Disturbios urbanos','Default PK'], indicadores:['Reservas grano PK','IDPs','Conflicto Cachemira'], impacto:{ agua:5, energia:4, alimentos:5, migracion:5, seguridad:5 } },
      desescalada: { title:'Tratado HKH ampliado + inversión clima', señales:['Cooperación HKH','Bonos catástrofe','Reforestación'], indicadores:['Acuerdos','Inversión $/año','Indicadores ambientales'], impacto:{ agua:2, energia:2, alimentos:2, migracion:1, seguridad:1 } },
    },
  },
  {
    id: 'stablecoins',
    title: 'Stablecoins / desinformación financiera',
    region: 'Global',
    category: 'ia',
    intensity: 3,
    coords: { lat: 40.7, lng: -74.0 },
    summary: 'Crecimiento de stablecoins USD-pegged como infraestructura paralela, riesgo de corrida + bots/IA amplificando narrativas de pánico.',
    foda: {
      F:['Liquidez 24/7','Inclusión cross-border'],
      O:['Regulación clara (MiCA, GENIUS Act)','Rieles instituciones'],
      D:['Concentración Tether/Circle','Opacidad reservas'],
      A:['Corrida + desinformación coordinada','Sanciones evadidas'],
    },
    pestel: {
      P:'EE.UU. vs UE vs CN — soberanía monetaria.',
      E:'>$200B en circulación, sistémicamente relevante.',
      S:'Adopción en países de moneda débil.',
      T:'IA generativa amplifica FUD; on-chain forensics.',
      A:'Huella energética (validadores).',
      L:'MiCA UE, GENIUS Act US, FATF.',
    },
    actores: {
      gobiernos:['EE.UU. (OCC/SEC)','UE (ESMA)','China','Singapur','Emiratos'],
      empresas:['Tether','Circle','PayPal','Visa','BlackRock'],
      organismos:['FSB','FATF','BIS','IMF'],
      armados:['Ninguno (riesgo ciber)','OFAC'],
      sociedad:['Cripto-Twitter','medios financieros','DAOs'],
    },
    risks: [
      { name:'Corrida USDT/USDC',                   prob:0.2,  impact:0.9,  speed:0.95,contain:0.4 },
      { name:'Campaña desinformación coordinada',   prob:0.7,  impact:0.6,  speed:0.9, contain:0.5 },
      { name:'Sanción a emisor major',              prob:0.25, impact:0.75, speed:0.7, contain:0.5 },
      { name:'Hackeo masivo bridge',                prob:0.6,  impact:0.55, speed:0.95,contain:0.6 },
    ],
    scenarios: {
      base:        { title:'Crecimiento regulado, dominio USD', señales:['MiCA aplicada','Auditorías reservas','Custodia bancaria'], indicadores:['Capitalización','Volumen','Reservas T-bills'], impacto:{ agua:0, energia:1, alimentos:0, migracion:0, seguridad:2 } },
      escalada:    { title:'Crisis depeg + campaña FUD viral', señales:['Depeg <0.97','Tendencias X coordinadas','Retiros masivos'], indicadores:['Spread on/off','Volumen retiros','Menciones bots'], impacto:{ agua:0, energia:1, alimentos:1, migracion:1, seguridad:3 } },
      ruptura:     { title:'Colapso emisor mayor + contagio cripto/banca', señales:['Bancarrota emisor','Suspensión redenciones','Quiebra exchanges'], indicadores:['Capitalización','BTC drawdown','Bancos expuestos'], impacto:{ agua:0, energia:1, alimentos:1, migracion:2, seguridad:4 } },
      desescalada: { title:'Marco global armonizado + CBDC interoperables', señales:['Acuerdo FSB','Pilotos CBDC','Estándares reservas'], indicadores:['Adopción institucional','Reducción volatilidad'], impacto:{ agua:0, energia:1, alimentos:0, migracion:0, seguridad:1 } },
    },
  },
  {
    id: 'ia-narrativa',
    title: 'IA / Riesgo narrativo global',
    region: 'Global',
    category: 'ia',
    intensity: 4,
    coords: { lat: 37.4, lng: -122.0 },
    summary: 'IA generativa industrializa desinformación: deepfakes electorales, propaganda multilingüe, manipulación de mercados y emocionalización de conflictos.',
    foda: {
      F:['Detección IA mejora','Estándares C2PA','Watermarking'],
      O:['Regulación EU AI Act','Alfabetización mediática','OSINT asistida'],
      D:['Asimetría coste atacante/defensor','Plataformas reducen moderación'],
      A:['Deepfakes en elecciones','Erosión confianza institucional','Bots autónomos'],
    },
    pestel: {
      P:'Elecciones >70 países 2024-25 expuestas.',
      E:'Manipulación de mercados por IA.',
      S:'Polarización, desconfianza generalizada.',
      T:'GenAI multimodal, agentes autónomos.',
      A:'Consumo energético entrenamiento.',
      L:'EU AI Act, DSA, ley anti-deepfake EE.UU.',
    },
    actores: {
      gobiernos:['EE.UU.','UE','China','Reino Unido','India','Brasil'],
      empresas:['OpenAI','Anthropic','Google','Meta','xAI','ByteDance'],
      organismos:['UNESCO','OCDE','GPAI','UN AI Advisory Body'],
      armados:['Cibercomandos','operadores PsyOps','APTs'],
      sociedad:['Verificadores','academia','periodistas','OSINT'],
    },
    risks: [
      { name:'Deepfake decisivo en elección',        prob:0.7,  impact:0.85, speed:0.95,contain:0.4 },
      { name:'Bot-net IA manipulando mercados',      prob:0.5,  impact:0.7,  speed:0.9, contain:0.5 },
      { name:'Colapso confianza fuentes oficiales',  prob:0.65, impact:0.8,  speed:0.4, contain:0.4 },
      { name:'Incidente AGI / capacidad disruptiva', prob:0.15, impact:0.95, speed:0.5, contain:0.2 },
    ],
    scenarios: {
      base:        { title:'Regulación parcial, ataques continuos', señales:['EU AI Act vigente','Sellos C2PA','Detección mejora'], indicadores:['Volumen deepfakes','Tasa detección','Confianza encuestas'], impacto:{ agua:0, energia:2, alimentos:0, migracion:1, seguridad:4 } },
      escalada:    { title:'Crisis electoral por deepfake + manipulación masas', señales:['Deepfake líder','Bots virales','Choques calle'], indicadores:['Engagement bots','Disturbios','Banneos plataformas'], impacto:{ agua:0, energia:2, alimentos:0, migracion:1, seguridad:5 } },
      ruptura:     { title:'Cascada desinformación + incidente IA crítica', señales:['Manipulación bursátil masiva','Apagones info','Pánicos coord.'], indicadores:['Volatilidad VIX','Cortes plataformas','Movilización gobiernos'], impacto:{ agua:0, energia:3, alimentos:1, migracion:2, seguridad:5 } },
      desescalada: { title:'Estándar global C2PA + alfabetización masiva', señales:['Acuerdo G7+G20','Curriculum escolar','Watermarking obligatorio'], indicadores:['Adopción C2PA','Confianza recuperada','Reducción virales'], impacto:{ agua:0, energia:1, alimentos:0, migracion:0, seguridad:2 } },
    },
  },
];

export const SYSTEMA_NODES = [
  { id:'energy',   label:'Energía',      x:0.18, y:0.35, color:'#f59e0b' },
  { id:'food',     label:'Alimentos',    x:0.35, y:0.6,  color:'#84cc16' },
  { id:'water',    label:'Agua',         x:0.5,  y:0.3,  color:'#22d3ee' },
  { id:'trade',    label:'Comercio',     x:0.65, y:0.55, color:'#a78bfa' },
  { id:'data',     label:'Datos / Cables', x:0.8,  y:0.35, color:'#38bdf8' },
  { id:'migration',label:'Migración',    x:0.35, y:0.15, color:'#fb923c' },
  { id:'finance',  label:'Finanzas',     x:0.8,  y:0.7,  color:'#f472b6' },
  { id:'climate',  label:'Clima',        x:0.5,  y:0.85, color:'#34d399' },
];

export const SYSTEMA_LINKS = [
  ['energy','trade'],['energy','food'],['water','food'],['water','energy'],
  ['climate','water'],['climate','migration'],['climate','food'],
  ['trade','finance'],['data','finance'],['data','trade'],
  ['food','migration'],['energy','climate'],['trade','migration'],
  ['water','migration'],['finance','energy'],
];

export const BRIEF_DIARIO = [
  { tema:'defensa',   headline:'SIPRI: gasto militar mundial toca récord histórico', cuerpo:'El tablero entra en fase de rearme estructural: Europa acelera, Asia-Oceanía aumenta y el top 3 concentra más de la mitad del gasto mundial.' },
  { tema:'conflicto', headline:'Ucrania: presión sobre red eléctrica entra en fase invernal', cuerpo:'Drones rusos golpean subestaciones críticas. Apoyo aliado en revisión política tras elecciones. Sin cambio en línea de frente.' },
  { tema:'conflicto', headline:'Gaza: ventana negociadora se estrecha', cuerpo:'Qatar y Egipto mantienen canal abierto pero crece riesgo norte (Hezbollah) y golpes recíprocos Israel–Irán.' },
  { tema:'chokepoint',headline:'Bab el-Mandeb: tráfico Suez sigue 40% por debajo del baseline', cuerpo:'Fletes Shanghai–Rotterdam +180% YoY. Aseguradoras endurecen primas K&R.' },
  { tema:'agua',      headline:'Sahel: ciclo seco prolonga IPC fase 4 en Burkina', cuerpo:'IDPs superan 2.1M. Corredores humanitarios bajo ataque JNIM.' },
  { tema:'energia',   headline:'Europa: almacenamiento gas al 92%, LNG marginal vulnerable', cuerpo:'Choque MENA o frío severo aún pueden empujar TTF arriba de 60 EUR/MWh.' },
  { tema:'ia',        headline:'Deepfakes electorales: pico detección en última semana', cuerpo:'Plataformas reportan +60% take-downs vs trimestre previo. Auditorías C2PA aún voluntarias.' },
  { tema:'migracion', headline:'Mediterráneo central: rutas se reactivan con clima', cuerpo:'Llegadas a Lampedusa repuntan. Túnez–Italia y Libia–Italia siguen siendo corredores principales.' },
  { tema:'salud',     headline:'Mpox clado Ib: expansión sostenida en África central', cuerpo:'OMS mantiene PHEIC. Cobertura vacunal lejos de objetivo. Riesgo de saltos a Europa.' },
  { tema:'ddhh',      headline:'CIJ y CPI: cascada de decisiones técnicas en curso', cuerpo:'Casos Sudáfrica vs Israel y órdenes de arresto siguen tensionando alianzas occidentales.' },
];

export const KPIS = [
  { id:'milex',       label:'Gasto militar mundial', value:'$2.887T', trend:'+2.9%', tone:'orange', sub:'SIPRI 2025' },
  { id:'conflictos',  label:'Conflictos activos',   value:56, trend:'+3', tone:'red',   sub:'monitoreo OSINT' },
  { id:'agua',        label:'Estrés hídrico',       value:'4.0B', trend:'↑', tone:'cyan',  sub:'personas a 2025' },
  { id:'chokepoints', label:'Chokepoints en riesgo',value:7,  trend:'↑', tone:'amber', sub:'sobre 12 críticos' },
  { id:'energia',     label:'Brent referencia',     value:'$83', trend:'±', tone:'amber', sub:'volatilidad alta' },
  { id:'migracion',   label:'Desplazados forzados', value:'120M', trend:'↑', tone:'orange', sub:'ACNUR 2024' },
  { id:'ia',          label:'Deepfakes detectados', value:'+60%', trend:'↑', tone:'violet', sub:'trimestre' },
  { id:'salud',       label:'Emergencias PHEIC',    value:2,  trend:'=', tone:'green', sub:'mpox, polio' },
  { id:'ddhh',        label:'Países en alerta DDHH',value:34, trend:'↑', tone:'pink',  sub:'Freedom House' },
];

export const MILEX = {
  year: 2025,
  sourceName: 'SIPRI Military Expenditure Database / Press Release 2026',
  sourceUrl: 'https://www.sipri.org/media/press-release/2026/global-military-spending-rise-continues-european-and-asian-expenditures-surge',
  databaseUrl: 'https://www.sipri.org/databases/milex',
  global: [
    { label:'Gasto mundial', value:'$2.887T', note:'2,887 billones USD en 2025' },
    { label:'Crecimiento real', value:'+2.9%', note:'vs. 2024' },
    { label:'Carga sobre PIB', value:'2.5%', note:'máximo desde 2009' },
    { label:'Años de aumento', value:'11', note:'aumento consecutivo' },
  ],
  topThree: [
    { country:'Estados Unidos', spending:954, label:'$954B', note:'-7.5% interanual' },
    { country:'China', spending:336, label:'$336B', note:'+7.4% interanual' },
    { country:'Rusia', spending:190, label:'$190B', note:'+5.9% interanual' },
  ],
  concentration: { value:'$1.480T', share:'51%', note:'EE.UU. + China + Rusia' },
  regions: [
    { region:'Europa', spending:864, label:'$864B', growth:'+14%', tone:'red' },
    { region:'Asia y Oceanía', spending:681, label:'$681B', growth:'+8.1%', tone:'amber' },
    { region:'Oriente Medio', spending:218, label:'$218B', growth:'+0.1%', tone:'cyan' },
    { region:'África', spending:58.2, label:'$58.2B', growth:'+8.5%', tone:'orange' },
  ],
  analysis: [
    'El rearme ya no es un fenómeno aislado: funciona como una infraestructura del sistema-mundo que conecta industria, energía, minerales críticos, deuda pública y doctrina militar.',
    'La lectura GEOPÓLEM no es “más gasto equivale a más seguridad”; el punto crítico es dónde se acelera el gasto, qué capacidades se compran y qué señales cruzan el umbral de disuasión a escalada.',
    'Para 2026–2027, la variable decisiva será la capacidad industrial: munición, defensa aérea, drones, sensores, ciber, espacio y resiliencia energética.'
  ],
  watch: ['Compromisos OTAN sobre PIB', 'pedidos de defensa aérea', 'producción 155mm', 'contratos de drones', 'export controls dual-use', 'incidentes Báltico / Mar Negro / Taiwán'],
};

/* ========================================================================
   DOCTRINA GEOPÓLEM — Tripolaridad imperfecta con multipolaridad periférica
   Marco analítico permanente. Conectado a SENTINEL como capa de lectura.
   Vídeo largo + Short teaser referenciados para CTA/embed.
   ======================================================================== */
export const DOCTRINA = {
  id: 'tripolaridad-imperfecta',
  slug: 'tripolaridad-imperfecta',
  category: 'doctrina',
  tone: 'violet',
  eyebrow: 'Doctrina GEOPÓLEM',
  eyebrowEn: 'GEOPÓLEM Doctrine',
  title: 'Tripolaridad imperfecta',
  titleEn: 'Imperfect Tripolarity',
  subtitle: 'con multipolaridad periférica',
  subtitleEn: 'with peripheral multipolarity',
  summary: 'El mundo no es simplemente multipolar. GEOPÓLEM lo lee como una tripolaridad imperfecta con multipolaridad periférica: tres potencias estructuran el tablero, mientras el resto maniobra en sus márgenes.',
  summaryEn: 'The world is not simply multipolar. GEOPÓLEM reads it as an imperfect tripolarity with peripheral multipolarity: three powers structure the board while the rest maneuver at its margins.',
  // La pregunta analítica central de la doctrina
  question: 'La pregunta no es solo cuántos actores existen, sino quién estructura, quién maniobra y quién acelera.',
  questionEn: 'The question is not just how many actors exist, but who structures, who maneuvers, and who accelerates.',
  // Pilares del tablero. role: 'structure' | 'normative' | 'maneuver'
  pillars: [
    {
      id: 'eeuu',
      actor: 'Estados Unidos',
      actorEn: 'United States',
      role: 'structure',
      function: 'Estructura',
      functionEn: 'Structures',
      accent: '#22d3ee',
      domains: ['Alianzas', 'Finanzas', 'Poder militar', 'Sanciones', 'Arquitectura de mando'],
      domainsEn: ['Alliances', 'Finance', 'Military power', 'Sanctions', 'Command architecture'],
    },
    {
      id: 'china',
      actor: 'China',
      actorEn: 'China',
      role: 'structure',
      function: 'Estructura',
      functionEn: 'Structures',
      accent: '#ef4444',
      domains: ['Producción', 'Infraestructura', 'Deuda', 'Tecnología', 'Escala comercial'],
      domainsEn: ['Production', 'Infrastructure', 'Debt', 'Technology', 'Commercial scale'],
    },
    {
      id: 'rusia',
      actor: 'Rusia',
      actorEn: 'Russia',
      role: 'structure',
      function: 'Estructura',
      functionEn: 'Structures',
      accent: '#f59e0b',
      domains: ['Disrupción', 'Energía', 'Presión militar', 'Veto estratégico'],
      domainsEn: ['Disruption', 'Energy', 'Military pressure', 'Strategic veto'],
    },
    {
      id: 'ue',
      actor: 'Unión Europea',
      actorEn: 'European Union',
      role: 'normative',
      function: 'Potencia normativa',
      functionEn: 'Normative power',
      accent: '#a78bfa',
      domains: ['Regulación', 'Estándares', 'Poder normativo'],
      domainsEn: ['Regulation', 'Standards', 'Normative power'],
    },
    {
      id: 'sur-global',
      actor: 'Sur Global',
      actorEn: 'Global South',
      role: 'maneuver',
      function: 'Maniobra y arbitraje',
      functionEn: 'Maneuver & arbitrage',
      accent: '#10b981',
      domains: ['Maniobra', 'Arbitraje', 'Autonomía estratégica', 'Competencia entre potencias'],
      domainsEn: ['Maneuver', 'Arbitrage', 'Strategic autonomy', 'Power competition'],
    },
  ],
  // Ejes de lectura: quién estructura / maniobra / acelera
  axes: [
    { id:'structure', label:'Quién estructura', labelEn:'Who structures', desc:'EE.UU., China y Rusia fijan las reglas, los flujos y los umbrales del tablero.', descEn:'The US, China and Russia set the rules, flows and thresholds of the board.' },
    { id:'maneuver',  label:'Quién maniobra',   labelEn:'Who maneuvers',  desc:'La UE como potencia normativa y el Sur Global arbitran entre potencias para ganar autonomía.', descEn:'The EU as normative power and the Global South arbitrate between powers to gain autonomy.' },
    { id:'accelerate',label:'Quién acelera',    labelEn:'Who accelerates',desc:'La disrupción, la energía y la presión militar aceleran o congelan los ciclos de crisis.', descEn:'Disruption, energy and military pressure accelerate or freeze crisis cycles.' },
  ],
  // Conexión con el feed SENTINEL (no altera los datos, añade capa de lectura)
  sentinel: {
    label: 'Capa de lectura SENTINEL',
    labelEn: 'SENTINEL reading layer',
    note: 'Los eventos de conflicto de SENTINEL se leen con esta doctrina: quién estructura el incidente, quién lo aprovecha para maniobrar y quién lo acelera.',
    noteEn: 'SENTINEL conflict events are read through this doctrine: who structures the incident, who exploits it to maneuver, and who accelerates it.',
  },
  trilogy: {
    eyebrow: 'Trilogía doctrinal GEOPÓLEM',
    eyebrowEn: 'GEOPÓLEM doctrinal trilogy',
    title: 'Las tres claves del tablero',
    titleEn: 'The three keys to the board',
    status: 'Teaser público de lanzamiento',
    statusEn: 'Public launch teaser',
    summary: 'La serie explica la arquitectura que hace única la lectura GEOPÓLEM: tripolaridad imperfecta como sistema, silencio estratégico como conducta y Ventana de Overton como desplazamiento de lo aceptable.',
    summaryEn: 'The series explains the architecture behind GEOPÓLEM’s reading: imperfect tripolarity as system, strategic silence as conduct, and the Overton Window as the displacement of what becomes acceptable.',
    dataUrl: './data/tripolaridad/trilogia-doctrinal-geopolem.json',
    teaser: {
      id: '9esCDwyt58o',
      url: 'https://youtu.be/9esCDwyt58o',
      label: 'Ver teaser público',
      labelEn: 'Watch public teaser',
    },
    episodes: [
      { n: '01', title: 'Tripolaridad imperfecta', titleEn: 'Imperfect tripolarity', function: 'Sistema internacional', functionEn: 'International system', status: 'Teaser publicado' },
      { n: '02', title: 'Silencio estratégico', titleEn: 'Strategic silence', function: 'Conducta de los polos', functionEn: 'Conduct of the poles', status: 'Planificado' },
      { n: '03', title: 'Ventana de Overton', titleEn: 'Overton Window', function: 'Desplazamiento de legitimidad', functionEn: 'Legitimacy shift', status: 'Planificado' },
    ],
  },
  videos: {
    long:  { id:'ii_PIdlupZE', url:'https://www.youtube.com/watch?v=ii_PIdlupZE', label:'Análisis completo', labelEn:'Full analysis' },
    short: { id:'tLni47YWTDw', url:'https://www.youtube.com/watch?v=tLni47YWTDw', label:'Short · teaser', labelEn:'Short · teaser' },
  },
  tags: ['tripolaridad', 'multipolaridad', 'sistema-mundo', 'EE.UU.', 'China', 'Rusia', 'UE', 'Sur Global', 'doctrina'],
  close: 'GEOPÓLEM. Bienvenidos al tablero.',
};

/* ========================================================================
   SENTINEL · Brief semanal de inflexiones conflicto-ambiente
   Capa que cruza el feed SENTINEL/GDELT con NASA EONET, USGS y fuentes
   institucionales. Acoples confirmados vs. en observación.
   Fuente consumible: ./data/sentinel/weekly-brief.json
   IMPORTANTE: correlación temporal no implica causalidad.
   ======================================================================== */
export const SENTINEL_BRIEF = {
  "id": "sentinel_weekly_brief_2026-11-23_2026-11-29",
  "eyebrow": "SENTINEL",
  "title": "GEOPÓLEM SENTINEL · Brief semanal de inflexiones conflicto-ambiente",
  "brief_title": "GEOPÓLEM SENTINEL · Brief semanal de inflexiones conflicto-ambiente",
  "main_status": "dos acoples confirmados (Ucrania: primera helada y guerra contra la red; Ormuz: ataques a petroleros y vertidos sin balance actualizado) y una señal en observación (Gaza: nuevo sistema de lluvias); sin causalidad forzada",
  "generated_at": "2026-11-30T07:50:00+01:00",
  "published_at": "2026-11-30T07:50:00+01:00",
  "window": "EDICIÓN DEL 30 DE NOVIEMBRE 2026 · DATOS DEL 23 AL 29 NOV",
  "window_label": "EDICIÓN DEL 30 DE NOVIEMBRE 2026 · DATOS DEL 23 AL 29 NOV",
  "week_window": {
    "local": {
      "start": "2026-11-23T00:00:00+01:00",
      "end": "2026-11-29T23:59:59+01:00",
      "timezone": "Europe/Luxembourg"
    },
    "utc": {
      "start": "2026-11-22T23:00:00Z",
      "end": "2026-11-29T22:59:59Z"
    }
  },
  "summary": [
    "Ucrania: la primera helada de la temporada (28 nov) coincidió con cortes eléctricos programados por horas en todo el país tras nuevos ataques rusos contra subestaciones.",
    "Ucrania ya había suspendido sus exportaciones de electricidad, y la central de Zaporiyia perdió su suministro externo por 17.ª vez este año.",
    "Ormuz: el UKMTO registró 10 incidentes en una semana, con «impacto ambiental desconocido»; el último recuento de Greenpeace y Kpler (más de 609 manchas) cierra el 19 de noviembre.",
    "Gaza (en observación): un nuevo sistema de lluvias llega con unos 1.000 lugares en riesgo de inundación y solo 162 de 356 sitios preparados, según OCHA.",
    "Se revisaron 38 eventos del feed SENTINEL, 33 titulares de 4 instantáneas semanales, 43 eventos NASA EONET y 84 sismos M4,5+ de USGS (8 de M5,5+); el hundimiento de la Merkury en Bengasi y el sismo de Kamchatka quedan en vigilancia sin acople ambiental confirmado."
  ],
  "method_note": "Se cruzaron el feed SENTINEL/GDELT de GEOPÓLEM (instantánea actual y 4 instantáneas de la semana), NASA EONET, USGS y GDACS con fuentes institucionales y periodísticas verificables (UKMTO/JMIC, Greenpeace/Kpler, ACLED, OCHA, UN News, Reuters, AP, Al Jazeera, Kyiv Independent, bne IntelliNews, EMSC). La selección prioriza impacto geopolítico, refugio, rutas marítimas, energía y capacidad estatal. Donde la evidencia no sostiene causalidad o daño medido, se etiqueta como observación.",
  "caveat": "Se descartó la cifra de «más de 800.000 personas sin luz» (Lviv 523.000, Rivne 280.000) difundida el 28 de noviembre porque reproduce exactamente las cifras de un ataque del 28 de noviembre de 2024. Las reclamaciones de la CGRI sobre minas no están verificadas. El recuento de Greenpeace/Kpler cierra el 19 de noviembre (ventana anterior) y se usa como línea de base. El impacto de la lluvia del 28–29 de noviembre en Gaza no tiene aún balance verificado. La temperatura procede de previsiones de Ukrhydrometcentre citadas por bne IntelliNews. Correlación no implica causalidad.",
  "source_urls": {
    "sentinel_feed": "https://mdiaznaranjo-a11y.github.io/geopolem-public-site/data/sentinel/conflict-events.json",
    "nasa_eonet_window": "https://eonet.gsfc.nasa.gov/api/v3/events?start=2026-11-22&end=2026-11-30&status=all",
    "nasa_eonet_open": "https://eonet.gsfc.nasa.gov/api/v3/events?days=7&status=open",
    "usgs_m45": "https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&starttime=2026-11-22T23:00:00&endtime=2026-11-29T22:59:59&minmagnitude=4.5&orderby=magnitude",
    "bne_yahoo_first_freeze": "https://www.yahoo.com/news/world/articles/russia-targets-ukraines-substations-first-173626107.html",
    "kyivindependent_exports_halted": "https://kyivindependent.com/ukraine-stops-electricity-exports-as-russian-attacks-strain-power-grid/",
    "un_news_security_council_energy": "https://news.un.org/en/story/2026/11/1168859",
    "ap_zelenskyy_grid_warning": "https://apnews.com/article/russia-ukraine-war-zelenskyy-power-122f7f187eea20d4d2b659692b4c4f1e",
    "reuters_outages_five_regions": "https://www.reuters.com/world/europe/russian-attack-damages-ukraines-energy-gas-sites-cuts-power-five-regions-2026-11-25/",
    "aljazeera_znpp_external_power": "https://www.aljazeera.com/news/2026/11/25/russian-strikes-on-ukraine-cause-power-outages-in-five-regions",
    "acled_winter_strikes": "https://acleddata.com/expert-comment/russia-pushes-winter-strikes-west-ukraines-power-grid-comes-under-sustained-attack",
    "ukmto_jmic_update_117": "https://www.ukmto.org/-/media/ukmto/products/jmic_advisory_update_117_26-nov.pdf",
    "ukmto_jmic_update_118": "https://www.ukmto.org/-/media/ukmto/products/jmic_advisory_update_118_29-nov.pdf?rev=9e8df312c250498094ab3a215c73afdb",
    "ukmto_vra_overview_27nov": "https://www.ukmto.org/-/media/ukmto/products/20261127-ukmto_vra_overview_u.pdf?rev=e205c7ed9f124a9fb9c4f087feb9c2a8",
    "ukmto_warning_223": "https://www.ukmto.org/-/media/ukmto/products/20261125-ukmto_warning_223-26.pdf",
    "reuters_irgc_mines_25nov": "https://www.reuters.com/world/iran-says-ships-hit-mines-hormuz-warns-vessels-coordinate-passage-2026-11-25/",
    "greenpeace_hormuz_map": "https://maps.greenpeace.org/maps/gpde/hormuz-strait-2026/",
    "ahram_greenpeace_609": "https://english.ahram.org.eg/News/582914.aspx",
    "npr_oil_slicks_24nov": "https://www.npr.org/2026/11/24/nx-s1-6051361/oil-slicks-in-the-strait-of-hormuz-are-harming-the-environment",
    "thenational_rak_beaches": "https://www.thenationalnews.com/news/uae/2026/11/27/ras-al-khaimah-reopens-all-hotel-beaches-after-oil-spill/",
    "aljazeera_gaza_1000_sites": "https://www.aljazeera.com/news/2026/11/25/winter-rains-threaten-1000-gaza-shelter-sites-councils-warn",
    "anadolu_tribune_gaza_civil_defence": "https://tribune.com.pk/story/2642789/gaza-weather-system-threatens-13m-palestinians-with-humanitarian-disaster",
    "gazaherald_alert_29nov": "https://gazaherald.com/2026/11/29/gaza-herald-flood-fears-mount-as-rain-hits-displaced-families-in-gaza/",
    "ocha_sitrep_18nov": "https://www.ochaopt.org/content/humanitarian-situation-report-18-november-2026",
    "reliefweb_icrc_winter": "https://reliefweb.int/report/occupied-palestinian-territory/gaza-working-alongside-communities-prepare-winter-rains",
    "reuters_benghazi_merkury": "https://www.reuters.com/world/middle-east/libyas-eastern-government-suspects-drone-attack-caused-explosion-russian-ship-2026-11-22/",
    "diplomacyandlaw_merkury_env": "https://www.diplomacyandlaw.com/post/merkury-ship",
    "emsc_kamchatka_m67": "https://emsc-csem.org/Earthquake_information/earthquake.php?id=2096644"
  },
  "data_scan_counts": {
    "sentinel_events_reviewed": 38,
    "sentinel_feed_status": "operativo: 38 eventos en la instantánea del 2026-11-28 (7 alta, 7 media); 33 titulares únicos alta/media en 4 instantáneas de la semana",
    "nasa_events_in_window": 43,
    "nasa_open_events": 4,
    "nasa_closed_events": 39,
    "usgs_m45_plus": 84,
    "usgs_m55_plus": 8,
    "total_candidates": 10,
    "selected_confirmed_couplings": 2,
    "selected_watch_signals": 1
  },
  "stats": [
    {
      "label": "SentinelEvents",
      "value": 38
    },
    {
      "label": "NasaEventsInWindow",
      "value": 43
    },
    {
      "label": "UsgsM55Plus",
      "value": 8
    },
    {
      "label": "ConfirmedCouplings",
      "value": 2
    },
    {
      "label": "WatchSignals",
      "value": 1
    }
  ],
  "total_candidates": 10,
  "selected_inflection_points": [
    {
      "id": "ukraine-grid-first-freeze",
      "rank": 1,
      "status": "confirmado",
      "status_en": "confirmed",
      "priority": "Alta",
      "priorityEn": "High",
      "accent": "#EF4444",
      "location": "Ucrania (Kiev, Dnipropetrovsk, Járkov, Jersón, Zaporiyia, Kirovohrad, Sumy y el oeste del país)",
      "lat": 50.45,
      "lon": 30.52,
      "headline": "Ucrania: la primera helada llega con la red eléctrica bajo ataque",
      "headlineEn": "Ukraine: the first freeze arrives with the power grid under attack",
      "conflict_event": "Campaña rusa contra subestaciones y redes de distribución. Las ofensivas del 24–25, 26–27 y 28 de noviembre dejaron cortes en varias regiones; Zelenski había advertido el 26 de un gran ataque inminente. El Consejo de Seguridad trató el 23 de noviembre los ataques de invierno contra la red y el transporte marítimo en el mar Negro.",
      "conflictEventEn": "Russian campaign against substations and distribution networks. Strikes on 24–25, 26–27 and 28 November caused outages in several regions; Zelensky had warned on 26 November of an imminent major attack. The Security Council discussed winter attacks on the grid and Black Sea shipping on 23 November.",
      "environmental_event": "Primera ola de frío de la temporada: el 28 de noviembre las temperaturas quedaron bajo cero de día y de noche en casi todo el país (previsión de Ukrhydrometcentre de -3 °C a -8 °C de noche), por un anticiclón con aire ártico seco.",
      "environmentalEventEn": "First cold wave of the season: on 28 November temperatures stayed below zero day and night across almost the whole country (Ukrhydrometcentre forecast -3 °C to -8 °C at night), driven by an anticyclone with dry Arctic air.",
      "coupling_type": [
        "frío extremo",
        "red eléctrica",
        "calefacción y agua",
        "seguridad nuclear"
      ],
      "couplingTypeEn": [
        "extreme cold",
        "power grid",
        "heating and water",
        "nuclear safety"
      ],
      "why_it_matters": "Importa porque la llegada del frío convierte cada daño en la red en un problema de calefacción, agua y seguridad nuclear, y aumenta la presión sobre la población mientras siguen las negociaciones.",
      "fact": "Hecho: el 28 de noviembre, Ukrenergo aplicó cortes programados por horas a todas las categorías de consumidores, con cortes de emergencia en Zaporiyia y Dnipropetrovsk (bne IntelliNews). Ucrania suspendió la exportación de electricidad el 22 de noviembre y sus importaciones alcanzaron el nivel diario más alto desde junio (Kyiv Independent). La central de Zaporiyia, ocupada por Rusia, perdió el suministro externo por 17.ª vez este año y pasó a generadores diésel (Al Jazeera).",
      "coupling": "Dato de acople: el mismo día en que el país quedó bajo cero, Ucrania pasó a cortes por horas en todo el territorio. En Dnipro, residentes citados por bne IntelliNews hablaban de habitaciones a 12 °C tras cinco días de cortes. ACLED señala que los ataques contra la energía casi se duplicaron en el segundo semestre de 2026 y llegaron antes que en 2025.",
      "couplingEn": "Coupling datum: on the same day the country fell below zero, Ukraine moved to hourly cuts nationwide. In Dnipro, residents quoted by bne IntelliNews described rooms at 12 °C after five days of outages. ACLED notes strikes on energy nearly doubled in the second half of 2026 and came earlier than in 2025.",
      "implication": "Implicación estratégica (Evaluación): Moscú usa el invierno como multiplicador de presión sobre la población y la economía ucranianas. La dependencia de tres centrales nucleares, cuya energía pasa por subestaciones atacadas, convierte la red en un riesgo de seguridad nuclear, como advirtieron 38 reguladores nucleares el 16 de noviembre (bne IntelliNews).",
      "strategic_implication": "El frío convierte la red eléctrica en el frente decisivo del invierno.",
      "tripolar": "Lectura tripolar (Evaluación): EE. UU. media en las negociaciones y la presión sobre la red refuerza la posición negociadora rusa. La UE sostiene a Ucrania con importaciones eléctricas y financiación, aunque el último préstamo encuentra resistencias internas. China no interviene directamente. Hipótesis: si los cortes se prolongan con frío intenso, aumentarán la salida de población y la presión sobre Kiev para aceptar condiciones.",
      "confidence": "Alta en los cortes y el frío (fuentes oficiales ucranianas, Reuters, AP, ACLED); se descarta la cifra de «800.000 sin luz» del 28 nov por coincidir con datos de 2024",
      "sources": [
        {
          "label": "bne IntelliNews (vía Yahoo)",
          "url": "https://www.yahoo.com/news/world/articles/russia-targets-ukraines-substations-first-173626107.html"
        },
        {
          "label": "Kyiv Independent",
          "url": "https://kyivindependent.com/ukraine-stops-electricity-exports-as-russian-attacks-strain-power-grid/"
        },
        {
          "label": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/11/25/russian-strikes-on-ukraine-cause-power-outages-in-five-regions"
        },
        {
          "label": "Reuters",
          "url": "https://www.reuters.com/world/europe/russian-attack-damages-ukraines-energy-gas-sites-cuts-power-five-regions-2026-11-25/"
        },
        {
          "label": "AP",
          "url": "https://apnews.com/article/russia-ukraine-war-zelenskyy-power-122f7f187eea20d4d2b659692b4c4f1e"
        },
        {
          "label": "ACLED",
          "url": "https://acleddata.com/expert-comment/russia-pushes-winter-strikes-west-ukraines-power-grid-comes-under-sustained-attack"
        },
        {
          "label": "UN News, Consejo de Seguridad",
          "url": "https://news.un.org/en/story/2026/11/1168859"
        }
      ],
      "conflictEvent": "Campaña rusa contra subestaciones y redes de distribución. Las ofensivas del 24–25, 26–27 y 28 de noviembre dejaron cortes en varias regiones; Zelenski había advertido el 26 de un gran ataque inminente. El Consejo de Seguridad trató el 23 de noviembre los ataques de invierno contra la red y el transporte marítimo en el mar Negro.",
      "environmentalEvent": "Primera ola de frío de la temporada: el 28 de noviembre las temperaturas quedaron bajo cero de día y de noche en casi todo el país (previsión de Ukrhydrometcentre de -3 °C a -8 °C de noche), por un anticiclón con aire ártico seco.",
      "couplingType": [
        "frío extremo",
        "red eléctrica",
        "calefacción y agua",
        "seguridad nuclear"
      ]
    },
    {
      "id": "hormuz-tanker-war-oil-followup",
      "rank": 2,
      "status": "confirmado (ataques); impacto ambiental de los nuevos incidentes desconocido",
      "status_en": "confirmed (attacks); environmental impact of new incidents unknown",
      "priority": "Media-alta",
      "priorityEn": "Medium-high",
      "accent": "#F59E0B",
      "location": "Estrecho de Ormuz / Golfo de Omán / costa norte de EAU",
      "lat": 26.4,
      "lon": 56.5,
      "headline": "Ormuz: diez incidentes en una semana y un mar sin balance ambiental",
      "headlineEn": "Hormuz: ten incidents in a week and a sea without an environmental account",
      "conflict_event": "El UKMTO registró 10 incidentes en una semana (7 en el estrecho de Ormuz). El 22 de noviembre, tres petroleros fueron alcanzados en unos 17 minutos; el 25, otro petrolero a 18 millas al este de Khasab. El 26, un avión estadounidense inmovilizó al granelero PACIFIC ARCHER al aplicar el bloqueo. La CGRI afirma que varios petroleros chocaron con minas, sin confirmación independiente.",
      "conflictEventEn": "UKMTO recorded 10 incidents in one week (7 in the Strait of Hormuz). On 22 November three tankers were hit within about 17 minutes; on 25 November another tanker 18 nm east of Khasab. On 26 November a US aircraft disabled the bulk carrier PACIFIC ARCHER while enforcing the blockade. The IRGC claims several tankers hit mines, without independent confirmation.",
      "environmental_event": "Recuento acumulado de Greenpeace y Kpler: más de 609 posibles manchas y unos 21.000 km² de huella, con datos hasta el 19 de noviembre. Ras al Jaima reabrió sus playas hoteleras el 27 de noviembre; las de Umm al Quwain siguen cerradas.",
      "environmentalEventEn": "Greenpeace/Kpler cumulative count: more than 609 possible slicks and a footprint of about 21,000 km², with data to 19 November. Ras Al Khaimah reopened its hotel beaches on 27 November; Umm Al Quwain beaches remain closed.",
      "coupling_type": [
        "vertidos de petróleo",
        "ruta marítima crítica",
        "costas"
      ],
      "couplingTypeEn": [
        "oil spills",
        "critical sea lane",
        "coastlines"
      ],
      "why_it_matters": "Importa porque los ataques siguen a un ritmo de más de uno al día y los avisos oficiales repiten «impacto ambiental desconocido»: la contaminación se acumula sin un balance público actualizado.",
      "fact": "Hecho: según el JMIC, el «daño y el impacto ambiental son desconocidos» en los tres petroleros alcanzados el 22 de noviembre, y en el ataque del 25 «no hay informe de impacto ambiental» (UKMTO). Irán dijo el 25 de noviembre que dos petroleros chocaron con minas y se incendiaron (Reuters); no hay confirmación independiente.",
      "coupling": "Dato de acople: el último recuento de Greenpeace cierra el 19 de noviembre (más de 609 manchas). La nueva serie de ataques no tiene todavía un recuento independiente de vertidos. En la costa, Ras al Jaima y Sharjah dieron por contenido el vertido del superpetrolero Gem No 2, pero Umm al Quwain sigue sin playas (The National).",
      "couplingEn": "Coupling datum: Greenpeace's latest count closes on 19 November (over 609 slicks). The new wave of attacks has no independent spill count yet. Onshore, Ras Al Khaimah and Sharjah declared the Gem No 2 supertanker spill contained, but Umm Al Quwain still has no beaches open (The National).",
      "implication": "Implicación estratégica (Evaluación): el estrecho sigue abierto pero en guerra de desgaste. La falta de datos ambientales actualizados es en sí misma un riesgo: dificulta medir el daño, reclamar responsabilidades y planificar la limpieza.",
      "strategic_implication": "El daño ambiental se acumula sin contabilidad pública.",
      "tripolar": "Lectura tripolar (Evaluación): EE. UU. endurece el bloqueo (PACIFIC ARCHER); China y la India dependen del crudo que cruza el estrecho; Rusia se beneficia de precios altos. Los Estados del Golfo cargan con el coste costero. Hipótesis: la acumulación de daños costeros reforzará la demanda del Golfo de un mecanismo internacional de respuesta a vertidos.",
      "confidence": "Alta en los incidentes (UKMTO/JMIC); baja en los hundimientos o minas que reclama Irán; sin dato nuevo de vertidos en la ventana",
      "sources": [
        {
          "label": "UKMTO/JMIC, actualización 117",
          "url": "https://www.ukmto.org/-/media/ukmto/products/jmic_advisory_update_117_26-nov.pdf"
        },
        {
          "label": "UKMTO, aviso 223-26",
          "url": "https://www.ukmto.org/-/media/ukmto/products/20261125-ukmto_warning_223-26.pdf"
        },
        {
          "label": "UKMTO, resumen semanal 27 nov",
          "url": "https://www.ukmto.org/-/media/ukmto/products/20261127-ukmto_vra_overview_u.pdf?rev=e205c7ed9f124a9fb9c4f087feb9c2a8"
        },
        {
          "label": "UKMTO/JMIC, actualización 118",
          "url": "https://www.ukmto.org/-/media/ukmto/products/jmic_advisory_update_118_29-nov.pdf?rev=9e8df312c250498094ab3a215c73afdb"
        },
        {
          "label": "Reuters",
          "url": "https://www.reuters.com/world/iran-says-ships-hit-mines-hormuz-warns-vessels-coordinate-passage-2026-11-25/"
        },
        {
          "label": "Greenpeace, mapa de Ormuz",
          "url": "https://maps.greenpeace.org/maps/gpde/hormuz-strait-2026/"
        },
        {
          "label": "Ahram Online",
          "url": "https://english.ahram.org.eg/News/582914.aspx"
        },
        {
          "label": "The National",
          "url": "https://www.thenationalnews.com/news/uae/2026/11/27/ras-al-khaimah-reopens-all-hotel-beaches-after-oil-spill/"
        }
      ],
      "conflictEvent": "El UKMTO registró 10 incidentes en una semana (7 en el estrecho de Ormuz). El 22 de noviembre, tres petroleros fueron alcanzados en unos 17 minutos; el 25, otro petrolero a 18 millas al este de Khasab. El 26, un avión estadounidense inmovilizó al granelero PACIFIC ARCHER al aplicar el bloqueo. La CGRI afirma que varios petroleros chocaron con minas, sin confirmación independiente.",
      "environmentalEvent": "Recuento acumulado de Greenpeace y Kpler: más de 609 posibles manchas y unos 21.000 km² de huella, con datos hasta el 19 de noviembre. Ras al Jaima reabrió sus playas hoteleras el 27 de noviembre; las de Umm al Quwain siguen cerradas.",
      "couplingType": [
        "vertidos de petróleo",
        "ruta marítima crítica",
        "costas"
      ]
    },
    {
      "id": "gaza-second-winter-system-watch",
      "rank": 3,
      "status": "observación",
      "status_en": "watch",
      "priority": "Media",
      "priorityEn": "Medium",
      "accent": "#22D3EE",
      "location": "Gaza (Wadi Gaza, Al-Mughraqa, Az-Zahra, Deir al-Balah)",
      "lat": 31.42,
      "lon": 34.35,
      "headline": "Gaza: alerta por un nuevo sistema de lluvias sobre tiendas deterioradas",
      "headlineEn": "Gaza: alert over a new rain system hitting worn-out tents",
      "conflict_event": "Tregua frágil y restricciones a la entrada de material de refugio. El 25 de noviembre, la UE pidió a Israel reabrir todos los pasos para la ayuda (Al Jazeera).",
      "conflictEventEn": "Fragile truce and restrictions on entry of shelter materials. On 25 November the EU urged Israel to reopen all crossings for aid (Al Jazeera).",
      "environmental_event": "Un nuevo sistema de bajas presiones se acercaba a final de semana; el 29 de noviembre empezó a llover en zonas dispersas y la Oficina de Medios de Gaza elevó la alerta (Gaza Herald). Aún no hay un balance verificado de daños.",
      "environmentalEventEn": "A new low-pressure system was approaching at the end of the week; on 29 November rain began in scattered areas and the Gaza Media Office raised its alert (Gaza Herald). No verified damage count yet.",
      "coupling_type": [
        "lluvia e inundación",
        "refugio",
        "saneamiento"
      ],
      "couplingTypeEn": [
        "rain and flooding",
        "shelter",
        "sanitation"
      ],
      "why_it_matters": "Importa porque las alertas locales cifran en unos 1.000 los lugares en riesgo y en 200.000 las tiendas que deben sustituirse; si la lluvia repite el patrón del 6–8 de noviembre, el problema del refugio volverá al Consejo de Seguridad.",
      "fact": "Hecho: la Unión de Municipios de Gaza advirtió el 25 de noviembre que unos 1.000 lugares de acogida pueden inundarse y que unas 200.000 tiendas necesitan sustitución (Al Jazeera). La Defensa Civil advirtió el 27 de noviembre de que el 65% de la población vive en tiendas no aptas (Anadolu, vía Express Tribune).",
      "coupling": "Dato de acople: según OCHA, hasta el 18 de noviembre solo se había completado la preparación en 162 de los 356 lugares identificados como vulnerables a inundaciones.",
      "couplingEn": "Coupling datum: according to OCHA, by 18 November winter preparation had been completed at only 162 of 356 sites identified as flood-prone.",
      "implication": "Implicación estratégica (Evaluación): cada episodio de lluvia pone a prueba la capacidad del alto el fuego de entregar mejoras visibles. Se mantiene en observación hasta que haya un balance verificado.",
      "strategic_implication": "El invierno sigue siendo el indicador de la viabilidad de la tregua.",
      "tripolar": "Lectura tripolar (Evaluación): EE. UU. es garante del plan de paz; la UE presiona por la apertura de pasos; Rusia y China usan el caso en foros multilaterales.",
      "confidence": "Media (alertas de autoridades locales y OCHA; impacto de la nueva lluvia no verificado)",
      "sources": [
        {
          "label": "Al Jazeera, 1.000 lugares en riesgo",
          "url": "https://www.aljazeera.com/news/2026/11/25/winter-rains-threaten-1000-gaza-shelter-sites-councils-warn"
        },
        {
          "label": "Anadolu (Express Tribune)",
          "url": "https://tribune.com.pk/story/2642789/gaza-weather-system-threatens-13m-palestinians-with-humanitarian-disaster"
        },
        {
          "label": "Gaza Herald",
          "url": "https://gazaherald.com/2026/11/29/gaza-herald-flood-fears-mount-as-rain-hits-displaced-families-in-gaza/"
        },
        {
          "label": "OCHA, informe 18 nov",
          "url": "https://www.ochaopt.org/content/humanitarian-situation-report-18-november-2026"
        },
        {
          "label": "CICR (ReliefWeb)",
          "url": "https://reliefweb.int/report/occupied-palestinian-territory/gaza-working-alongside-communities-prepare-winter-rains"
        }
      ],
      "conflictEvent": "Tregua frágil y restricciones a la entrada de material de refugio. El 25 de noviembre, la UE pidió a Israel reabrir todos los pasos para la ayuda (Al Jazeera).",
      "environmentalEvent": "Un nuevo sistema de bajas presiones se acercaba a final de semana; el 29 de noviembre empezó a llover en zonas dispersas y la Oficina de Medios de Gaza elevó la alerta (Gaza Herald). Aún no hay un balance verificado de daños.",
      "couplingType": [
        "lluvia e inundación",
        "refugio",
        "saneamiento"
      ]
    }
  ],
  "points": [
    {
      "id": "ukraine-grid-first-freeze",
      "rank": 1,
      "status": "confirmado",
      "status_en": "confirmed",
      "priority": "Alta",
      "priorityEn": "High",
      "accent": "#EF4444",
      "location": "Ucrania (Kiev, Dnipropetrovsk, Járkov, Jersón, Zaporiyia, Kirovohrad, Sumy y el oeste del país)",
      "lat": 50.45,
      "lon": 30.52,
      "headline": "Ucrania: la primera helada llega con la red eléctrica bajo ataque",
      "headlineEn": "Ukraine: the first freeze arrives with the power grid under attack",
      "conflict_event": "Campaña rusa contra subestaciones y redes de distribución. Las ofensivas del 24–25, 26–27 y 28 de noviembre dejaron cortes en varias regiones; Zelenski había advertido el 26 de un gran ataque inminente. El Consejo de Seguridad trató el 23 de noviembre los ataques de invierno contra la red y el transporte marítimo en el mar Negro.",
      "conflictEventEn": "Russian campaign against substations and distribution networks. Strikes on 24–25, 26–27 and 28 November caused outages in several regions; Zelensky had warned on 26 November of an imminent major attack. The Security Council discussed winter attacks on the grid and Black Sea shipping on 23 November.",
      "environmental_event": "Primera ola de frío de la temporada: el 28 de noviembre las temperaturas quedaron bajo cero de día y de noche en casi todo el país (previsión de Ukrhydrometcentre de -3 °C a -8 °C de noche), por un anticiclón con aire ártico seco.",
      "environmentalEventEn": "First cold wave of the season: on 28 November temperatures stayed below zero day and night across almost the whole country (Ukrhydrometcentre forecast -3 °C to -8 °C at night), driven by an anticyclone with dry Arctic air.",
      "coupling_type": [
        "frío extremo",
        "red eléctrica",
        "calefacción y agua",
        "seguridad nuclear"
      ],
      "couplingTypeEn": [
        "extreme cold",
        "power grid",
        "heating and water",
        "nuclear safety"
      ],
      "why_it_matters": "Importa porque la llegada del frío convierte cada daño en la red en un problema de calefacción, agua y seguridad nuclear, y aumenta la presión sobre la población mientras siguen las negociaciones.",
      "fact": "Hecho: el 28 de noviembre, Ukrenergo aplicó cortes programados por horas a todas las categorías de consumidores, con cortes de emergencia en Zaporiyia y Dnipropetrovsk (bne IntelliNews). Ucrania suspendió la exportación de electricidad el 22 de noviembre y sus importaciones alcanzaron el nivel diario más alto desde junio (Kyiv Independent). La central de Zaporiyia, ocupada por Rusia, perdió el suministro externo por 17.ª vez este año y pasó a generadores diésel (Al Jazeera).",
      "coupling": "Dato de acople: el mismo día en que el país quedó bajo cero, Ucrania pasó a cortes por horas en todo el territorio. En Dnipro, residentes citados por bne IntelliNews hablaban de habitaciones a 12 °C tras cinco días de cortes. ACLED señala que los ataques contra la energía casi se duplicaron en el segundo semestre de 2026 y llegaron antes que en 2025.",
      "couplingEn": "Coupling datum: on the same day the country fell below zero, Ukraine moved to hourly cuts nationwide. In Dnipro, residents quoted by bne IntelliNews described rooms at 12 °C after five days of outages. ACLED notes strikes on energy nearly doubled in the second half of 2026 and came earlier than in 2025.",
      "implication": "Implicación estratégica (Evaluación): Moscú usa el invierno como multiplicador de presión sobre la población y la economía ucranianas. La dependencia de tres centrales nucleares, cuya energía pasa por subestaciones atacadas, convierte la red en un riesgo de seguridad nuclear, como advirtieron 38 reguladores nucleares el 16 de noviembre (bne IntelliNews).",
      "strategic_implication": "El frío convierte la red eléctrica en el frente decisivo del invierno.",
      "tripolar": "Lectura tripolar (Evaluación): EE. UU. media en las negociaciones y la presión sobre la red refuerza la posición negociadora rusa. La UE sostiene a Ucrania con importaciones eléctricas y financiación, aunque el último préstamo encuentra resistencias internas. China no interviene directamente. Hipótesis: si los cortes se prolongan con frío intenso, aumentarán la salida de población y la presión sobre Kiev para aceptar condiciones.",
      "confidence": "Alta en los cortes y el frío (fuentes oficiales ucranianas, Reuters, AP, ACLED); se descarta la cifra de «800.000 sin luz» del 28 nov por coincidir con datos de 2024",
      "sources": [
        {
          "label": "bne IntelliNews (vía Yahoo)",
          "url": "https://www.yahoo.com/news/world/articles/russia-targets-ukraines-substations-first-173626107.html"
        },
        {
          "label": "Kyiv Independent",
          "url": "https://kyivindependent.com/ukraine-stops-electricity-exports-as-russian-attacks-strain-power-grid/"
        },
        {
          "label": "Al Jazeera",
          "url": "https://www.aljazeera.com/news/2026/11/25/russian-strikes-on-ukraine-cause-power-outages-in-five-regions"
        },
        {
          "label": "Reuters",
          "url": "https://www.reuters.com/world/europe/russian-attack-damages-ukraines-energy-gas-sites-cuts-power-five-regions-2026-11-25/"
        },
        {
          "label": "AP",
          "url": "https://apnews.com/article/russia-ukraine-war-zelenskyy-power-122f7f187eea20d4d2b659692b4c4f1e"
        },
        {
          "label": "ACLED",
          "url": "https://acleddata.com/expert-comment/russia-pushes-winter-strikes-west-ukraines-power-grid-comes-under-sustained-attack"
        },
        {
          "label": "UN News, Consejo de Seguridad",
          "url": "https://news.un.org/en/story/2026/11/1168859"
        }
      ],
      "conflictEvent": "Campaña rusa contra subestaciones y redes de distribución. Las ofensivas del 24–25, 26–27 y 28 de noviembre dejaron cortes en varias regiones; Zelenski había advertido el 26 de un gran ataque inminente. El Consejo de Seguridad trató el 23 de noviembre los ataques de invierno contra la red y el transporte marítimo en el mar Negro.",
      "environmentalEvent": "Primera ola de frío de la temporada: el 28 de noviembre las temperaturas quedaron bajo cero de día y de noche en casi todo el país (previsión de Ukrhydrometcentre de -3 °C a -8 °C de noche), por un anticiclón con aire ártico seco.",
      "couplingType": [
        "frío extremo",
        "red eléctrica",
        "calefacción y agua",
        "seguridad nuclear"
      ]
    },
    {
      "id": "hormuz-tanker-war-oil-followup",
      "rank": 2,
      "status": "confirmado (ataques); impacto ambiental de los nuevos incidentes desconocido",
      "status_en": "confirmed (attacks); environmental impact of new incidents unknown",
      "priority": "Media-alta",
      "priorityEn": "Medium-high",
      "accent": "#F59E0B",
      "location": "Estrecho de Ormuz / Golfo de Omán / costa norte de EAU",
      "lat": 26.4,
      "lon": 56.5,
      "headline": "Ormuz: diez incidentes en una semana y un mar sin balance ambiental",
      "headlineEn": "Hormuz: ten incidents in a week and a sea without an environmental account",
      "conflict_event": "El UKMTO registró 10 incidentes en una semana (7 en el estrecho de Ormuz). El 22 de noviembre, tres petroleros fueron alcanzados en unos 17 minutos; el 25, otro petrolero a 18 millas al este de Khasab. El 26, un avión estadounidense inmovilizó al granelero PACIFIC ARCHER al aplicar el bloqueo. La CGRI afirma que varios petroleros chocaron con minas, sin confirmación independiente.",
      "conflictEventEn": "UKMTO recorded 10 incidents in one week (7 in the Strait of Hormuz). On 22 November three tankers were hit within about 17 minutes; on 25 November another tanker 18 nm east of Khasab. On 26 November a US aircraft disabled the bulk carrier PACIFIC ARCHER while enforcing the blockade. The IRGC claims several tankers hit mines, without independent confirmation.",
      "environmental_event": "Recuento acumulado de Greenpeace y Kpler: más de 609 posibles manchas y unos 21.000 km² de huella, con datos hasta el 19 de noviembre. Ras al Jaima reabrió sus playas hoteleras el 27 de noviembre; las de Umm al Quwain siguen cerradas.",
      "environmentalEventEn": "Greenpeace/Kpler cumulative count: more than 609 possible slicks and a footprint of about 21,000 km², with data to 19 November. Ras Al Khaimah reopened its hotel beaches on 27 November; Umm Al Quwain beaches remain closed.",
      "coupling_type": [
        "vertidos de petróleo",
        "ruta marítima crítica",
        "costas"
      ],
      "couplingTypeEn": [
        "oil spills",
        "critical sea lane",
        "coastlines"
      ],
      "why_it_matters": "Importa porque los ataques siguen a un ritmo de más de uno al día y los avisos oficiales repiten «impacto ambiental desconocido»: la contaminación se acumula sin un balance público actualizado.",
      "fact": "Hecho: según el JMIC, el «daño y el impacto ambiental son desconocidos» en los tres petroleros alcanzados el 22 de noviembre, y en el ataque del 25 «no hay informe de impacto ambiental» (UKMTO). Irán dijo el 25 de noviembre que dos petroleros chocaron con minas y se incendiaron (Reuters); no hay confirmación independiente.",
      "coupling": "Dato de acople: el último recuento de Greenpeace cierra el 19 de noviembre (más de 609 manchas). La nueva serie de ataques no tiene todavía un recuento independiente de vertidos. En la costa, Ras al Jaima y Sharjah dieron por contenido el vertido del superpetrolero Gem No 2, pero Umm al Quwain sigue sin playas (The National).",
      "couplingEn": "Coupling datum: Greenpeace's latest count closes on 19 November (over 609 slicks). The new wave of attacks has no independent spill count yet. Onshore, Ras Al Khaimah and Sharjah declared the Gem No 2 supertanker spill contained, but Umm Al Quwain still has no beaches open (The National).",
      "implication": "Implicación estratégica (Evaluación): el estrecho sigue abierto pero en guerra de desgaste. La falta de datos ambientales actualizados es en sí misma un riesgo: dificulta medir el daño, reclamar responsabilidades y planificar la limpieza.",
      "strategic_implication": "El daño ambiental se acumula sin contabilidad pública.",
      "tripolar": "Lectura tripolar (Evaluación): EE. UU. endurece el bloqueo (PACIFIC ARCHER); China y la India dependen del crudo que cruza el estrecho; Rusia se beneficia de precios altos. Los Estados del Golfo cargan con el coste costero. Hipótesis: la acumulación de daños costeros reforzará la demanda del Golfo de un mecanismo internacional de respuesta a vertidos.",
      "confidence": "Alta en los incidentes (UKMTO/JMIC); baja en los hundimientos o minas que reclama Irán; sin dato nuevo de vertidos en la ventana",
      "sources": [
        {
          "label": "UKMTO/JMIC, actualización 117",
          "url": "https://www.ukmto.org/-/media/ukmto/products/jmic_advisory_update_117_26-nov.pdf"
        },
        {
          "label": "UKMTO, aviso 223-26",
          "url": "https://www.ukmto.org/-/media/ukmto/products/20261125-ukmto_warning_223-26.pdf"
        },
        {
          "label": "UKMTO, resumen semanal 27 nov",
          "url": "https://www.ukmto.org/-/media/ukmto/products/20261127-ukmto_vra_overview_u.pdf?rev=e205c7ed9f124a9fb9c4f087feb9c2a8"
        },
        {
          "label": "UKMTO/JMIC, actualización 118",
          "url": "https://www.ukmto.org/-/media/ukmto/products/jmic_advisory_update_118_29-nov.pdf?rev=9e8df312c250498094ab3a215c73afdb"
        },
        {
          "label": "Reuters",
          "url": "https://www.reuters.com/world/iran-says-ships-hit-mines-hormuz-warns-vessels-coordinate-passage-2026-11-25/"
        },
        {
          "label": "Greenpeace, mapa de Ormuz",
          "url": "https://maps.greenpeace.org/maps/gpde/hormuz-strait-2026/"
        },
        {
          "label": "Ahram Online",
          "url": "https://english.ahram.org.eg/News/582914.aspx"
        },
        {
          "label": "The National",
          "url": "https://www.thenationalnews.com/news/uae/2026/11/27/ras-al-khaimah-reopens-all-hotel-beaches-after-oil-spill/"
        }
      ],
      "conflictEvent": "El UKMTO registró 10 incidentes en una semana (7 en el estrecho de Ormuz). El 22 de noviembre, tres petroleros fueron alcanzados en unos 17 minutos; el 25, otro petrolero a 18 millas al este de Khasab. El 26, un avión estadounidense inmovilizó al granelero PACIFIC ARCHER al aplicar el bloqueo. La CGRI afirma que varios petroleros chocaron con minas, sin confirmación independiente.",
      "environmentalEvent": "Recuento acumulado de Greenpeace y Kpler: más de 609 posibles manchas y unos 21.000 km² de huella, con datos hasta el 19 de noviembre. Ras al Jaima reabrió sus playas hoteleras el 27 de noviembre; las de Umm al Quwain siguen cerradas.",
      "couplingType": [
        "vertidos de petróleo",
        "ruta marítima crítica",
        "costas"
      ]
    },
    {
      "id": "gaza-second-winter-system-watch",
      "rank": 3,
      "status": "observación",
      "status_en": "watch",
      "priority": "Media",
      "priorityEn": "Medium",
      "accent": "#22D3EE",
      "location": "Gaza (Wadi Gaza, Al-Mughraqa, Az-Zahra, Deir al-Balah)",
      "lat": 31.42,
      "lon": 34.35,
      "headline": "Gaza: alerta por un nuevo sistema de lluvias sobre tiendas deterioradas",
      "headlineEn": "Gaza: alert over a new rain system hitting worn-out tents",
      "conflict_event": "Tregua frágil y restricciones a la entrada de material de refugio. El 25 de noviembre, la UE pidió a Israel reabrir todos los pasos para la ayuda (Al Jazeera).",
      "conflictEventEn": "Fragile truce and restrictions on entry of shelter materials. On 25 November the EU urged Israel to reopen all crossings for aid (Al Jazeera).",
      "environmental_event": "Un nuevo sistema de bajas presiones se acercaba a final de semana; el 29 de noviembre empezó a llover en zonas dispersas y la Oficina de Medios de Gaza elevó la alerta (Gaza Herald). Aún no hay un balance verificado de daños.",
      "environmentalEventEn": "A new low-pressure system was approaching at the end of the week; on 29 November rain began in scattered areas and the Gaza Media Office raised its alert (Gaza Herald). No verified damage count yet.",
      "coupling_type": [
        "lluvia e inundación",
        "refugio",
        "saneamiento"
      ],
      "couplingTypeEn": [
        "rain and flooding",
        "shelter",
        "sanitation"
      ],
      "why_it_matters": "Importa porque las alertas locales cifran en unos 1.000 los lugares en riesgo y en 200.000 las tiendas que deben sustituirse; si la lluvia repite el patrón del 6–8 de noviembre, el problema del refugio volverá al Consejo de Seguridad.",
      "fact": "Hecho: la Unión de Municipios de Gaza advirtió el 25 de noviembre que unos 1.000 lugares de acogida pueden inundarse y que unas 200.000 tiendas necesitan sustitución (Al Jazeera). La Defensa Civil advirtió el 27 de noviembre de que el 65% de la población vive en tiendas no aptas (Anadolu, vía Express Tribune).",
      "coupling": "Dato de acople: según OCHA, hasta el 18 de noviembre solo se había completado la preparación en 162 de los 356 lugares identificados como vulnerables a inundaciones.",
      "couplingEn": "Coupling datum: according to OCHA, by 18 November winter preparation had been completed at only 162 of 356 sites identified as flood-prone.",
      "implication": "Implicación estratégica (Evaluación): cada episodio de lluvia pone a prueba la capacidad del alto el fuego de entregar mejoras visibles. Se mantiene en observación hasta que haya un balance verificado.",
      "strategic_implication": "El invierno sigue siendo el indicador de la viabilidad de la tregua.",
      "tripolar": "Lectura tripolar (Evaluación): EE. UU. es garante del plan de paz; la UE presiona por la apertura de pasos; Rusia y China usan el caso en foros multilaterales.",
      "confidence": "Media (alertas de autoridades locales y OCHA; impacto de la nueva lluvia no verificado)",
      "sources": [
        {
          "label": "Al Jazeera, 1.000 lugares en riesgo",
          "url": "https://www.aljazeera.com/news/2026/11/25/winter-rains-threaten-1000-gaza-shelter-sites-councils-warn"
        },
        {
          "label": "Anadolu (Express Tribune)",
          "url": "https://tribune.com.pk/story/2642789/gaza-weather-system-threatens-13m-palestinians-with-humanitarian-disaster"
        },
        {
          "label": "Gaza Herald",
          "url": "https://gazaherald.com/2026/11/29/gaza-herald-flood-fears-mount-as-rain-hits-displaced-families-in-gaza/"
        },
        {
          "label": "OCHA, informe 18 nov",
          "url": "https://www.ochaopt.org/content/humanitarian-situation-report-18-november-2026"
        },
        {
          "label": "CICR (ReliefWeb)",
          "url": "https://reliefweb.int/report/occupied-palestinian-territory/gaza-working-alongside-communities-prepare-winter-rains"
        }
      ],
      "conflictEvent": "Tregua frágil y restricciones a la entrada de material de refugio. El 25 de noviembre, la UE pidió a Israel reabrir todos los pasos para la ayuda (Al Jazeera).",
      "environmentalEvent": "Un nuevo sistema de bajas presiones se acercaba a final de semana; el 29 de noviembre empezó a llover en zonas dispersas y la Oficina de Medios de Gaza elevó la alerta (Gaza Herald). Aún no hay un balance verificado de daños.",
      "couplingType": [
        "lluvia e inundación",
        "refugio",
        "saneamiento"
      ]
    }
  ],
  "not_selected": [
    {
      "id": "benghazi-merkury",
      "location": "Libia / puerto de Bengasi",
      "note": "Ucrania hundió la corbeta rusa Merkury el 22 de noviembre. Imágenes satelitales del 28 muestran barreras flotantes alrededor del casco; no hay confirmación pública de contaminación (Diplomacy & Law, 24 nov). Se vigila un posible vertido."
    },
    {
      "id": "kamchatka",
      "location": "Rusia / Kamchatka",
      "note": "Sismo M6,7 a 190 km de profundidad, a unos 85 km de Petropávlovsk-Kamchatski; alerta USGS verde, sin tsunami ni daños (EMSC)."
    },
    {
      "id": "floods",
      "location": "Eslovenia, Bolivia, Argentina",
      "note": "Inundaciones registradas por NASA EONET (24–25 nov) sin conflicto asociado."
    },
    {
      "id": "quakes",
      "location": "Vanuatu, Mauricio-Reunión, islas Balleny",
      "note": "Sismos M5,9–6,5 con alerta USGS verde, lejos de zonas de conflicto."
    },
    {
      "id": "gulf-finland",
      "location": "Golfo de Finlandia",
      "note": "Ataque ucraniano con drones contra un carguero ruso (21 nov); sin evento ambiental informado."
    },
    {
      "id": "gulf-aden",
      "location": "Golfo de Adén",
      "note": "Abordaje del portacontenedores MARSA VIRGO (28 nov); sin impacto ambiental."
    },
    {
      "id": "sahel-fires",
      "location": "Sahel y Sudán del Sur",
      "note": "Incendios de estación seca detectados por EONET; patrón estacional."
    }
  ],
  "best_short_candidate": {
    "id": "ukraine-grid-first-freeze-short",
    "title": "Ucrania: el frío como arma",
    "reason": "Es el acople más claro de la semana: un evento físico medido (la primera helada) coincide con una decisión operativa verificada (cortes por horas en todo el país), tiene lectura tripolar directa y no repite el Short de la semana pasada (Ormuz)."
  },
  "bestShort": {
    "id": "ukraine-grid-first-freeze-short",
    "title": "Ucrania: el frío como arma",
    "reason": "Es el acople más claro de la semana: un evento físico medido (la primera helada) coincide con una decisión operativa verificada (cortes por horas en todo el país), tiene lectura tripolar directa y no repite el Short de la semana pasada (Ormuz)."
  },
  "short_script": {
    "title": "Ucrania: el frío como arma",
    "hook_3s": "El primer día bajo cero, Ucrania pasó a cortes de luz por horas en todo el país.",
    "scene_1": "Hecho: Rusia ataca subestaciones y redes de distribución. El 28 de noviembre, Ukrenergo aplicó cortes por horas a todos los consumidores, y Ucrania ya había dejado de exportar electricidad.",
    "scene_2": "Dato de acople: ese mismo día, el país quedó bajo cero de día y de noche, con previsiones de hasta ocho grados bajo cero. La central de Zaporiyia perdió su conexión externa por 17.ª vez este año.",
    "scene_3": "Implicación estratégica: EE. UU. media, Rusia usa el invierno como presión y la UE sostiene la red ucraniana con importaciones y financiación. El frío entra en la mesa de negociación.",
    "close": "¿Puede el invierno decidir una negociación? Analista jefe · María del Carmen Díaz Naranjo\n\nGEOPÓLEM. Bienvenidos al tablero.",
    "visuals": [
      "Mapa de Ucrania en navy/teal con isotermas bajo cero apareciendo",
      "Subestaciones marcadas en rojo y regiones con cortes",
      "Contador de temperatura: 0 °C → -8 °C",
      "Icono de la central de Zaporiyia con el aviso «17.ª pérdida de suministro externo»",
      "Flechas: EE. UU. (mediación), Rusia (presión), UE (importaciones)",
      "Línea de fuente: Ukrenergo · Ukrhydrometcentre · ACLED",
      "Cierre: logo, BIENVENIDOS AL TABLERO, firma y pregunta CTA en rojo"
    ],
    "english_subtitles": [
      "On its first day below zero, Ukraine moved to hourly power cuts nationwide.",
      "Russia is hitting substations and distribution networks.",
      "On 28 November, Ukrenergo applied hourly cuts to all consumers.",
      "Ukraine had already stopped exporting electricity.",
      "That day, the country stayed below zero day and night, down to minus eight.",
      "The Zaporizhzhia plant lost external power for the 17th time this year.",
      "The US mediates, Russia uses winter as leverage, the EU keeps Ukraine's grid supplied.",
      "Can winter decide a negotiation? GEOPÓLEM. Welcome to the board."
    ],
    "hashtags": [
      "#GEOPÓLEM",
      "#Ucrania",
      "#Energía",
      "#Invierno",
      "#Geopolítica"
    ]
  },
  "tags": [
    "#GEOPÓLEM",
    "#SENTINEL",
    "#Ucrania",
    "#Energía",
    "#Ormuz",
    "#Gaza",
    "#Tripolaridad",
    "#OSINT"
  ],
  "dataUrl": "./data/sentinel/weekly-brief.json",
  "archiveUrl": "./data/sentinel/sentinel_weekly_brief_2026-11-23_2026-11-29.json",
  "markdownUrl": "./data/sentinel/weekly-brief-2026-11-30.md",
  "close": "GEOPÓLEM. Bienvenidos al tablero.",
  "layerLabel": "Acople ambiental significativo",
  "monitor_layer": {
    "label": "Acople ambiental significativo",
    "status": "2 confirmados · 1 en observación",
    "items": [
      {
        "id": "ukraine-grid-first-freeze",
        "location": "Ucrania (Kiev, Dnipropetrovsk, Járkov, Jersón, Zaporiyia, Kirovohrad, Sumy y el oeste del país)",
        "status": "confirmado",
        "priority": "Alta",
        "accent": "#EF4444",
        "lat": 50.45,
        "lon": 30.52
      },
      {
        "id": "hormuz-tanker-war-oil-followup",
        "location": "Estrecho de Ormuz / Golfo de Omán / costa norte de EAU",
        "status": "confirmado (ataques); impacto ambiental de los nuevos incidentes desconocido",
        "priority": "Media-alta",
        "accent": "#F59E0B",
        "lat": 26.4,
        "lon": 56.5
      },
      {
        "id": "gaza-second-winter-system-watch",
        "location": "Gaza (Wadi Gaza, Al-Mughraqa, Az-Zahra, Deir al-Balah)",
        "status": "observación",
        "priority": "Media",
        "accent": "#22D3EE",
        "lat": 31.42,
        "lon": 34.35
      }
    ]
  },
  "media_publication": {
    "status": "prepared",
    "published_at": "2026-11-30T07:50:00+01:00",
    "youtube_long": {
      "title": "GEOPÓLEM SENTINEL · Ucrania, Ormuz y Gaza: el tablero conflicto-ambiente",
      "url": "./data/sentinel/weekly-brief-2026-11-30.md",
      "format": "guion editorial",
      "duration": "4-6 min"
    },
    "youtube_short": {
      "title": "Ucrania: el frío como arma | GEOPÓLEM SENTINEL",
      "url": "./data/sentinel/weekly-brief-2026-11-30.md#short-del-martes",
      "format": "9:16 guion",
      "duration": "45-55 s"
    },
    "editorial_note": "No se publicó video en YouTube ni en redes automáticamente. El guion del Short queda listo para revisión y aprobación editorial."
  },
  "mediaPublication": {
    "status": "prepared",
    "published_at": "2026-11-30T07:50:00+01:00",
    "youtube_long": {
      "title": "GEOPÓLEM SENTINEL · Ucrania, Ormuz y Gaza: el tablero conflicto-ambiente",
      "url": "./data/sentinel/weekly-brief-2026-11-30.md",
      "format": "guion editorial",
      "duration": "4-6 min"
    },
    "youtube_short": {
      "title": "Ucrania: el frío como arma | GEOPÓLEM SENTINEL",
      "url": "./data/sentinel/weekly-brief-2026-11-30.md#short-del-martes",
      "format": "9:16 guion",
      "duration": "45-55 s"
    },
    "editorial_note": "No se publicó video en YouTube ni en redes automáticamente. El guion del Short queda listo para revisión y aprobación editorial."
  }
};

export const CONFLICTOS_ACTIVOS = {
  id: 'conflictos-activos',
  slug: 'conflictos-activos',
  route: './conflictos-activos/index.html',
  eyebrow: 'Dashboard de conflictos activos',
  eyebrowEn: 'Active conflicts dashboard',
  title: 'Sala situacional de conflictos activos',
  titleEn: 'Active conflicts situation room',
  subtitle: 'Israel-Palestina · Rusia-Ucrania',
  subtitleEn: 'Israel-Palestine · Russia-Ukraine',
  summary: 'Maqueta de sala situacional con mapa táctico, capas activables, KPIs, matriz de riesgo y timeline OSINT. Los datos son simulados y están congelados: muestran el método de lectura, no la situación en curso.',
  summaryEn: 'Situation-room mockup with a tactical map, toggleable layers, KPIs, a risk matrix and an OSINT timeline. The data is simulated and frozen: it shows the reading method, not the current situation.',
  disclaimer: 'Datos simulados. No operativo. No sustituye fuentes oficiales.',
  disclaimerEn: 'Simulated data. Not operational. Does not replace official sources.',
  videos: {
    long:  { id:'6EKDWIbs0SU', url:'https://youtu.be/6EKDWIbs0SU', label:'Análisis completo', labelEn:'Full analysis' },
    short: { id:'q-jWUWFbbcY', url:'https://youtu.be/q-jWUWFbbcY', label:'Short · teaser',    labelEn:'Short · teaser' },
  },
  tags: ['GEOPÓLEM', 'OSINT', 'Conflictos activos', 'Sala situacional', 'Gaza', 'Ucrania'],
  close: 'GEOPÓLEM. Bienvenidos al tablero.',
};

/* ========================================================================
   CONFLICT WATCHLIST 2026 — Publicación de la sala situacional (SIMULADO)
   Ficha editorial de la sub-página ./conflict-watchlist-2026/: qué es, qué no
   es y el vídeo oficial que la presenta. Los datos de la maqueta son simulados.
   ======================================================================== */
export const CONFLICT_WATCHLIST_2026 = {
  id: 'conflict-watchlist-2026',
  slug: 'conflict-watchlist-2026',
  route: './conflict-watchlist-2026/index.html',
  eyebrow: 'Conflict Watchlist 2026',
  eyebrowEn: 'Conflict Watchlist 2026',
  title: 'Conflict Watchlist 2026',
  titleEn: 'Conflict Watchlist 2026',
  subtitle: 'Sala situacional · 15 focos',
  subtitleEn: 'Situation room · 15 hotspots',
  summary: 'Sala situacional para ordenar los focos de conflicto activos y emergentes de 2026: mapa operativo, matriz de riesgo 4×4 (probabilidad × impacto), escenarios a 30/90/180 días, señales a vigilar y fuentes declaradas con su nivel de fiabilidad. Cada foco separa de forma explícita el método HECHO · EVALUACIÓN · HIPÓTESIS · SEÑAL.',
  summaryEn: 'A situation room for structuring the active and emerging conflict hotspots of 2026: an operational map, a 4×4 risk matrix (probability × impact), 30/90/180-day scenarios, signals to watch and declared sources with their reliability level. Each hotspot explicitly separates the FACT · ASSESSMENT · HYPOTHESIS · SIGNAL method.',
  disclaimer: 'Datos simulados. No es monitoreo en vivo. No es un parte militar. No es una predicción.',
  disclaimerEn: 'Simulated data. Not live monitoring. Not a military report. Not a prediction.',
  method: ['Hecho', 'Evaluación', 'Hipótesis', 'Señal'],
  methodEn: ['Fact', 'Assessment', 'Hypothesis', 'Signal'],
  videos: {
    long:  { id:'6EKDWIbs0SU', url:'https://youtu.be/6EKDWIbs0SU', label:'Análisis completo', labelEn:'Full analysis' },
    short: { id:'q-jWUWFbbcY', url:'https://youtu.be/q-jWUWFbbcY', label:'Short · teaser',    labelEn:'Short · teaser' },
  },
  tags: ['GEOPÓLEM', 'OSINT', 'Conflict Watchlist', 'Sala situacional', '2026'],
};

/* ========================================================================
   PLAN Z — Documental de inteligencia GEOPÓLEM
   Petróleo, deuda, poder y rediseño institucional en Venezuela.
   Documental completo alojado en YouTube (público, ~37 min).
   No es una noticia: es una lectura de inteligencia. Método Hecho·Evaluación·Hipótesis.
   ======================================================================== */
export const PLAN_Z = {
  id: 'plan-z',
  slug: 'plan-z',
  category: 'osint',
  tone: 'red',
  eyebrow: 'Documental de inteligencia',
  eyebrowEn: 'Intelligence documentary',
  title: 'PLAN Z',
  subtitle: 'Plan Z #4 · La ruta oscura',
  subtitleEn: 'Plan Z #4 · The dark route',
  fullTitle: 'Plan Z #4 · La ruta oscura | Dubái, Madrid y el flujo estratégico venezolano',
  // Documental completo en YouTube (no se aloja localmente)
  youtube: {
    id: 'lthQ_ksRACE',
    url: 'https://youtu.be/lthQ_ksRACE',
    duration: '≈ 17 min',
  },
  // Resumen editorial: qué es y qué no es
  summary: 'Plan Z #4 no es una sentencia. Es una lectura de inteligencia sobre rutas, sociedades, jurisdicciones y trazabilidad del flujo estratégico venezolano. La entrega ordena una línea de investigación entre Venezuela, Dubái, Madrid y Asia sin convertir indicios en conclusiones cerradas.',
  summaryEn: 'Plan Z #4 is not a verdict. It is an intelligence reading of routes, companies, jurisdictions and the traceability of Venezuelan strategic flows. This release structures an open line of investigation across Venezuela, Dubai, Madrid and Asia without turning signals into closed conclusions.',
  notNews: 'Sin amarillismo. Sin propaganda. Sala situacional.',
  notNewsEn: 'No sensationalism. No propaganda. Situation room.',
  // Pregunta analítica central
  question: 'Si el recurso existe, ¿por dónde intenta moverse el flujo?',
  questionEn: 'If the resource exists, through which route does the flow try to move?',
  questionContext: 'Venezuela. Dubái. Madrid. Asia. Sociedades. Cartas de intención. OSINT.',
  // Disciplinas de inteligencia empleadas
  methods: [
    { id:'osint',  label:'OSINT',  desc:'Fuentes abiertas: documentos, registros y prensa.', descEn:'Open sources: documents, records and press.', accent:'#22d3ee' },
    { id:'humint', label:'HUMINT', desc:'Testimonios y fuentes humanas.', descEn:'Testimonies and human sources.', accent:'#a78bfa' },
    { id:'finint', label:'FININT', desc:'Deuda, acreedores y flujos financieros.', descEn:'Debt, creditors and financial flows.', accent:'#10b981' },
    { id:'geoint', label:'GEOINT', desc:'Mapas, rutas y nodos estratégicos.', descEn:'Maps, routes and strategic nodes.', accent:'#f59e0b' },
  ],
  // Doctrina editorial: Hecho · Evaluación · Hipótesis
  doctrine: [
    { id:'hecho',      label:'Hecho',      labelEn:'Fact',       desc:'Lo verificable en fuentes abiertas.', descEn:'What is verifiable in open sources.' },
    { id:'evaluacion', label:'Evaluación', labelEn:'Assessment', desc:'Lo que las evidencias permiten inferir.', descEn:'What the evidence allows us to infer.' },
    { id:'hipotesis',  label:'Hipótesis',  labelEn:'Hypothesis', desc:'Escenarios plausibles, señalados como tales.', descEn:'Plausible scenarios, flagged as such.' },
    { id:'senal',      label:'Señal',      labelEn:'Signal',     desc:'Indicadores observables que deben seguirse antes de cerrar una conclusión.', descEn:'Observable indicators to track before closing a conclusion.' },
  ],
  // Vectores del análisis (chips)
  vectors: ['Petróleo', 'Deuda', 'Oro', 'PDVSA', 'Orinoco', 'Poder', 'Rediseño institucional'],
  // Activación social: copy por plataforma + short 9:16
  social: {
    short: {
      src: './assets/videos/geopolem_plan_z_social_short_30s_9x16.mp4',
      poster: './assets/videos/posters/geopolem_plan_z_social_short_30s_9x16.jpg',
      duration: '00:30',
      label: 'Short · 30s · 9:16',
    },
    summary: {
      src: './assets/videos/geopolem_plan_z_social_summary_9x16.mp4',
      label: 'Resumen · 9:16',
    },
    platforms: [
      { id:'instagram', label:'Instagram', desc:'Reels + Stories', accent:'#ec4899' },
      { id:'tiktok',    label:'TikTok',    desc:'Vertical 9:16',   accent:'#22d3ee' },
      { id:'x',         label:'X',         desc:'Hilo + vídeo',     accent:'#e2e8f0' },
      { id:'linkedin',  label:'LinkedIn',  desc:'Análisis largo',   accent:'#0a66c2' },
      { id:'facebook',  label:'Facebook',  desc:'Reels',            accent:'#1877f2' },
    ],
    caption: 'Plan Z #4 ya está en YouTube. No seguimos el escándalo: seguimos el flujo. La ruta oscura se analiza con método de inteligencia: Hecho, Evaluación e Hipótesis.',
  },
  // Enlace canónico del documental para los actos de la serie
  seriesUrl: 'https://youtu.be/lthQ_ksRACE',
  // Orden narrativo de la serie (no mezclar narrativas; preservar secuencia)
  seriesMap: [
    { step: 'I',  key: 'Petróleo / Orinoco',    note: 'La palanca profunda: reserva no equivale a flujo.' },
    { step: 'II', key: 'Petrocaribe',            note: 'Barriles como diplomacia: crédito e influencia.' },
    { step: 'III',key: 'Madrid',                 note: 'Mediación, operadores y zona gris.' },
    { step: 'III bis', key: 'Cuba / Níquel–Cobalto', note: 'Extensión mineral: energía solar y minerales críticos (línea abierta).' },
    { step: 'IV', key: 'Oro / Deuda',            note: 'Cajas alternativas y soberanía informal.' },
    { step: 'V',  key: 'Escenarios',             note: 'Quién captura el flujo futuro.' },
  ],
  // Entregas numeradas de la serie Plan Z (orden de publicación; la #1 abre la serie)
  entregas: [
    {
      n: 1,
      seriesLabel: 'Plan Z · Entrega 01',
      title: '¿Quién mueve el Orinoco?',
      description: 'La primera entrega de Plan Z analiza petróleo, deuda, PDVSA, Orinoco y poder como una arquitectura de flujo energético. No es amarillismo: es inteligencia aplicada al tablero.',
      descriptionEn: 'The first Plan Z release analyses oil, debt, PDVSA, the Orinoco and power as an energy-flow architecture. This is not sensationalism: it is intelligence applied to the board.',
      doctrine: ['hecho', 'evaluacion', 'hipotesis'],
      status: 'Publicado en YouTube',
      statusEn: 'Published on YouTube',
      published: true,
      youtube: 'https://youtu.be/SdM8TuhUgvY',
      cta: 'Ver video completo',
      ctaEn: 'Watch full video',
    },
    {
      n: 2,
      seriesLabel: 'Plan Z · Entrega 02',
      title: 'Cuba entra al tablero: níquel, cobalto y energía solar',
      titleEn: 'Cuba enters the board: nickel, cobalt and solar energy',
      description: 'La segunda entrega desplaza el tablero desde el Orinoco hacia Cuba para analizar una línea abierta de investigación sobre níquel, cobalto, oro y energía solar. No es sentencia: es lectura geoeconómica con fuentes abiertas.',
      descriptionEn: 'The second release shifts the board from the Orinoco towards Cuba to analyse an open line of investigation on nickel, cobalt, gold and solar energy. It is not a verdict: it is a geo-economic reading based on open sources.',
      doctrine: ['hecho', 'evaluacion', 'hipotesis'],
      chips: ['Níquel', 'Cobalto', 'Moa', 'Energía solar', 'OSINT'],
      chipsEn: ['Nickel', 'Cobalt', 'Moa', 'Solar energy', 'OSINT'],
      status: 'Video largo listo · pendiente de enlace público',
      statusEn: 'Long-form video ready · public link pending',
      published: false,
      featured: true,
      cta: 'Próxima publicación',
      ctaEn: 'Upcoming release',
    },
    {
      n: 4,
      seriesLabel: 'Plan Z · Entrega 04',
      title: 'La ruta oscura',
      titleEn: 'The dark route',
      description: 'La cuarta entrega introduce sociedades, jurisdicciones, señales OSINT, nodos financieros y posibles rutas de salida. No presenta una sentencia: ordena una línea de investigación sobre Venezuela, Dubái, Madrid y Asia.',
      descriptionEn: 'The fourth release introduces companies, jurisdictions, OSINT signals, financial nodes and possible exit routes. It does not present a verdict: it structures an open line of investigation around Venezuela, Dubai, Madrid and Asia.',
      doctrine: ['hecho', 'evaluacion', 'hipotesis'],
      chips: ['Dubái', 'Madrid', 'Asia', 'Recursos estratégicos', 'OSINT'],
      chipsEn: ['Dubai', 'Madrid', 'Asia', 'Strategic resources', 'OSINT'],
      status: 'Publicado en YouTube',
      statusEn: 'Published on YouTube',
      published: true,
      featured: true,
      youtube: 'https://youtu.be/lthQ_ksRACE',
      cta: 'Ver video completo',
      ctaEn: 'Watch full video',
    },
    {
      n: 7,
      seriesLabel: 'Plan Z · PDVSA',
      title: 'El vaciamiento de PDVSA',
      titleEn: 'The emptying of PDVSA',
      description: 'La nueva entrega analiza el colapso institucional de PDVSA como sistema: reservas máximas, producción reducida, refinación deteriorada, deuda, opacidad y disputa por el flujo futuro del petróleo venezolano.',
      descriptionEn: 'The new release analyses PDVSA’s institutional collapse as a system: maximum reserves, reduced production, deteriorated refining, debt, opacity and the dispute over Venezuela’s future oil flow.',
      doctrine: ['hecho', 'evaluacion', 'hipotesis', 'senal'],
      chips: ['PDVSA', 'Venezuela', 'Petróleo', 'Deuda', 'OSINT'],
      chipsEn: ['PDVSA', 'Venezuela', 'Oil', 'Debt', 'OSINT'],
      status: 'Video largo listo · pendiente de aprobación editorial',
      statusEn: 'Long-form video ready · editorial approval pending',
      published: false,
      featured: true,
      url: './pdvsa/index.html',
      cta: 'Ver ficha PDVSA',
      ctaEn: 'Open PDVSA brief',
    },
  ],
  // Actos de guion de la serie Plan Z (orden fijo: Orinoco → Petrocaribe → Madrid → Oro/Deuda → Escenarios)
  acts: [
    {
      id: 'acto-ii-orinoco',
      num: 'ACTO II',
      title: 'Orinoco',
      subtitle: '¿Quién mueve la palanca profunda?',
      thesis: 'Venezuela no perdió relevancia por quedarse sin petróleo, sino porque perdió capacidad operativa para convertir reservas en poder efectivo. La Faja del Orinoco es una cadena técnica —crudo extrapesado, diluyentes, mejora, financiamiento, licencias—, no solo una reserva bajo tierra.',
      thesisEn: 'Venezuela did not lose relevance by running out of oil, but by losing the operational capacity to turn reserves into effective power. The Orinoco Belt is a technical chain —extra-heavy crude, diluents, upgrading, financing, licences—, not just an underground reserve.',
      doctrine: 'hipotesis',
      claim: 'Plan Z puede leerse como disputa por la arquitectura del flujo: quién opera, quién financia y quién cobra.',
      visual: 'Mapa de Venezuela con zoom a la Faja del Orinoco; cadena animada yacimiento → diluyente → mejorador → terminal → comprador → deuda.',
      shortTitle: '¿Quién mueve el Orinoco?',
      shortAvailable: true,
    },
    {
      id: 'acto-iii-petrocaribe',
      num: 'ACTO III',
      title: 'Petrocaribe',
      subtitle: 'Barriles como diplomacia',
      thesis: 'Petrocaribe fue la traducción regional del auge petrolero: petróleo caro convertido en crédito barato, crédito barato convertido en influencia, e influencia convertida en alineamientos y margen diplomático. Estructura verificable, no acusación sin expediente.',
      thesisEn: 'Petrocaribe was the regional translation of the oil boom: expensive oil turned into cheap credit, cheap credit into influence, and influence into alignments and diplomatic margin. A verifiable structure, not an accusation without a file.',
      doctrine: 'evaluacion',
      claim: 'La factura petrolera se convirtió en crédito político y relación de dependencia regional.',
      visual: 'Mapa del Caribe con líneas de suministro desde Venezuela; gráfico de precios FOB del crudo venezolano 1999–2012.',
      shortTitle: 'Petrocaribe: barriles como diplomacia',
      shortAvailable: true,
    },
    {
      id: 'acto-iv-madrid',
      num: 'ACTO IV',
      title: 'Madrid',
      subtitle: 'Mediación, operadores y zona gris',
      thesis: 'Madrid no sustituye a Caracas: funciona como interfaz. El tablero deja de ser solo petrolero y pasa a ser jurídico, financiero y político. Se analiza la estructura de acceso —quién intermedia, quién viaja, quién aparece en sociedades— sin afirmar culpabilidad.',
      thesisEn: 'Madrid does not replace Caracas: it works as an interface. The board stops being purely about oil and becomes legal, financial and political. We analyse the structure of access —who mediates, who travels, who appears in companies— without asserting guilt.',
      doctrine: 'hipotesis',
      claim: 'Investigado no equivale a condenado. El hecho procesal se mantiene separado de la lectura estructural.',
      visual: 'Mapa Caracas–Madrid–Nueva York; grafo de nodos de acceso, mediación y radar judicial.',
      shortTitle: 'Madrid: mediación o interfaz',
      shortAvailable: true,
    },
    {
      id: 'acto-iv-bis-cuba',
      num: 'ACTO IV bis',
      title: 'Cuba, níquel y cobalto',
      subtitle: 'La extensión mineral del expediente Madrid',
      thesis: 'Cuba no entra como desvío narrativo, sino como extensión mineral del mismo patrón: energía, sanciones, intermediarios externos y recursos estratégicos. Según medios que citan diligencias de la UDYCO (operación Strongbox) y el sumario del Juzgado de Instrucción nº 46 de Madrid, se investiga un presunto proyecto fotovoltaico de un gigavatio en Cuba con pago en especie mediante níquel, cobalto y oro. El entorno de José Luis Rodríguez Zapatero negó tener información y se distanció de la operación; investigado no equivale a condenado.',
      thesisEn: 'Cuba does not enter as a narrative detour, but as the mineral extension of the same pattern: energy, sanctions, external intermediaries and strategic resources. According to media citing UDYCO proceedings (Operation Strongbox) and the case file of Madrid Investigating Court no. 46, an alleged one-gigawatt photovoltaic project in Cuba is under investigation, with payment in kind through nickel, cobalt and gold. The circle around José Luis Rodríguez Zapatero denied having information and distanced itself from the operation; being investigated is not the same as being convicted.',
      doctrine: 'hipotesis',
      claim: 'Si la línea judicial se confirma, Cuba funcionaría como el espejo mineral del patrón venezolano: recurso estratégico, Estado sancionado, crisis energética e intermediarios externos que disputan quién convierte el recurso en flujo.',
      visual: 'Mapa Madrid–La Habana–Holguín; capa de minerales críticos (níquel, cobalto, oro) y parque solar de un gigavatio; split screen Orinoco / Moa Nickel.',
      shortTitle: 'Cuba entra al tablero: níquel, cobalto y la sombra de Madrid',
      shortAvailable: true,
      disclaimer: 'Línea de investigación abierta, no conclusión judicial. Según medios que citan a la UDYCO. Investigado no equivale a condenado.',
      disclaimerEn: 'Open line of investigation, not a judicial conclusion. According to media citing UDYCO. Being investigated is not being convicted.',
    },
    {
      id: 'acto-v-oro-deuda',
      num: 'ACTO V',
      title: 'Oro y deuda',
      subtitle: 'Soberanía informal',
      thesis: 'Cuando el Estado pierde capacidad para convertir petróleo en flujo estable, busca sustitutos de caja. El oro es caja física, opaca y territorial; la deuda es caja futura, financiera y contractual. Dos caras de un mismo problema de financiamiento.',
      thesisEn: 'When the state loses the capacity to turn oil into stable flow, it seeks cash substitutes. Gold is physical, opaque, territorial cash; debt is future, financial, contractual cash. Two faces of the same financing problem.',
      doctrine: 'evaluacion',
      claim: 'La pregunta no es moral sino estructural: quién controla el activo, quién certifica, quién regula y quién captura el flujo.',
      visual: 'Mapa de Venezuela: petróleo al norte, Arco Minero al sur; capas de oro físico y contratos de deuda.',
      shortTitle: 'Oro y deuda: la soberanía informal',
      shortAvailable: true,
    },
    {
      id: 'acto-vi-escenarios',
      num: 'ACTO VI',
      title: 'Escenarios',
      subtitle: 'Quién captura el flujo futuro',
      thesis: 'El futuro de Venezuela no se decide solo por quién ocupa Miraflores, sino por quién controla la conversión del recurso en flujo. Matriz prospectiva sobre cinco puertas: operativa, regulatoria, contractual, territorial y narrativa.',
      thesisEn: 'Venezuela\'s future is not decided only by who holds Miraflores, but by who controls the conversion of resource into flow. A prospective matrix across five gates: operational, regulatory, contractual, territorial and narrative.',
      doctrine: 'hipotesis',
      claim: 'Capturar el flujo futuro significa controlar quién extrae, quién autoriza, quién renegocia, quién controla el territorio y quién instala la versión pública.',
      visual: 'Mapa con el Orinoco al centro y flechas hacia Washington, Madrid y Nueva York; matriz de escenarios por actor.',
      shortTitle: '¿Quién captura el flujo futuro?',
      shortAvailable: true,
    },
  ],
  tags: ['PlanZ', 'Venezuela', 'Geopolítica', 'Petróleo', 'PDVSA', 'Orinoco', 'OSINT', 'Energía', 'Petropoder', 'Cuba', 'Níquel', 'Cobalto'],
  close: 'GEOPÓLEM. Bienvenidos al tablero.',
};

/* ========================================================================
   GEOPÓLEM · Ficha editorial — Ventaja estratégica
   Marco doctrinal (no coyuntura) basado en Samuel Morales / Global Strategy.
   Estructura de sala situacional: Hecho · Evaluación · Hipótesis + 7 dimensiones.
   ======================================================================== */
export const FICHA_VENTAJA = {
  id: 'ventaja-estrategica',
  slug: 'las-siete-dimensiones-de-la-ventaja-estrategica',
  category: 'estrategia',
  tone: 'cyan',
  eyebrow: 'Ficha editorial · Marco doctrinal',
  eyebrowEn: 'Editorial brief · Doctrinal framework',
  status: 'Ficha editorial · Short listo',
  statusEn: 'Editorial brief · Short ready',
  title: 'Ganará quien aprenda antes',
  titleEn: 'The one who learns first will win',
  subtitle: 'Las siete dimensiones de la ventaja estratégica',
  subtitleEn: 'The seven dimensions of strategic advantage',
  categoryLabel: 'Estrategia · Defensa · Industria',
  categoryLabelEn: 'Strategy · Defence · Industry',
  source: 'Global Strategy · Samuel Morales · 2026',
  sourceUrl: 'https://global-strategy.org/ganara-quien-aprenda-antes-adaptacion-industria-y-las-siete-dimensiones-de-la-ventaja-estrategica/',
  sourceDate: '3 de julio de 2026',
  cover: './assets/geopolem_siete_dimensiones_cover_9x16.jpg',
  coverAlt: 'Portada GEOPÓLEM: Ganará quien aprenda antes, siete dimensiones de la ventaja estratégica.',
  coverRatio: '9:16',
  youtube: {
    id: 'ElGLSWObyoc',
    url: 'https://youtu.be/ElGLSWObyoc',
    label: 'Ver análisis en YouTube',
    labelEn: 'Watch the analysis on YouTube',
  },
  summary: 'Marco doctrinal para leer la guerra contemporánea, la industria de defensa y la competencia tripolar. No es una noticia de coyuntura: es una lectura estratégica sobre quién observa antes, decide antes, produce antes y se regenera antes.',
  summaryEn: 'A doctrinal framework to read contemporary war, the defence industry and tripolar competition. Not breaking news: a strategic reading of who observes, decides, produces and regenerates first.',
  notNews: 'Sin amarillismo. Lectura estratégica. Sala situacional.',
  notNewsEn: 'No sensationalism. Strategic reading. Situation room.',
  // Descripción bilingüe (YouTube Shorts / paquetes de publicación)
  longDescription: [
    'La guerra del siglo XXI no la gana necesariamente quien tiene el arma más avanzada. La ventaja estratégica empieza antes: en la capacidad de observar, aprender, decidir, producir y regenerarse más rápido que el adversario.',
    'A partir del marco publicado por Global Strategy sobre las siete dimensiones de la ventaja estratégica, GEOPÓLEM analiza una idea central: la industria ya no es retaguardia, la narrativa ya no es un adorno y la resiliencia social ya forma parte del campo de batalla.',
    'Ver más rápido. Decidir con claridad. Golpear en el dominio correcto. Resistir con profundidad. Producir más rápido. Narrar con credibilidad. Regenerarse antes.',
    'Este tema encaja directamente con la mirada GEOPÓLEM: inteligencia, defensa, industria, energía y sistema internacional leídos como un solo tablero.',
  ],
  longDescriptionEn: [
    'Twenty-first-century war is not necessarily won by the actor with the most advanced weapon. Strategic advantage begins earlier: in the ability to observe, learn, decide, produce and regenerate faster than the adversary.',
    'Based on the framework published by Global Strategy on the seven dimensions of strategic advantage, GEOPÓLEM analyzes one central idea: industry is no longer just the rear, narrative is no longer decorative, and social resilience is already part of the battlefield.',
    'Seeing faster. Deciding with clarity. Striking in the right domain. Resisting in depth. Producing faster. Narrating with credibility. Regenerating first.',
    'This subject fits directly into the GEOPÓLEM lens: intelligence, defense, industry, energy and the international system read as one single board.',
  ],
  // Doctrina editorial: Hecho · Evaluación · Hipótesis
  doctrine: [
    {
      id: 'hecho',
      label: 'Hecho',
      labelEn: 'Fact',
      body: 'El artículo plantea que la ventaja estratégica contemporánea no depende sólo de poseer plataformas militares avanzadas, sino de aprender, adaptar doctrina, escalar producción y regenerar capacidades antes que el adversario. La tesis central: “la ventaja decisiva no pertenece al actor con la plataforma más avanzada; pertenece al que aprende más rápido”.',
      bodyEn: 'The article argues that contemporary strategic advantage does not depend only on owning advanced military platforms, but on learning, adapting doctrine, scaling production and regenerating capabilities faster than the adversary. The core thesis: decisive advantage belongs not to the actor with the most advanced platform, but to the one who learns fastest.',
    },
    {
      id: 'evaluacion',
      label: 'Evaluación',
      labelEn: 'Assessment',
      body: 'El marco desplaza el análisis desde la superioridad material estática hacia la velocidad de adaptación sistémica. La industria de defensa, la logística, la narrativa estratégica, la resiliencia social y el mando descentralizado forman parte de la guerra, no de su periferia.',
      bodyEn: 'The framework shifts analysis from static material superiority towards the speed of systemic adaptation. The defence industry, logistics, strategic narrative, social resilience and decentralised command are part of the war, not its periphery.',
    },
    {
      id: 'hipotesis',
      label: 'Hipótesis',
      labelEn: 'Hypothesis',
      body: 'En la competencia tripolar, la ventaja no será sólo tecnológica ni presupuestaria: será institucional, industrial y cognitiva. Ganará el bloque que observe antes, decida antes, produzca antes, comunique con credibilidad y se regenere antes. Hipótesis señalada como tal, no como hecho probado.',
      bodyEn: 'In tripolar competition, advantage will not be only technological or budgetary: it will be institutional, industrial and cognitive. The bloc that observes, decides, produces, communicates credibly and regenerates first will win. Flagged as hypothesis, not proven fact.',
    },
  ],
  // Las siete dimensiones de la ventaja estratégica (rejilla visible)
  dimensions: [
    { n: 1, key: 'Ver más rápido',              keyEn: 'See faster',            desc: 'Convertir sensores, OSINT, inteligencia y datos en conocimiento accionable.', descEn: 'Turn sensors, OSINT, intelligence and data into actionable knowledge.' },
    { n: 2, key: 'Decidir con claridad',        keyEn: 'Decide with clarity',   desc: 'Evitar la parálisis burocrática y operar con información incompleta.',        descEn: 'Avoid bureaucratic paralysis and operate with incomplete information.' },
    { n: 3, key: 'Golpear en el dominio correcto', keyEn: 'Strike in the right domain', desc: 'Integrar efectos cinéticos, cibernéticos, informativos, industriales y diplomáticos.', descEn: 'Integrate kinetic, cyber, informational, industrial and diplomatic effects.' },
    { n: 4, key: 'Resistir con profundidad',    keyEn: 'Resist in depth',       desc: 'Proteger infraestructura crítica, logística, sociedad y economía.',            descEn: 'Protect critical infrastructure, logistics, society and economy.' },
    { n: 5, key: 'Producir más rápido',         keyEn: 'Produce faster',        desc: 'Escalar munición, drones, software, repuestos y cadenas críticas.',            descEn: 'Scale munitions, drones, software, spares and critical supply chains.' },
    { n: 6, key: 'Narrar con credibilidad',     keyEn: 'Narrate credibly',      desc: 'Sostener legitimidad pública sin abandonar la verdad operativa.',              descEn: 'Sustain public legitimacy without abandoning operational truth.' },
    { n: 7, key: 'Regenerarse antes',           keyEn: 'Regenerate first',      desc: 'Aprender de pérdidas, corregir doctrina y reconstituir capacidades.',          descEn: 'Learn from losses, correct doctrine and reconstitute capabilities.' },
  ],
  // Línea editorial GEOPÓLEM
  editorialLine: 'La guerra contemporánea no premia sólo al más fuerte. Premia al sistema que aprende antes, produce antes y se regenera antes.',
  editorialLineEn: 'Contemporary war does not reward only the strongest. It rewards the system that learns first, produces first and regenerates first.',
  vectors: ['Estrategia', 'Defensa', 'Industria', 'Tripolaridad', 'OSINT', 'Adaptación', 'Resiliencia'],
  tripolarity: ['EE. UU.', 'China', 'Rusia'],
  tripolarityCenter: 'Velocidad de aprendizaje',
  tripolarityCenterEn: 'Speed of learning',
  tags: ['Estrategia', 'Defensa', 'Industria', 'Tripolaridad', 'OSINT', 'GuerraModerna', 'Ventaja estratégica'],
  close: 'GEOPÓLEM. Bienvenidos al tablero.',
};


/* ========================================================================
   CABLES SUBMARINOS · Infraestructura crítica bajo el mar
   Matriz de 12 cables submarinos críticos (Mar Rojo / Báltico), incidentes
   documentados y contexto estratégico. Cada dato procede de una URL
   verificada; los vacíos quedan como null, nunca se completan de memoria.
   Fuente consumible: ./data/cables-submarinos/geopolem_cables_submarinos.json
   Geo (rutas): ./data/cables-submarinos/cable-geo.json
   Índice: ./data/cables-submarinos/index.json
   ======================================================================== */
export const CABLES_SUBMARINOS = {
  brand: 'GEOPÓLEM',
  eyebrow: 'GEOPÓLEM · Infraestructura crítica',
  eyebrowEn: 'GEOPÓLEM · Critical infrastructure',
  title: 'Cables submarinos: guerra híbrida bajo el mar',
  titleEn: 'Submarine cables: hybrid warfare under the sea',
  subtitle: 'Matriz de 12 sistemas críticos · Mar Rojo y Báltico',
  subtitleEn: '12 critical systems matrix · Red Sea and Baltic',
  compilado: "2026-07",
  criterioFuentes: "Cada valor procede de una URL verificada por el equipo de investigación. 'n.a.' cuando no se confirmó desde fuente primaria.",
  dataUrl: './data/cables-submarinos/geopolem_cables_submarinos.json',
  geoUrl: './data/cables-submarinos/cable-geo.json',
  indexUrl: './data/cables-submarinos/index.json',
  csvUrl: './dossiers/geopolem_cables_matriz.csv',
  summary: 'Nueve de doce cables analizados cruzan el eje Mar Rojo–Bab el-Mandeb–Suez; dos son bálticos. Ambos corredores han producido fallas simultáneas multi-cable en los últimos 30 meses. La lección estratégica no es el corte sino la reparación: en el Mar Rojo tarda semanas o meses; en el Báltico, con acceso libre, 10-11 días.',
  summaryEn: 'Nine of the twelve cables analysed cross the Red Sea–Bab el-Mandeb–Suez axis; two are Baltic. Both corridors have produced simultaneous multi-cable failures in the last 30 months. The strategic lesson is not the cut but the repair: in the Red Sea it takes weeks or months; in the Baltic, with free access, 10-11 days.',
  riskLegend: {
    "Alto": "Cruza ≥1 chokepoint estratégico con incidentes documentados en los últimos 30 meses o dependencia estructural sin diversidad",
    "Medio": "Cruza chokepoint pero con rutas de diversidad o segmentos aún no operativos",
    "Bajo": "Sin chokepoints activos ni incidentes documentados",
  },
  cables: [
    {
      cableId: "SMW3",
      nombreCompleto: "SEA-ME-WE 3",
      rfsYear: "1999",
      estado: "Retirado 2024-12-02",
      lengthKm: 39000,
      primaryRoute: "Alemania → Europa Occidental → Mediterráneo → Suez → Mar Rojo → Sur de Asia → Sudeste Asiático → Asia Oriental → Australia",
      landingCountries: ["33 países entre Europa, África, Oriente Medio, Asia y Australia"],
      criticalChokepoints: ["Mar Rojo", "Bab el-Mandeb", "Suez/Istmo egipcio", "Estrecho de Malaca", "Canal de la Mancha"],
      riskLevel: "Alto (histórico)",
      riskRationale: "Troncal euroasiática más longeva; su retirada elimina diversidad heredada del corredor",
      supplier: "ASN + Fujitsu",
      capacityTbps: null,
      keyActors: ["Consorcio de 92 operadores"],
      fuentePrincipal: "https://www.submarinenetworks.com/en/systems/asia-australia/smw3/smw3-retire",
    },
    {
      cableId: "SMW4",
      nombreCompleto: "SEA-ME-WE 4",
      rfsYear: "2005",
      estado: "Activo",
      lengthKm: 18800,
      primaryRoute: "Singapur → Malasia → Tailandia → Bangladesh → India → Sri Lanka → Pakistán → EAU → Arabia Saudí → Egipto → Italia → Túnez → Argelia → Francia",
      landingCountries: ["DZ", "BD", "EG", "FR", "IN", "IT", "MY", "PK", "SA", "SG", "LK", "TH", "TN", "AE"],
      criticalChokepoints: ["Mar Rojo", "Bab el-Mandeb", "Suez/Istmo egipcio", "Estrecho de Malaca"],
      riskLevel: "Alto",
      riskRationale: "Cortado cerca de Jeddah el 2025-09-06 junto a IMEWE; único (con SMW5) sirviendo a Bangladesh",
      supplier: "ASN + Fujitsu",
      capacityTbps: 4.6,
      keyActors: ["Consorcio 16 operadores", "Tata Communications", "Telecom Egypt"],
      fuentePrincipal: "https://apnews.com/article/red-sea-undersea-cables-cut-internet-disruption-yemen-b79fe7b9764647ac0851b9390a313e70",
    },
    {
      cableId: "SMW5",
      nombreCompleto: "SEA-ME-WE 5",
      rfsYear: "2016",
      estado: "Activo",
      lengthKm: 20000,
      primaryRoute: "Singapur → Malasia → Myanmar → Bangladesh → Sri Lanka → Pakistán → Omán → EAU → Arabia Saudí → Yibuti → Yemen → Egipto → Turquía → Italia → Francia (Toulon)",
      landingCountries: ["BD", "DJ", "EG", "FR", "ID", "IT", "MY", "MM", "OM", "PK", "SA", "SG", "LK", "TR", "AE", "YE (no activado)"],
      criticalChokepoints: ["Mar Rojo", "Bab el-Mandeb", "Suez/Istmo egipcio", "Estrecho de Malaca"],
      riskLevel: "Alto",
      riskRationale: "Junto a AAE-1, embudo Egipto identificado como punto único de fallo por RETN; absorbió tráfico redirigido tras cortes 2024",
      supplier: "ASN (Sri Lanka–Francia) + NEC (Singapur–Sri Lanka)",
      capacityTbps: 38,
      keyActors: ["Consorcio 19 operadores"],
      fuentePrincipal: "https://www.telecoms.com/telecoms-infrastructure/red-sea-cable-cuts-impact-was-severely-underestimated-",
    },
    {
      cableId: "SMW6",
      nombreCompleto: "SEA-ME-WE 6",
      rfsYear: "2026 (esperado) — retrasado",
      estado: "En despliegue; dobles landings egipcios completados 2025-07",
      lengthKm: 21700,
      primaryRoute: "Singapur → Malasia → Bangladesh → Sri Lanka → Maldivas → India → Pakistán → Omán → EAU → Catar → Bahréin → Arabia Saudí → Yibuti → Egipto (Ras Ghareb + Puerto Saíd) → Francia (Marsella)",
      landingCountries: ["BH", "BD", "DJ", "EG", "FR", "IN", "MY", "MV", "OM", "PK", "QA", "SA", "SG", "LK", "AE"],
      criticalChokepoints: ["Mar Rojo", "Bab el-Mandeb", "Suez/Istmo egipcio", "Estrecho de Malaca"],
      riskLevel: "Alto",
      riskRationale: "Contrato disputado: SubCom seleccionado sobre HMN Tech tras intervención de EEUU; mismo corredor Bab el-Mandeb/Egipto que sus predecesores",
      supplier: "SubCom (contrato 2022-02)",
      capacityTbps: 126,
      keyActors: ["Telecom Egypt", "SubCom", "Consorcio con Bharti Airtel, Orange, Telecom Egypt, Mobily, etc."],
      fuentePrincipal: "https://meatechwatch.com/2025/07/03/telecom-egypt-and-subcom-complete-dual-landings-for-sea-me-we-6-subsea-cable-on-egypts-coasts/",
    },
    {
      cableId: "AAE-1",
      nombreCompleto: "Asia-Africa-Europe 1",
      rfsYear: "2017",
      estado: "Activo",
      lengthKm: 25000,
      primaryRoute: "Hong Kong / Sur de China → Vietnam → Camboya → Tailandia → Malasia → Singapur → Myanmar → India → Pakistán → Omán → EAU → Catar → Arabia Saudí → Yemen → Yibuti → Egipto → Grecia → Italia → Francia",
      landingCountries: ["HK", "CN", "VN", "KH", "TH", "MY", "SG", "MM", "IN", "PK", "OM", "AE", "QA", "SA", "YE", "DJ", "EG", "GR", "IT", "FR"],
      criticalChokepoints: ["Mar Rojo", "Bab el-Mandeb", "Suez/Istmo egipcio", "Estrecho de Malaca", "Estrecho de Ormuz (ramales del Golfo)"],
      riskLevel: "Alto",
      riskRationale: "Tres cortes en ~13 meses (2024-02, 2024-12, 2025-01); rotura de febrero 2024 sin reparar ~5 meses por condiciones de seguridad",
      supplier: "NEC (Tailandia–HK) + SubCom (Francia–Tailandia)",
      capacityTbps: 100,
      keyActors: ["China Unicom", "Reliance Jio", "Mobily", "Omantel", "PCCW", "Telecom Egypt", "TeleYemen", "Viettel", "VNPT", "HyalRoute"],
      fuentePrincipal: "https://www.submarinenetworks.com/en/systems/asia-europe-africa/peace/peace-cable-cut-in-the-red-sea,-repair-to-be-prolonged",
    },
    {
      cableId: "IMEWE",
      nombreCompleto: "India-Middle East-Western Europe",
      rfsYear: "2010",
      estado: "Activo",
      lengthKm: 12091,
      primaryRoute: "Mumbai → EAU → Arabia Saudí → Egipto → Líbano → Italia → Francia (Marsella)",
      landingCountries: ["EG", "FR", "IN", "IT", "LB", "PK", "SA", "AE"],
      criticalChokepoints: ["Mar Rojo", "Suez/Istmo egipcio"],
      riskLevel: "Alto",
      riskRationale: "Cortado cerca de Jeddah el 2025-09-06 con SMW4; degradó Azure y conectividad en India, Pakistán y Golfo",
      supplier: "ASN + NEC (subcontrato)",
      capacityTbps: 3.84,
      keyActors: ["Bharti Airtel", "Ogero", "Orange", "PTCL", "Sparkle", "Tata Communications", "Telecom Egypt", "center3 (stc)", "e&"],
      fuentePrincipal: "https://apnews.com/article/red-sea-undersea-cables-cut-internet-disruption-yemen-b79fe7b9764647ac0851b9390a313e70",
    },
    {
      cableId: "EIG",
      nombreCompleto: "Europe India Gateway",
      rfsYear: "2011",
      estado: "Activo",
      lengthKm: 15000,
      primaryRoute: "Reino Unido → Portugal → Gibraltar → Mónaco → Libia → Egipto → Arabia Saudí → Yibuti → Omán → EAU → India",
      landingCountries: ["DJ", "EG", "GI", "IN", "LY", "MC", "OM", "PT", "SA", "AE", "UK"],
      criticalChokepoints: ["Mar Rojo", "Bab el-Mandeb", "Suez/Istmo egipcio", "Estrecho de Ormuz (segmento Golfo)", "Canal de la Mancha (aproximación UK)"],
      riskLevel: "Alto",
      riskRationale: "Cortado por ancla del Rubymar en 2024-02 y reportado dañado nuevamente en 2025-09",
      supplier: "TE SubCom + ASN",
      capacityTbps: 3.84,
      keyActors: ["AT&T", "BT", "BSNL", "Bharti Airtel", "Verizon", "Vodafone", "Telecom Egypt", "Tata"],
      fuentePrincipal: "https://www.csis.org/analysis/strategic-future-subsea-cables-egypt-case-study",
    },
    {
      cableId: "SEACOM",
      nombreCompleto: "SEACOM / Tata TGN-Eurasia",
      rfsYear: "2009",
      estado: "Activo",
      lengthKm: 17000,
      primaryRoute: "Sudáfrica → Mozambique → Tanzania → Kenia → Yibuti → Mar Rojo → Egipto → India, con conectividad europea",
      landingCountries: ["DJ", "EG", "IN", "KE", "MZ", "SA", "ZA", "TZ"],
      criticalChokepoints: ["Mar Rojo", "Bab el-Mandeb", "Suez/Istmo egipcio"],
      riskLevel: "Alto",
      riskRationale: "Cortado en 2024-02; SEACOM confirmó que el segmento afectado estaba en jurisdicción marítima yemení",
      supplier: "SubCom",
      capacityTbps: 1.5,
      keyActors: ["Industrial Promotion Services (30%)", "Remgro (30%)", "Sanlam (15%)", "Convergence Partners (15%)", "Brian Herlihy (10%)"],
      fuentePrincipal: "https://www.bbc.com/news/world-middle-east-68478828",
    },
    {
      cableId: "2Africa",
      nombreCompleto: "2Africa (Meta consortium)",
      rfsYear: "2025-11-17 (núcleo); 2026 Pearls",
      estado: "Núcleo operativo; segmentos Mar Rojo pendientes",
      lengthKm: 45000,
      primaryRoute: "Circunnavega África: Europa → Mediterráneo → Egipto → Mar Rojo → África Oriental → África Austral → África Occidental → Reino Unido; extensión Pearls al Golfo, Pakistán e India",
      landingCountries: ["33 países en África, Oriente Medio y Europa"],
      criticalChokepoints: ["Mar Rojo", "Bab el-Mandeb", "Suez/Istmo egipcio (segmentos pendientes)"],
      riskLevel: "Medio",
      riskRationale: "Ruta occidental deliberadamente evita el Mar Rojo, dando diversidad África–Europa; exposición residual en segmentos egipcios aún no instalados",
      supplier: "ASN (tecnología SDM1)",
      capacityTbps: 180,
      keyActors: ["Meta", "China Mobile", "Bayobab (MTN)", "Orange", "Telecom Egypt", "Vodafone", "WIOCC", "center3 (stc)"],
      fuentePrincipal: "https://engineering.fb.com/2025/11/17/connectivity/core-2africa-system-completion-future-connectivity/",
    },
    {
      cableId: "PEACE",
      nombreCompleto: "Pakistan East Africa Connecting Europe",
      rfsYear: "2022 (Singapur 2024-09)",
      estado: "Activo",
      lengthKm: 25000,
      primaryRoute: "Singapur → Pakistán → Mar Rojo → Egipto → Mediterráneo → Francia, con ramales a Maldivas, Kenia, Seychelles, Somalia, Arabia Saudí, Chipre, Malta, Túnez",
      landingCountries: ["CY", "EG", "FR", "KE", "MV", "MT", "PK", "SA", "SC", "SG", "SO", "TN", "AE"],
      criticalChokepoints: ["Mar Rojo", "Bab el-Mandeb", "Suez/Istmo egipcio", "Estrecho de Malaca"],
      riskLevel: "Alto",
      riskRationale: "Sistema de suministro chino (HMN Tech) en corredor Suez; rotura 2025-03 dejó sistema fuera cerca de 3 meses",
      supplier: "HMN Tech (ex-Huawei Marine)",
      capacityTbps: 24,
      keyActors: ["PEACE Cable International Network Co. Ltd (Hong Kong)", "Hengtong", "Orange"],
      fuentePrincipal: "https://www.csis.org/analysis/strategic-future-subsea-cables-egypt-case-study",
    },
    {
      cableId: "BCS-EWI",
      nombreCompleto: "BCS East-West Interlink",
      rfsYear: "1997",
      estado: "Activo (reparado 2024-11-28)",
      lengthKm: 218,
      primaryRoute: "Sventoji (Lituania) ↔ Katthammarsvik, Gotland (Suecia)",
      landingCountries: ["Lituania", "Suecia"],
      criticalChokepoints: ["Mar Báltico"],
      riskLevel: "Alto",
      riskRationale: "Cortado 2024-11-17; el granelero chino Yi Peng 3 pasó sobre la falla con hueco AIS de 7,5 h; Lituania calificó de 'alta probabilidad' de intencionalidad",
      supplier: "Ericsson",
      capacityTbps: null,
      keyActors: ["Arelion (ex-Telia)", "Telia Lietuva", "Investigadores: Lituania, Suecia, Alemania, Finlandia, Dinamarca"],
      fuentePrincipal: "https://www.reuters.com/world/europe/quite-high-probability-that-baltic-sea-cables-were-cut-intentionally-lithuania-2024-12-06/",
    },
    {
      cableId: "C-Lion1",
      nombreCompleto: "C-Lion1",
      rfsYear: "2016",
      estado: "Activo (reparado tras dos cortes 2024-11 y 2025-02)",
      lengthKm: 1173,
      primaryRoute: "Helsinki/Hanko (Finlandia) — Rostock (Alemania), cruzando el Báltico",
      landingCountries: ["Finlandia", "Alemania"],
      criticalChokepoints: ["Mar Báltico"],
      riskLevel: "Alto",
      riskRationale: "Único cable submarino directo Finlandia–Europa Occidental; dañado dos veces en 15 meses, ambas en ZEE sueca, ambas bajo investigación penal",
      supplier: "ASN",
      capacityTbps: null,
      keyActors: ["Cinia Oy (mayoría estatal finlandesa)", "NBI Finlandia", "Policía sueca", "OTAN Baltic Sentry"],
      fuentePrincipal: "https://www.cinia.fi/en/news/a-fault-in-the-cinia-c-lion1-submarine-cable-between-finland-and-germany",
    },
  ],
  incidentes: [
    {
      cableId: "AAE-1",
      fecha: "2024-02-24",
      evento: "Corte en el sur del Mar Rojo; ~25% del tráfico Asia-Europa afectado junto a EIG y SEACOM",
      causaPresunta: "Ancla del granelero Rubymar (bandera de Belice, propiedad británica) tras ataque hutí del 2024-02-18",
      fuente: "https://www.csis.org/analysis/red-sea-cable-damage-reveals-soft-underbelly-global-economy",
    },
    {
      cableId: "EIG",
      fecha: "2024-02-24",
      evento: "Corte en el sur del Mar Rojo (mismo evento)",
      causaPresunta: "Arrastre de ancla del Rubymar",
      fuente: "https://www.kentik.com/blog/what-caused-the-red-sea-submarine-cable-cuts/",
    },
    {
      cableId: "SEACOM",
      fecha: "2024-02-24",
      evento: "Corte en el sur del Mar Rojo; segmento en jurisdicción yemení",
      causaPresunta: "Arrastre de ancla del Rubymar (evaluación líder)",
      fuente: "https://www.bbc.com/news/world-middle-east-68478828",
    },
    {
      cableId: "AAE-1",
      fecha: "2024-07",
      evento: "Restauración del corte de febrero, ~5 meses fuera de servicio",
      causaPresunta: "Retraso por condiciones de seguridad en el Mar Rojo",
      fuente: "https://www.submarinenetworks.com/en/systems/asia-europe-africa/peace/peace-cable-cut-in-the-red-sea,-repair-to-be-prolonged",
    },
    {
      cableId: "SMW5",
      fecha: "2024-04",
      evento: "Falla a 440 km de Singapur; Bangladesh perdió 1.7 Tbps (~1/3 de la capacidad nacional)",
      causaPresunta: "Falla técnica (shunt fault), sin atribución hostil",
      fuente: "https://capacityglobal.com/news/what-caused-the-damage-to-sea-me-we-5/",
    },
    {
      cableId: "BCS-EWI",
      fecha: "2024-11-17",
      evento: "Fuera de servicio ~08:00 GMT; enlace internacional lituano-sueco caído ~2 semanas",
      causaPresunta: "Arrastre de ancla; granelero chino Yi Peng 3 con hueco AIS de 7,5 h",
      fuente: "https://www.reuters.com/world/europe/quite-high-probability-that-baltic-sea-cables-were-cut-intentionally-lithuania-2024-12-06/",
    },
    {
      cableId: "C-Lion1",
      fecha: "2024-11-18",
      evento: "Falla 04:04 EET en ZEE sueca, ~700 km de Helsinki; reparado 2024-11-28",
      causaPresunta: "Investigación NBI abierta; se sospecha ancla del Yi Peng 3",
      fuente: "https://www.cinia.fi/en/news/a-fault-in-the-cinia-c-lion1-submarine-cable-between-finland-and-germany",
    },
    {
      cableId: "SMW3",
      fecha: "2024-12-02",
      evento: "Retirada formal tras 25 años (fin de diversidad heredada del corredor euroasiático)",
      causaPresunta: "Desmantelamiento planificado",
      fuente: "https://www.submarinenetworks.com/en/systems/asia-australia/smw3/smw3-retire",
    },
    {
      cableId: "AAE-1",
      fecha: "2024-12",
      evento: "Segundo corte en Mar Rojo; reparación 2025-04-07 (~4 meses)",
      causaPresunta: "Causa no determinada",
      fuente: "https://www.submarinenetworks.com/en/systems/asia-europe-africa/peace/peace-cable-cut-in-the-red-sea,-repair-to-be-prolonged",
    },
    {
      cableId: "AAE-1",
      fecha: "2025-01",
      evento: "Shunt fault frente a costa de Catar; resuelto en ~2 semanas",
      causaPresunta: "Falla técnica",
      fuente: "https://www.tomshardware.com/tech-industry/red-sea-cable-cut-takes-azure-routes-down",
    },
    {
      cableId: "C-Lion1",
      fecha: "2025-02",
      evento: "Segundo daño en ZEE sueca; investigación conjunta Finlandia-Suecia por sabotaje",
      causaPresunta: "Sabotaje presunto / daño mecánico externo; sin sospechosos nombrados",
      fuente: "https://www.aljazeera.com/news/2025/2/21/finland-sweden-probe-suspected-sabotage-of-undersea-telecoms-cable",
    },
    {
      cableId: "PEACE",
      fecha: "2025-03-04",
      evento: "Corte 17:46 GMT a 1450 km de Zafarana (Egipto); CSIS registra ~3 meses fuera",
      causaPresunta: "Causa poco clara; sin reclamación de responsabilidad",
      fuente: "https://www.csis.org/analysis/strategic-future-subsea-cables-egypt-case-study",
    },
    {
      cableId: "SMW4",
      fecha: "2025-09-06",
      evento: "Corte cerca de Jeddah; Azure con aumento de latencia desde 05:45 UTC; ≥10 países degradados",
      causaPresunta: "ICPC: actividad naval comercial (ancla arrastrada); acusación hutí por Yemen gobierno-en-exilio no probada",
      fuente: "https://apnews.com/article/red-sea-undersea-cables-cut-internet-disruption-yemen-b79fe7b9764647ac0851b9390a313e70",
    },
    {
      cableId: "IMEWE",
      fecha: "2025-09-06",
      evento: "Corte cerca de Jeddah en el mismo evento (identificado por NetBlocks)",
      causaPresunta: "Misma evaluación de ancla arrastrada; sin perpetrador confirmado",
      fuente: "https://apnews.com/article/red-sea-undersea-cables-cut-internet-disruption-yemen-b79fe7b9764647ac0851b9390a313e70",
    },
    {
      cableId: "EIG",
      fecha: "2025-09-06",
      evento: "Reportado dañado en el mismo evento por Kentik (Doug Madory)",
      causaPresunta: "Arrastre de ancla comercial (evaluación ICPC)",
      fuente: "https://apnews.com/article/red-sea-undersea-cables-cut-internet-disruption-0b08fc5f02daf72710e0010c11ea21ae",
    },
  ],
  hallazgosNegativos: [
  "SMW5 NO estuvo entre los cables cortados en febrero 2024. Los confirmados fueron AAE-1, EIG y SEACOM/TGN. Fuente: Kentik + BBC",
  "BCS East-West Interlink NO estuvo en los incidentes de octubre 2023. Aquellos afectaron el Balticconnector y cables Estonia-Finlandia/Estonia-Suecia. BCS fue dañado el 2024-11-17. Fuente: Reuters"
],
  contextoEstrategico: {
    corredor_mar_rojo: "Cascada Rubymar (febrero-marzo 2024): un misil hutí desactivó al granelero Rubymar el 18-02-2024, que derivó con ancla suelta cortando AAE-1, EIG y SEACOM antes de hundirse el 02-03-2024. HGC estimó ~25% del tráfico Asia-Europa afectado. RETN estimó el impacto real más cerca del 70%. CSIS: ~17% del tráfico global de internet y >90% de las comunicaciones Europa-Asia transitan Egipto; Bab el-Mandeb se estrecha a 26 km.",
    corredor_baltico: "Patrón 2023-2025: Balticconnector + cables Estonia (NewNew Polar Bear, oct 2023); BCS-EWI + C-Lion1 (Yi Peng 3, nov 2024); Estlink 2 (Eagle S, dic 2024). Vulnerabilidad legal central: daño en ZEE por buques con bandera extranjera cae fuera de la jurisdicción penal costera. Tribunal de Helsinki desestimó el caso Eagle S en octubre 2025 por UNCLOS Art. 97(1).",
    respuesta_otan: "Baltic Sentry lanzado por Mark Rutte en Helsinki el 14-01-2025: fragatas, aeronaves de patrulla marítima y drones navales para proteger infraestructura submarina crítica. Mensaje de disuasión: 'los capitanes deben entender que las amenazas potenciales tendrán consecuencias, incluyendo posible abordaje, incautación y arresto'.",
    matsu_taiwan_comparativo: "Febrero 2023: dos cables de Matsu cortados en una semana; barco pesquero chino (02-02) y carguero chino (08-02). Taiwán reportó 27 cortes en 5 años. Patrón de presión zona gris sobre conectividad insular sin acción estatal atribuible.",
  },
  conclusionesTablero: [
  "Dos chokepoints dominan el registro de riesgo: 9 de 12 sistemas cruzan Mar Rojo/Bab el-Mandeb/Suez; 2 son bálticos. Ambos corredores han producido fallas simultáneas multi-cable en los últimos 30 meses.",
  "El tiempo de reparación, no la frecuencia de corte, es la variable estratégica. Reparaciones en Mar Rojo: de 3 semanas (PEACE, mar 2025) a 5 meses (AAE-1, feb 2024). En el Báltico: 10-11 días.",
  "La atribución sigue sin resolverse legalmente. En el Báltico, las dos causas penales de mayor perfil produjeron una declaración de no culpable (NewNew Polar Bear) y una desestimación jurisdiccional (Eagle S). En el Mar Rojo, ningún perpetrador confirmado para los cortes de marzo o septiembre 2025.",
  "La competencia de cadena de suministro es ahora parte del riesgo. La adjudicación de SMW6 a SubCom sobre HMN Tech (oferta china más baja) y la construcción china de PEACE marcan el corredor como terreno industrial disputado, no solo aguas disputadas."
],
  tags: ['Cables submarinos', '12 cables', 'Mar Rojo', 'Bab el-Mandeb', 'Báltico', 'UNCLOS', 'Baltic Sentry', 'Infraestructura crítica'],
  close: 'GEOPÓLEM. Bienvenidos al tablero.',
};

/* ========================================================================
   WAICO · Investigación especial — la arquitectura física de la IA
   Ficha del episodio largo de la Sala Situacional. La página estática
   ./waico/index.html mantiene el expediente completo (29 fundadores,
   hipótesis y fuentes); aquí vive la ficha del episodio para la app.
   ======================================================================== */
export const WAICO_INVESTIGACION = {
  id: 'waico-arquitectura-ia',
  slug: 'waico-la-arquitectura-fisica-de-la-inteligencia-artificial',
  category: 'tecnologia',
  tone: 'cyan',
  eyebrow: 'Sala Situacional · Investigación especial',
  eyebrowEn: 'Situation Room · Special investigation',
  status: 'Episodio publicado',
  statusEn: 'Episode published',
  title: 'WAICO: la arquitectura física de la inteligencia artificial',
  titleEn: 'WAICO: the physical architecture of artificial intelligence',
  subtitle: 'Una investigación GEOPÓLEM sobre el cruce entre inteligencia artificial, cables submarinos, energía, chips, Ormuz, cripto, remesas y gobernanza global.',
  subtitleEn: 'A GEOPÓLEM investigation into the intersection of artificial intelligence, submarine cables, energy, chips, Hormuz, crypto, remittances and global governance.',
  categoryLabel: 'Tecnología · Infraestructura · Gobernanza',
  categoryLabelEn: 'Technology · Infrastructure · Governance',
  phrase: 'No es conspiración. Es arquitectura.',
  phraseEn: 'This is not conspiracy. It is architecture.',
  youtube: {
    id: '3w6nY_b_1-Y',
    url: 'https://www.youtube.com/watch?v=3w6nY_b_1-Y',
    videoTitle: 'WAICO: la jugada de China que nadie está mirando',
    label: 'Ver episodio completo en YouTube',
    labelEn: 'Watch the full episode on YouTube',
  },
  dossierUrl: './waico/index.html',
  summary: 'WAICO importa porque desplaza la discusión sobre inteligencia artificial desde los modelos hacia la infraestructura que los sostiene. La IA depende de cables submarinos, electricidad, chips, centros de datos, minerales, pagos y reglas. El movimiento de China debe leerse junto a la competencia por la conectividad, la energía y la gobernanza global.',
  summaryEn: 'WAICO matters because it shifts the debate on artificial intelligence away from models and towards the infrastructure that sustains them. AI depends on submarine cables, electricity, chips, data centres, minerals, payments and rules. China’s move must be read alongside the competition over connectivity, energy and global governance.',
  notNews: 'No es conspiración. Es arquitectura.',
  notNewsEn: 'Not conspiracy. Architecture.',
  judgments: [
    {
      body: 'WAICO no debe analizarse solo como una organización de IA, sino como una pieza de arquitectura geopolítica.',
      bodyEn: 'WAICO should not be analysed only as an AI organisation, but as a piece of geopolitical architecture.',
    },
    {
      body: 'La infraestructura física de internet —cables submarinos, energía y centros de datos— se vuelve central en la competencia tecnológica.',
      bodyEn: 'The physical infrastructure of the internet — submarine cables, energy and data centres — becomes central to technological competition.',
    },
    {
      body: 'La conexión con Ormuz, pagos, cripto y remesas revela que el tablero no es solo digital: es energético, financiero y marítimo.',
      bodyEn: 'The link to Hormuz, payments, crypto and remittances reveals a board that is not only digital: it is energy-based, financial and maritime.',
    },
    {
      body: 'La disputa real no es únicamente por mejores modelos, sino por quién controla las condiciones materiales de la inteligencia artificial.',
      bodyEn: 'The real dispute is not only about better models, but about who controls the material conditions of artificial intelligence.',
    },
  ],
  layers: [
    { label: 'Infraestructura', labelEn: 'Infrastructure',   body: 'Cables submarinos · centros de datos · energía', bodyEn: 'Submarine cables · data centres · energy' },
    { label: 'Poder económico', labelEn: 'Economic power',   body: 'Chips · minerales · pagos · remesas',            bodyEn: 'Chips · minerals · payments · remittances' },
    { label: 'Gobernanza',      labelEn: 'Governance',       body: 'WAICO · Pax Silica · reglas globales',          bodyEn: 'WAICO · Pax Silica · global rules' },
  ],
  chapters: [
    { t: '00:00', label: 'La IA no vive en la nube',            labelEn: 'AI does not live in the cloud' },
    { t: '01:00', label: 'Por qué WAICO importa ahora',         labelEn: 'Why WAICO matters now' },
    { t: '02:30', label: 'Cables submarinos: el internet físico', labelEn: 'Submarine cables: the physical internet' },
    { t: '04:00', label: 'Energía, chips y centros de datos',   labelEn: 'Energy, chips and data centres' },
    { t: '05:30', label: 'Ormuz, cripto, remesas y pagos',      labelEn: 'Hormuz, crypto, remittances and payments' },
    { t: '07:00', label: 'Pax Silica y la respuesta estadounidense', labelEn: 'Pax Silica and the US response' },
    { t: '09:00', label: 'Noopolitik: quién fija las reglas',   labelEn: 'Noopolitik: who sets the rules' },
    { t: '11:00', label: 'No es conspiración. Es arquitectura', labelEn: 'Not conspiracy. Architecture' },
    { t: '12:00', label: 'Cierre GEOPÓLEM',                     labelEn: 'GEOPÓLEM close' },
  ],
  editorialNote: 'Esta investigación no plantea un plan oculto. Describe una arquitectura: infraestructura física, energía, cadenas de suministro y reglas que ya existen y pueden observarse en fuentes abiertas.',
  editorialNoteEn: 'This investigation does not posit a hidden plan. It describes an architecture: physical infrastructure, energy, supply chains and rules that already exist and can be observed in open sources.',
  vectors: ['Inteligencia artificial', 'Cables submarinos', 'Energía', 'Chips', 'Ormuz', 'Gobernanza global'],
  tags: ['WAICO', 'Inteligencia artificial', 'China', 'Cables submarinos', 'Ormuz', 'Energía', 'Semiconductores', 'Pax Silica', 'OSINT'],
  close: 'GEOPÓLEM. Bienvenidos al tablero.',
};
