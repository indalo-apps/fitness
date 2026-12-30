// © 2026 Carlos Moreno Otto. Pruebas de Fitness: node tests/prueba.js (necesita playwright y axe-core)
const {chromium}=require("playwright"),fs=require("fs"),http=require("http"),path=require("path"),cp=require("child_process");
const R=path.join(__dirname,".."),AXE=fs.readFileSync(require.resolve("axe-core"),"utf8"),CAP=process.env.CAPTURAS;
const T={".html":"text/html",".svg":"image/svg+xml",".js":"text/javascript",".css":"text/css",".png":"image/png",".woff2":"font/woff2",".webp":"image/webp",".json":"application/json",".webmanifest":"application/manifest+json"};
let ver=null,bien=0,mal=0;const ok=(c,t)=>{c?bien++:(mal++,console.log("✗ "+t))};
const DIA=864e5,hace=n=>Date.now()-n*DIA;
(async()=>{
 ok(cp.spawnSync("node",[path.join(R,"herramientas/sellar.js"),"--comprobar"]).status===0,"sellado al día");
 const srv=http.createServer((q,r)=>{let f=decodeURIComponent(q.url.split("?")[0]);if(f.endsWith("/"))f+="index.html";const a=path.join(R,f);if(ver&&f==="/version.json"){r.end(JSON.stringify({version:ver}));return}if(!fs.existsSync(a)){r.statusCode=404;r.end();return}
   let c=fs.readFileSync(a);r.setHeader("content-type",T[path.extname(a)]||"text/plain");if(ver&&f==="/index.html")c=c.toString().replace(/(app-version" content=")[^"]+/,"$1"+ver);r.end(c)}).listen(0);
 const U=`http://localhost:${srv.address().port}/`,b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{});
 const errs=[];const pagina=async x=>{const p=await x.newPage();p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>{if(m.type()==="error"&&!/Failed to load|ERR_/.test(m.text()))errs.push(m.text())});await p.clock.install();await p.goto(U);return p};
 const nueva=async(o={})=>pagina(await b.newContext({viewport:{width:390,height:844},locale:"es-ES",reducedMotion:"reduce",...o}));
 const A=(p,a)=>p.click(`[data-a="${a}"]`),mira=async(p,id)=>{const f=await p.$(`[data-dest="${id}"]`);if(f)await f.click()},E=async(p,a,id)=>{await mira(p,id);await p.click(`[data-a="${a}"][data-ej="${id}"]`);if(a==="prueba"&&await p.$('[data-a="prueba-ya"]'))await A(p,"prueba-ya")},espera=p=>p.clock.runFor(600),txt=(p,s)=>p.innerText(s),foto=async(p,n)=>{if(CAP)await p.screenshot({path:`${CAP}/${n}.png`})};
 const entra=async(p,a,id)=>{await E(p,a,id);await espera(p);if(await p.$('[data-a="salta"]')){await A(p,"salta");await espera(p)}};
 const escribe=async(p,k,n)=>{if(await p.$(`#${k}-m`)){await p.fill(`#${k}-m`,String(Math.floor(n/60)));await p.fill(`#${k}-s`,String(n%60))}else await p.fill("#"+k,String(n))};
 const toca=async p=>{await A(p,"cuenta");await p.clock.runFor(350)};
 const S=p=>p.evaluate(()=>JSON.parse(localStorage["fitness.v1"]||"null"));
 const pon=async(p,o)=>{await p.evaluate(o=>{localStorage.removeItem("fitness.v1.curso");localStorage["fitness.v1"]=JSON.stringify(o)},o);await p.reload()};
 // Una sesión entera pulsando «Serie hecha» (cada serie, lo previsto), hasta la pantalla final
 const sesion=async(p,id,n=4)=>{await entra(p,"empezar",id);for(let i=0;i<n;i++){await A(p,"hecha");await espera(p);if(i<n-1){await A(p,"ya");await espera(p)}}};
 const axe=async(p,n)=>{await p.evaluate(AXE);const r=await p.evaluate(()=>axe.run(document,{runOnly:["wcag2a","wcag2aa","wcag21aa","wcag22aa","best-practice"]}));r.violations.forEach(v=>console.log("  axe",n,v.id,v.nodes.slice(0,3).map(x=>x.target+" "+x.failureSummary).join(" | ")));ok(!r.violations.length,"axe "+n);
   const mide=await p.evaluate(()=>({ancho:document.documentElement.scrollWidth<=innerWidth&&(!document.querySelector(".ses")||document.querySelector("#sesion").scrollWidth<=innerWidth),peq:[...document.querySelectorAll("button,a.btn")].filter(e=>e.offsetParent&&!e.closest("[inert]")).filter(e=>{const r=e.getBoundingClientRect();return r.width<43.5||r.height<43.5}).map(e=>e.outerHTML.slice(0,80))}));ok(mide.ancho,"sin desplazamiento lateral "+n);ok(!mide.peq.length,"44 px "+n+" "+mide.peq)};
 let p=await nueva();
 // Sin nada: cinco ejercicios sin empezar
 ok((await p.$$(".ej.k-nuevo,.fila-ej.k-nuevo")).length===5&&(await p.$$(".fila-ej")).length===4,"cinco ejercicios sin empezar: uno en la portada y cuatro en la lista");
 ok((await p.$$("#app .btn.pri")).length===1,"un solo botón principal en Hoy");ok(await p.evaluate(()=>{const i=document.querySelector(".hero");return i.complete&&i.naturalWidth===1200}),"la ilustración se ve");
 ok(await p.getAttribute("html","data-theme")==="dark","de fábrica, aspecto oscuro");
 {const m=await p.evaluate(async()=>{const r=[];for(const e of document.querySelectorAll(".pic")){const s=getComputedStyle(e),u=(s.maskImage||s.webkitMaskImage).match(/url\("([^"]+)"\)/);r.push(!!u&&(await fetch(u[1])).ok&&e.getBoundingClientRect().width>=48)}return r});ok(m.length===4&&m.every(Boolean),"los iconos de los ejercicios cargan y miden 48 px: "+m)}
 ok(await p.evaluate(()=>[...document.querySelectorAll("#app *")].every(e=>getComputedStyle(e).borderTopStyle!=="dashed")),"sin bordes discontinuos");
 ok((await p.$$(".dias i")).length===7,"la semana tiene siete días");
 await p.evaluate(()=>{localStorage["fitness.v1.pref"]='{"theme":"auto","series":5}'});await p.reload();ok(await p.getAttribute("html","data-theme")==="dark","el «automático» de fábrica de antes pasa a oscuro");
 await p.click('[data-tab="ajustes"]');ok(await p.$('[data-pref="series"][data-v="5"][aria-pressed="true"]'),"y conserva los demás ajustes");await p.click('[data-pref="theme"][data-v="auto"]');await p.reload();ok(!(await p.getAttribute("html","data-theme")),"si se elige automático, sigue al móvil");
 await p.evaluate(()=>localStorage.removeItem("fitness.v1.pref"));await p.reload();
 await p.click('[data-dest="dominadas"]');ok(/dominadas/i.test(await txt(p,".ej h2"))&&/dominadas/.test(await p.getAttribute(".hero","src"))&&(await p.$$(".fila-ej")).length===4,"tocar un ejercicio de la lista lo pone en la portada");await p.reload();await foto(p,"hoy-vacio");
 for(const th of ["light","dark"])for(const t of ["hoy","cal","progreso","ajustes"]){await p.click('[data-tab="ajustes"]');await p.click(`[data-pref="theme"][data-v="${th}"]`);await p.click(`[data-tab="${t}"]`);await axe(p,t+" vacío "+th)}
 await p.click('[data-tab="ajustes"]');await p.click('[data-pref="theme"][data-v="light"]');await p.click('[data-tab="hoy"]');
 // Prueba de máximo: contar, restar una, salir a medias, seguir, apuntar el número
 await p.click('[data-a="prueba"][data-ej="flexiones"]');ok(/75 % de tu máximo/.test(await txt(p,"#sheet"))&&/No es consejo médico/.test(await txt(p,"#sheet"))&&await p.isHidden("#sesion"),"antes de la primera prueba, qué es y el aviso");await axe(p,"primera prueba");await A(p,"prueba-ya");await espera(p);ok(await p.$("#pre-n")&&!(await p.$('[data-a="cuenta"]')),"al empezar, cuenta atrás");await axe(p,"cuenta atrás");
 await p.clock.runFor(700);ok(await txt(p,"#pre-n")==="2","la cuenta atrás baja: "+await txt(p,"#pre-n"));await p.clock.runFor(2100);ok(!(await p.$("#pre-n"))&&await txt(p,".disco b")==="0","a los 3 segundos empieza");await espera(p);await axe(p,"prueba");for(let i=0;i<3;i++)await toca(p);ok(await txt(p,".disco b")==="3","la prueba cuenta hacia arriba");
 await A(p,"cuenta");await A(p,"cuenta");ok(await txt(p,".disco b")==="4","dos toques seguidos cuentan como uno");await p.clock.runFor(350);
 await A(p,"menos");ok(await txt(p,".disco b")==="3","−1 quita una");await foto(p,"prueba");
 await A(p,"salir");await espera(p);await p.reload();ok(/a medias/.test(await txt(p,"#app"))&&/Llevas 3 flexiones/.test(await txt(p,"#app")),"prueba a medias");await axe(p,"a medias");
 await A(p,"seguir");await espera(p);await A(p,"hecha");await espera(p);await axe(p,"fin prueba");ok(await p.inputValue("#num")==="3","la prueba lleva la cuenta");
 await p.fill("#num","");await A(p,"guardar");ok(/Escribe un número/.test(await txt(p,"#num-mal")),"pide un número");await p.fill("#num","20");await A(p,"guardar");await espera(p);
 ok(/4 series de 15/.test(await txt(p,'[data-dest="flexiones"]'))&&/Hecho hoy/.test(await txt(p,'[data-dest="flexiones"]'))&&/hecho por hoy/i.test(await txt(p,".ej h2"))&&/Pasado mañana[\s\S]*Flexiones/.test(await txt(p,".prox"))&&!(await p.$(".portada .btn")),"series al 75 % del máximo (20 → 15)");ok(/75 %/.test(await txt(p,"#toast"))&&/Mañana descansas/.test(await txt(p,"#toast")),"lo dice al guardar");await axe(p,"hecho por hoy");await foto(p,"hoy-tras-prueba");
 // Sesión entera: tocar el círculo o la zona, terminar antes, descanso, a medias, atrás y última serie libre
 await entra(p,"empezar","flexiones");await axe(p,"serie");await foto(p,"serie");ok(/Serie 1 de 4/.test(await txt(p,".ses-c")),"serie 1 de 4");
 await toca(p);ok(await txt(p,".disco b")==="14","contar tocando el círculo");await p.click(".centro .hint");await p.clock.runFor(350);ok(await txt(p,".disco b")==="13","también cuenta tocar fuera del círculo");
 ok(/Terminar con 2/.test(await txt(p,'[data-a="hecha"]')),"terminar antes");await A(p,"hecha");ok(await p.$("#seg"),"empieza el descanso");
 await A(p,"ya");ok(await p.$("#seg"),"un segundo toque inmediato no se salta el descanso");
 ok(/^(1:00|0:59)$/.test(await txt(p,"#seg")),"descanso de 1:00");await p.clock.runFor(20000);await axe(p,"descanso");await foto(p,"descanso");
 await A(p,"mas15");ok(/^0:5[3-5]$/.test(await txt(p,"#seg")),"+15 s: "+await txt(p,"#seg"));
 await p.clock.runFor(56000);ok(await txt(p,".disco b")==="15","al acabar el descanso llega la serie 2");await espera(p);
 await A(p,"hecha");await p.click('[data-aj="1"][data-d="-1"]');await A(p,"salir");await espera(p);await p.reload();ok(/a medias/.test(await txt(p,"#app"))&&/Llevas 2 de 4 series/.test(await txt(p,"#app")),"sesión a medias");
 await A(p,"seguir");await espera(p);await A(p,"ya");await espera(p);ok(/Serie 3 de 4/.test(await txt(p,".ses-c")),"sigue por la serie 3");
 await p.goBack();ok(await p.isHidden("#sesion"),"atrás sale de la sesión");await espera(p);await A(p,"seguir");await espera(p);
 await A(p,"hecha");await espera(p);await A(p,"ya");await espera(p);ok(await txt(p,".disco b")==="0"&&/mínimo 15/.test(await txt(p,".disco")),"la última serie cuenta hacia arriba, con mínimo");await foto(p,"ultima");
 await toca(p);await toca(p);await A(p,"hecha");await espera(p);ok(/Sesión hecha/i.test(await txt(p,"#fin-t"))&&/Sin completar/.test(await txt(p,"#que")),"sin completar: repetirá");
 for(let i=0;i<13;i++)await p.click('[data-aj="0"][data-d="1"]');await p.click('[data-aj="1"][data-d="1"]');for(let i=0;i<13;i++)await p.click('[data-aj="3"][data-d="1"]');
 ok(/Sesión completa/i.test(await txt(p,"#fin-t"))&&/1 de 3 para subir/.test(await txt(p,"#que")),"corregida, cuenta para subir");ok(await p.$(".sello")&&/60\s*flexiones/.test(await txt(p,".ses .tres"))&&/4 de 4/.test(await txt(p,".ses .tres")),"el final enseña el resumen de la sesión");await axe(p,"fin");await foto(p,"fin");
 await A(p,"guardar");await espera(p);let s=await S(p);ok(s.log.length===2&&s.log[1].hechas.join()==="15,15,15,15"&&s.E.flexiones.bien===1,"sesión guardada");
 // Doble toque al cerrar: el segundo no pulsa lo de debajo; salir sin hacer nada no deja nada a medias; atrás no se queda muerto
 await entra(p,"prueba","dominadas");await A(p,"salir");await E(p,"prueba","dominadas");ok(await p.isHidden("#sesion"),"el segundo toque tras cerrar no abre nada");await espera(p);
 ok(!/a medias/.test(await txt(p,"#app")),"salir sin hacer nada no deja nada a medias");
 await p.waitForFunction(()=>history.state===null);await p.goBack();ok(p.url()==="about:blank","tras Salir, atrás no se queda sin hacer nada");await p.goto(U);
 // Subir, subir dos y bajar
 const base=(o)=>({v:1,E:{flexiones:{base:15,...o}},log:[{t:hace(3),ej:"flexiones",plan:[50],hechas:[20],prueba:true},{t:hace(2),ej:"flexiones",plan:[15,15,15,15],hechas:[15,15,15,15]}]});
 await pon(p,base({bien:2,sobra:2}));ok(/Hoy toca/.test(await txt(p,".ej .chip"))&&await p.$('.ej.k-toca [data-a="empezar"].pri'),"dos días después, hoy toca");await foto(p,"hoy-toca");await axe(p,"hoy con datos");
 await sesion(p,"flexiones");ok(/subes a 16/.test(await txt(p,"#que")),"tres completas: sube una");for(let i=0;i<3;i++)await p.click('[data-aj="3"][data-d="1"]');ok(/subes a 17/.test(await txt(p,"#que")),"si sobra en las tres, sube dos");
 await A(p,"guardar");await espera(p);s=await S(p);ok(s.E.flexiones.base===17&&s.E.flexiones.bien===0,"sube a 17");
 await pon(p,base({mal:1}));await sesion(p,"flexiones");await p.click('[data-aj="0"][data-d="-1"]');ok(/bajas a 14/.test(await txt(p,"#que")),"dos sin completar: baja una");await A(p,"guardar");await espera(p);s=await S(p);ok(s.E.flexiones.base===14&&s.E.flexiones.mal===0,"baja a 14");
 // Descanso y prueba cada dos semanas
 let o=base({});o.log[1].t=hace(1);await pon(p,o);ok(/Hoy descansas/.test(await txt(p,'[data-dest="flexiones"]')),"el descanso se lee en la lista");ok(/hoy descansas/i.test(await txt(p,".resumen h2"))&&/Mañana[\s\S]*Flexiones/.test(await txt(p,".prox"))&&!(await p.$("#app .btn.pri"))&&(await p.$$(".fila-ej")).length===5,"día de descanso: la portada lo dice, enseña lo de mañana y no pide otra prueba");await axe(p,"descanso del día");await foto(p,"dia-descanso");await mira(p,"flexiones");ok(/Hoy descansas/.test(await txt(p,".ej .chip"))&&!(await p.$('.ej [data-a="empezar"].pri')),"al día siguiente, descanso");
 o=base({});o.log[0].t=hace(15);await pon(p,o);ok(/Toca prueba/.test(await txt(p,".ej .chip"))&&await p.$('.ej [data-a="prueba"].pri'),"a las dos semanas toca prueba");await axe(p,"toca prueba");
 await entra(p,"prueba","flexiones");await A(p,"hecha");await espera(p);await p.fill("#num","18");await A(p,"guardar");await espera(p);s=await S(p);ok(s.E.flexiones.base===15,"una prueba más baja no baja las series si se van completando");
 await entra(p,"prueba","flexiones");await A(p,"hecha");await espera(p);await p.fill("#num","50");await A(p,"guardar");await espera(p);s=await S(p);await mira(p,"flexiones");ok(s.E.flexiones.base===37&&/Meta conseguida/.test(await txt(p,".ej")),"prueba de 50: series de 37 y meta conseguida");
 // Plancha: se mide en segundos
 await pon(p,{v:1,E:{},log:[]});await entra(p,"prueba","plancha");await axe(p,"prueba plancha");await A(p,"arranca");await p.clock.runFor(2000);ok(/Prepárate/.test(await txt(p,".disco")),"5 segundos para colocarse");
 await p.clock.runFor(3300+40000);ok(/^0:4[01]$/.test(await txt(p,"#crono")),"el reloj cuenta: "+await txt(p,"#crono"));await foto(p,"plancha");await A(p,"para");await espera(p);
 ok(await p.inputValue("#num-m")==="0"&&/^4[01]$/.test(await p.inputValue("#num-s")),"la prueba apunta minutos y segundos");await escribe(p,"num",40);await A(p,"guardar");await espera(p);ok(/4 series de 0:30/.test(await txt(p,'[data-dest="plancha"].k-hecho')),"plancha: series de 0:30 (75 % de 40, de 5 en 5)");
 await entra(p,"empezar","plancha");await A(p,"arranca");await p.clock.runFor(5000+30600);ok(await p.$("#seg"),"al cumplir el tiempo empieza el descanso");await espera(p);await A(p,"ya");await espera(p);
 await A(p,"arranca");await p.clock.runFor(5200+10000);await A(p,"para");await espera(p);await A(p,"ya");await espera(p);await A(p,"arranca");await p.clock.runFor(5000+30600);await espera(p);await A(p,"ya");await espera(p);
 await A(p,"arranca");await p.clock.runFor(5200+33000);ok(/mínimo hecho/.test(await txt(p,".disco")),"la última avisa al pasar el mínimo");await A(p,"para");await espera(p);await axe(p,"fin plancha");
 await A(p,"guardar");await espera(p);s=await S(p);ok(s.log[1].hechas[0]===30&&s.log[1].hechas[1]>=9&&s.log[1].hechas[1]<=11&&s.log[1].hechas[3]>=32,"plancha guardada: "+s.log[1].hechas);
 // Calendario y racha
 o={v:1,E:{flexiones:{base:15},plancha:{base:30}},log:[10,5,2,0].map(n=>({t:hace(n),ej:"flexiones",plan:[15,15,15,15],hechas:[15,15,15,15]})).concat([{t:hace(0)+1,ej:"plancha",plan:[120],hechas:[40],prueba:true}])};
 await pon(p,o);ok(/Racha: 3\s*entrenos/.test(await txt(p,".racha"))&&/1 día esta semana|[2-7] días esta semana/.test(await txt(p,".semana")),"racha de 3 (se corta con más de 3 días sin entrenar)");
 await p.click('[data-tab="cal"]');ok(/★/.test(await txt(p,".cd.si.hoy"))&&(await p.$$(".cd.si.hoy .pts i")).length===2&&/F\s*P/.test(await txt(p,".cd.si.hoy .pts"))&&/Flexiones, Plancha; con prueba de Plancha/.test(await p.evaluate(()=>document.querySelector(".cd.si.hoy").textContent)),"hoy: prueba y dos iniciales, F y P");ok(await p.$$eval(".cd.si:not(.hoy)",l=>l.every(e=>e.querySelector(".pic.sil"))),"un solo ejercicio: su silueta");await axe(p,"calendario");await foto(p,"calendario");
 ok(/3\s*entrenos\s*racha actual/.test(await txt(p,".tres"))&&/3\s*entrenos\s*mejor racha/.test(await txt(p,".tres")),"calendario: racha actual y mejor racha");
 await p.click(".cd.si.hoy");ok((await p.$$("#sheet .reg")).length===2,"el día enseña lo que se hizo");await axe(p,"hoja día");await p.click(".xbtn");
 ok(await p.isDisabled('[data-a="mes-sig"]'),"no pasa del mes actual");const m0=await txt(p,"#cal-t");await A(p,"mes-ant");ok(await txt(p,"#cal-t")!==m0&&await p.isEnabled('[data-a="mes-sig"]'),"mes anterior");await A(p,"mes-sig");ok(await txt(p,"#cal-t")===m0,"y vuelve");
 await A(p,"leyenda");ok(/se corta si pasan más de 3/i.test(await txt(p,"#sheet")),"la explicación está en el botón de información");await axe(p,"leyenda");await p.click(".xbtn");
 await A(p,"ver-anio");ok((await p.$$(".ma")).length===12&&await p.$(".ma .n2"),"vista de año: doce meses, y hoy cuenta dos ejercicios");
 {const dias=await p.evaluate(()=>[...new Set(JSON.parse(localStorage["fitness.v1"]).log.map(r=>new Date(r.t)).filter(d=>d.getFullYear()===new Date().getFullYear()).map(d=>d.toDateString()))].length);ok(await p.$$eval(".ma .cu i",l=>l.filter(e=>/n[123]/.test(e.className)).length)===dias&&new RegExp("^"+dias+"\\s").test((await txt(p,".tres")).trim()),"el año cuenta "+dias+" días")}
 await axe(p,"año");await foto(p,"anio");ok(await p.isDisabled('[data-a="anio-sig"]'),"no pasa del año actual");await A(p,"anio-ant");ok(await txt(p,"#cal-t")===String(new Date().getFullYear()-1)&&!(await p.$(".ma:disabled")),"año anterior");
 await p.click('[data-mes="2"]');ok(/marzo de/i.test(await txt(p,"#cal-t"))&&(await txt(p,"#cal-t")).includes(String(new Date().getFullYear()-1)),"tocar un mes lo abre: "+await txt(p,"#cal-t"));await p.click('[data-tab="cal"]');
 {const o2={...o,log:[30,28,26,24,22].map(n=>({t:hace(n),ej:"flexiones",plan:[15,15,15,15],hechas:[15,15,15,15]})).concat(o.log)};await pon(p,o2);await p.click('[data-tab="cal"]');ok(/3\s*entrenos\s*racha actual/.test(await txt(p,".tres"))&&/5\s*entrenos\s*mejor racha/.test(await txt(p,".tres")),"la mejor racha recuerda una racha antigua más larga");await pon(p,o)}
 // Progreso
 await p.click('[data-tab="progreso"]');ok(/240/.test(await txt(p,".cifras"))&&(await p.$$(".reg")).length===4&&await txt(p,".record b")==="15","progreso de flexiones");
 ok(/Insignias: 1 de 7/.test(await txt(p,"#app"))&&await p.$(".evo svg")&&/0 %\s*desde el primer día/.test(await txt(p,".comp")),"insignias, evolución y mejora");
 ok(await p.evaluate(()=>new Set([...document.querySelectorAll("[data-ejp]")].map(b=>b.getBoundingClientRect().top)).size===1),"los ejercicios de Progreso caben en una fila");ok(/Abdominales/.test(await txt(p,'[data-ejp="abdominales"]')),"cada icono de Progreso lleva su nombre");await axe(p,"progreso");await foto(p,"progreso");
 await p.click('[data-ejp="plancha"]');ok(/0:40/.test(await txt(p,".record")),"progreso de plancha");await p.click("[data-borra]");await A(p,"si");ok(/Aquí verás/.test(await txt(p,"#app")),"borrar un registro");
 // Ajustes: series, ejercicio oculto, meta y series a mano, fuentes
 await p.click('[data-tab="ajustes"]');await p.click('[data-sw="tic"]');ok(await p.getAttribute('[data-sw="tic"]',"aria-checked")==="false"&&await p.evaluate(()=>JSON.parse(localStorage["fitness.v1.pref"]).tic===false),"interruptor de sonido al contar");await p.click('[data-sw="tic"]');
 await p.click('[data-pref="series"][data-v="5"]');await p.click('[data-ajej="dominadas"]');await axe(p,"hoja ejercicio");await p.click('[data-ver="0"]');await p.click("[data-guarda-ej]");
 await p.click('[data-ajej="flexiones"]');await p.fill("#ej-meta","0");await p.click("[data-guarda-ej]");ok(/En la meta, escribe un número entero/.test(await txt(p,"#ej-mal")),"meta mal escrita avisa");await p.fill("#ej-meta","60");await p.fill("#ej-base","1.5");await p.click("[data-guarda-ej]");ok(/En «Por serie»/.test(await txt(p,"#ej-mal")),"y si lo malo es la serie, lo dice");await p.fill("#ej-base","20");await p.click("[data-guarda-ej]");
 await A(p,"fuentes");ok(/Indiana/.test(await txt(p,"#sheet"))&&/Hundred Pushups/.test(await txt(p,"#sheet")),"método y fuentes");await axe(p,"fuentes");await p.click(".xbtn");await axe(p,"ajustes con datos");
 await p.click('[data-tab="hoy"]');await mira(p,"flexiones");ok(/5 series de 20/i.test(await txt(p,".ej"))&&!(await p.$('[data-dest="dominadas"]'))&&/de 60/.test(await txt(p,".ej")),"ajustes aplicados");
 // Copia, borrar y restaurar; archivo ajeno; copia de la app Flexiones
 await p.click('[data-tab="ajustes"]');const [d]=await Promise.all([p.waitForEvent("download"),A(p,"copia")]);const copia=fs.readFileSync(await d.path());ok(JSON.parse(copia).pref.series===5,"la copia lleva los ajustes");
 await p.waitForFunction(()=>/Última copia: hoy/.test(document.querySelector("#app").innerText));ok(true,"Ajustes dice cuándo fue la última copia");
 await A(p,"borrar-todo");await A(p,"si");ok((await S(p)).log.length===0,"borrar todo");await p.click('[data-pref="series"][data-v="3"]');
 await p.setInputFiles("#arch",{name:"a.json",mimeType:"application/json",buffer:Buffer.from('{"x":1}')});await p.waitForFunction(()=>/no es una copia/.test(document.querySelector("#toast").textContent));ok(true,"archivo ajeno");
 await p.setInputFiles("#arch",{name:"c.json",mimeType:"application/json",buffer:copia});await A(p,"si");s=await S(p);ok(s.log.length===4&&s.E.flexiones.meta===60&&!s.E.dominadas.ver&&await p.$('[data-pref="series"][data-v="5"][aria-pressed="true"]'),"copia restaurada, con sus ajustes");
 const vieja={app:"flexiones",version:"1.1",datos:{v:2,plan:[[2,3,4,3,2]],dia:1,log:[{t:hace(1),dia:1,plan:[2,3,4,3,2],hechas:[2,3,4,3,2]},{t:hace(0),dia:1,plan:[50],hechas:[12],prueba:true}]}};
 await p.setInputFiles("#arch",{name:"f.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(vieja))});await A(p,"si");s=await S(p);ok(s.log.length===2&&s.log[0].ej==="flexiones"&&s.E.flexiones.base===9,"copia de Flexiones: se trae y calcula las series");
 // Lo guardado por Flexiones en este navegador se trae solo la primera vez
 await p.evaluate(v=>{Object.keys(localStorage).filter(k=>k.startsWith("fitness")).forEach(k=>localStorage.removeItem(k));localStorage["flexiones.v1"]=JSON.stringify(v)},vieja.datos);await p.reload();await p.clock.runFor(800);
 s=await S(p);ok(s&&s.log.length===2&&/Hemos traído tus 2/.test(await txt(p,"#toast")),"trae lo de Flexiones al estrenarla");
 // Datos dañados
 await p.evaluate(()=>{localStorage["fitness.v1"]='{"E":{"flexiones":{"base":"<img>","meta":-4},"x":3},"log":[{"t":"x"},7,{"t":1e20,"ej":"flexiones","plan":[1],"hechas":[1]}]}';localStorage["fitness.v1.curso"]='{"ej":"plancha","plan":[2],"hechas":[2],"fase":"serie"}';localStorage["fitness.v1.pref"]='{"series":99,"theme":"x"}'});await p.reload();ok((await p.$$(".ej.k-nuevo,.fila-ej.k-nuevo")).length===5,"datos dañados no rompen");await p.evaluate(()=>localStorage.removeItem("fitness.v1.pref"));
 // Dos ventanas: lo cambiado en otra mientras se entrena no se pierde
 await pon(p,base({}));const p2=await pagina(p.context());await entra(p,"empezar","flexiones");
 await p2.click('[data-tab="ajustes"]');await p2.click('[data-ajej="abdominales"]');await p2.fill("#ej-meta","77");await p2.click("[data-guarda-ej]");await p2.close();
 for(let i=0;i<4;i++){await A(p,"hecha");await espera(p);if(i<3){await A(p,"ya");await espera(p)}}await A(p,"guardar");await espera(p);s=await S(p);ok(s.E.abdominales.meta===77&&s.log.length===3,"dos ventanas: no se pisa lo de la otra");
 await p.evaluate(()=>localStorage.clear());await p.reload();
 // Sin conexión y actualización
 await p.evaluate(()=>navigator.serviceWorker.ready);await p.reload();await p.waitForFunction(()=>navigator.serviceWorker.controller);await p.context().setOffline(true);await p.reload();ok(/hoy/i.test(await txt(p,"h1"))&&await p.evaluate(()=>document.querySelector(".hero").naturalWidth===1200),"sin conexión, con su ilustración");await p.context().setOffline(false);
 await entra(p,"prueba","flexiones");await toca(p);ver="9.9";await p.clock.runFor(95000);await p.waitForTimeout(300);await p.clock.runFor(4000);ok(await p.isVisible("#sesion"),"no se actualiza en mitad de la sesión");
 await A(p,"salir");await p.clock.runFor(4500);await p.waitForFunction(()=>document.querySelector('meta[name="app-version"]').content==="9.9",null,{timeout:8000}).then(()=>ok(true),()=>ok(false,"se actualiza al salir"));ver=null;
 await p.context().close();
 // iPhone pequeño, letra muy grande y horizontal
 p=await nueva({viewport:{width:375,height:667},isMobile:true,hasTouch:true,userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Mobile/15E148 Safari/604.1"});
 ok(/Instálala/.test(await txt(p,"#app"))&&/iPhone/.test(await txt(p,".install-banner")),"aviso de instalar");await foto(p,"iphone");await p.click("#ib-how");ok(/iOS 27/.test(await txt(p,"#sheet"))&&/tres rayas/.test(await txt(p,"#sheet")),"ayuda iOS 27");await axe(p,"instalar");await p.click(".xbtn");await p.click("#ib-x");
 await pon(p,base({}));const cabe=()=>p.evaluate(()=>{const s=document.querySelector("#sesion");return s.scrollHeight<=s.clientHeight+1});
 await entra(p,"empezar","flexiones");ok(await cabe(),"la serie cabe sin bajar");await A(p,"hecha");await espera(p);ok(await cabe(),"el descanso cabe sin bajar");await foto(p,"iphone-descanso");await A(p,"salir");await espera(p);
 await p.click('[data-tab="ajustes"]');await p.click('[data-pref="fs"][data-v="xl"]');await axe(p,"ajustes xl");for(const t of ["hoy","cal","progreso"]){await p.click(`[data-tab="${t}"]`);await axe(p,t+" xl")}await p.click('[data-tab="hoy"]');await A(p,"seguir");await axe(p,"descanso xl");await foto(p,"iphone-xl");await espera(p);await A(p,"ya");await axe(p,"serie xl");
 await p.setViewportSize({width:667,height:375});await axe(p,"horizontal");ok(await cabe(),"en horizontal cabe sin bajar");await foto(p,"horizontal");
 await p.setViewportSize({width:320,height:568});await A(p,"hecha");await espera(p);ok(await cabe(),"descanso en 320 px con letra muy grande: cabe");await foto(p,"320-xl");await p.context().close();
 // 320 px con letra muy grande: nada se sale de su tarjeta ni hace falta desplazar de lado
 p=await nueva({viewport:{width:320,height:568}});await p.evaluate(()=>{localStorage["fitness.v1.pref"]='{"fs":"xl"}'});
 await pon(p,{v:1,E:{flexiones:{base:15},dominadas:{base:5},plancha:{base:30}},log:[{t:hace(0),ej:"flexiones",plan:[15,15,15,15],hechas:[15,15,15,15]},{t:hace(1),ej:"dominadas",plan:[5,5,5,5],hechas:[5,5,5,5]}]});
 const dentro=()=>p.evaluate(()=>[...document.querySelectorAll("#app .chip,#app .fila-ej>*,#app .ej-c>*,#app .seg button,#app .tres>div,#app .cifras>div,#app [data-ejp],#app .ma")].filter(e=>{const r=e.getBoundingClientRect(),c=e.closest(".portada,.lista,.card,#app").getBoundingClientRect();return r.left<c.left-.5||r.right>c.right+.5}).concat([...document.querySelectorAll("#app [data-ejp] span,#app .ma-t,#app .sem-c,#app .fe-n>b,#tabs button")].filter(e=>e.scrollWidth>e.clientWidth+1||e.closest("button")&&e.getBoundingClientRect().width>e.closest("button").getBoundingClientRect().width+.5)).map(e=>e.outerHTML.slice(0,60)));
 for(const t of ["hoy","cal","progreso","ajustes"]){await p.click(`[data-tab="${t}"]`);await axe(p,t+" 320 xl");const f=await dentro();ok(!f.length,t+" a 320 px: nada sobresale "+f);await foto(p,"320-"+t);if(t==="cal"){await A(p,"ver-anio");await axe(p,"año 320 xl");const g=await dentro();ok(!g.length,"año a 320 px: nada sobresale "+g)}}
 await p.click('[data-tab="hoy"]');ok(await p.$(".k-hecho .est svg")&&await p.$(".k-descansa .est svg"),"hecho y descanso llevan su icono, no solo el color");await foto(p,"320-hoy");await p.context().close();
 // Con datos, en claro y en oscuro; el botón principal, a la vista en un iPhone SE con los cinco ejercicios
 for(const th of ["dark","light"]){p=await nueva({viewport:{width:375,height:667}});await p.evaluate(t=>{localStorage["fitness.v1.pref"]=JSON.stringify({v:2,theme:t})},th);
  const E={},log=[];["flexiones","dominadas","abdominales","sentadillas","plancha"].forEach((e,i)=>{const x=e==="plancha"?30:10+i;E[e]={base:x};log.push({t:hace(40-i),ej:e,plan:[50],hechas:[x],prueba:true});for(let n=0;n<8;n++)log.push({t:hace(30-n*3-(i%2))+i,ej:e,plan:[x,x,x,x],hechas:[x,x,x,x+n]})});log.push({t:hace(0),ej:"dominadas",plan:[11],hechas:[19],prueba:true},{t:hace(1),ej:"abdominales",plan:[12,12],hechas:[12,12]});
  await pon(p,{v:1,E,log});for(const t of ["hoy","cal","progreso","ajustes"]){await p.click(`#tabs [data-tab="${t}"]`);await axe(p,t+" con todo "+th);await foto(p,"todo-"+t+"-"+th);if(CAP&&/prog|aj/.test(t))await p.screenshot({path:`${CAP}/largo-${t}-${th}.png`,fullPage:true})}
  await p.click('#tabs [data-tab="cal"]');await A(p,"ver-anio");await axe(p,"año con todo "+th);await foto(p,"todo-anio-"+th);await p.click('#tabs [data-tab="hoy"]');
  for(const id of Object.keys(E)){await mira(p,id);const v=await p.evaluate(()=>[document.querySelector(".ej .btn").getBoundingClientRect().bottom,document.querySelector("#tabs").getBoundingClientRect().top].map(Math.round));await foto(p,"se-"+id);ok(v[0]<=v[1],"iPhone SE: el botón de "+id+" se ve sin bajar "+v)}
  await p.context().close()}
 // Escritorio: dos columnas
 p=await nueva({viewport:{width:1280,height:800}});await pon(p,base({}));ok(await p.evaluate(()=>{const a=document.querySelector(".portada").getBoundingClientRect(),b=document.querySelector(".lista").getBoundingClientRect();return b.left>=a.right&&b.top<a.bottom}),"en escritorio, la lista va al lado de la portada");
 for(const t of ["hoy","cal","progreso","ajustes"]){await p.click(`[data-tab="${t}"]`);await axe(p,t+" escritorio")}await foto(p,"escritorio");await p.context().close();
 // Android: el aviso no habla del iPhone
 p=await nueva({viewport:{width:360,height:740},isMobile:true,hasTouch:true,userAgent:"Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36"});
 ok(/Instálala/.test(await txt(p,".install-banner"))&&!/iPhone/.test(await txt(p,".install-banner")),"en Android el aviso no habla del iPhone");await p.context().close();
 // 2.2 · Auditoría de usabilidad: cada fallo encontrado, con su prueba
 p=await nueva();await pon(p,base({bien:2}));ok(/Una sesión completa más y subes a 16/.test(await txt(p,".sube")),"Hoy dice cuánto falta para subir");
 ok((await p.$$(".fila-ej")).length===(await p.$$(".fila-ej .ir svg")).length,"todas las filas llevan flecha");
 await A(p,"ir-ajustes");ok(await p.evaluate(()=>{const r=document.querySelector("#g-ejs").getBoundingClientRect();return r.top>=-1&&r.top<innerHeight/2}),"desde Hoy se llega a elegir ejercicios");await p.click('[data-tab="hoy"]');
 await sesion(p,"flexiones");await p.click('[data-n="3"]');await axe(p,"escribir serie");ok(await p.evaluate(()=>document.activeElement.id==="ns"),"tocar el número abre la casilla");await p.fill("#ns","");await p.click("[data-gserie]");ok(/número entero/.test(await txt(p,"#ns-mal")),"serie vacía avisa");
 await p.fill("#ns","25");await p.press("#ns","Enter");ok(await txt(p,'[data-n="3"]')==="25"&&/subes a 16/.test(await txt(p,"#que")),"el número de la serie se escribe");
 ok(!(await p.$('[data-a="salir"]')),"al final no hay «Salir»");await A(p,"no-guardar");ok(/Se pierde esta sesión/.test(await txt(p,"#sheet")),"no guardar pregunta");await p.click(".sheet .btn[data-cierra]");
 // Se termina hoy y se guarda pasado un día: cuenta el día en que se hizo
 {const fin=await p.evaluate(()=>JSON.parse(localStorage["fitness.v1.curso"]).fin);await p.goBack();await espera(p);await p.clock.runFor(26*36e5);await A(p,"seguir");await espera(p);await A(p,"guardar");await espera(p);const q=(await S(p)).log.pop();ok(q.t===fin&&q.hechas[3]===25,"se guarda con la hora en que se terminó")}
 await p.context().close();
 p=await nueva();await pon(p,base({bien:2}));await sesion(p,"flexiones");await A(p,"no-guardar");await A(p,"si");await espera(p);ok((await S(p)).log.length===2&&await p.isHidden("#sesion")&&!/a medias/.test(await txt(p,"#app")),"no guardar descarta y cierra");
 // Corregir o borrar lo último devuelve las series
 await sesion(p,"flexiones");await A(p,"guardar");await espera(p);ok((await S(p)).E.flexiones.base===16,"sube a 16");await p.click('[data-tab="cal"]');await p.click(".cd.si.hoy");await p.click("[data-corrige]");await axe(p,"corregir");await p.fill("#fr0","9");await p.click("[data-greg]");
 s=await S(p);ok(s.E.flexiones.base===15&&s.E.flexiones.mal===1&&s.log[2].hechas[0]===9,"corregir lo último vuelve a calcular las series");
 await p.click(".cd.si.hoy");await p.click("[data-corrige]");await p.fill("#fr0","15");await p.click("[data-greg]");ok((await S(p)).E.flexiones.base===16,"y al revés");
 await p.click(".cd.si.hoy");await p.click("[data-borra]");ok(/Tus series vuelven a 15/.test(await txt(p,"#sheet")),"borrar lo último avisa de que las series vuelven");await A(p,"si");s=await S(p);ok(s.E.flexiones.base===15&&s.E.flexiones.bien===2&&s.log.length===2,"y vuelven");
 // Apuntar un día pasado
 await A(p,"mes-ant");await p.click(".cd:has(b) >> nth=9");ok(/No hay nada apuntado/.test(await txt(p,"#sheet")),"un día sin nada se puede tocar");await axe(p,"día vacío");await p.click("[data-apunta]");await axe(p,"apuntar");await p.click("[data-greg]");ok(/al menos una serie/.test(await txt(p,"#fr-mal")),"apuntar sin nada avisa");
 await p.fill("#fr0","10");await p.fill("#fr1","8");await p.click("[data-greg]");s=await S(p);ok(s.log.length===3&&s.log[0].hechas.join()==="10,8"&&new Date(s.log[0].t).getDate()===10&&s.E.flexiones.base===15&&(await p.$$(".cd.si")).length>=1,"sesión de un día pasado apuntada, sin tocar las series");
 await p.click(".cd.si");await p.click("[data-apunta]");await p.selectOption("#fr-ej","plancha");await p.click('[data-frp="1"]');await axe(p,"apuntar plancha");await escribe(p,"fr0",80);await p.click("[data-greg]");s=await S(p);ok(s.E.plancha.base===60&&s.log.some(r=>r.ej==="plancha"&&r.prueba&&r.hechas[0]===80),"prueba apuntada a mano: pone las series si no las había");
 // Textos propios de cada ejercicio y plancha en minutos
 await pon(p,{v:1,E:{dominadas:{base:5},plancha:{base:45}},log:[{t:hace(3),ej:"dominadas",plan:[10],hechas:[7],prueba:true},{t:hace(3)+1,ej:"plancha",plan:[120],hechas:[60],prueba:true}]});
 await entra(p,"empezar","dominadas");ok(!/suelo/.test(await txt(p,"#sesion"))&&/Hazlas y pulsa «Serie hecha»/.test(await txt(p,"#sesion")),"dominadas: sin «móvil en el suelo»");await A(p,"salir");await espera(p);
 await entra(p,"empezar","plancha");await A(p,"arranca");await p.clock.runFor(5000+1500);await A(p,"para");await espera(p);await p.click('[data-aj="0"][data-d="1"]');ok(await txt(p,'[data-n="0"]')==="0:05","la plancha se corrige a múltiplos de 5");await p.click('[data-n="0"]');await escribe(p,"ns",75);await axe(p,"escribir plancha");await p.click("[data-gserie]");ok(await txt(p,'[data-n="0"]')==="1:15","la plancha se escribe en minutos y segundos");await A(p,"salir");await espera(p);
 await p.click('[data-tab="ajustes"]');await p.click('[data-ajej="plancha"]');ok(await p.inputValue("#ej-meta-m")==="2"&&await p.inputValue("#ej-meta-s")==="0","la meta de plancha, en minutos");await p.click(".xbtn");await p.context().close();
 // «Guardar» y el botón de Hoy, a la vista también dentro de Safari; el aviso de instalar, en su sitio
 for(const [w,h,fs,n] of [[375,667,"m",4],[390,664,"m",4],[375,553,"m",4],[320,568,"xl",5]]){p=await nueva({viewport:{width:w,height:h}});await p.evaluate(o=>{localStorage["fitness.v1.pref"]=JSON.stringify(o)},{v:2,theme:"dark",fs,series:n});await pon(p,base({}));
  if(fs==="m"){const v=await p.evaluate(()=>[document.querySelector(".ej .btn").getBoundingClientRect().bottom,document.querySelector("#tabs").getBoundingClientRect().top].map(Math.round));ok(v[0]<=v[1],`${w}×${h}: el botón de Hoy se ve sin bajar ${v}`)}await foto(p,`bajo-${w}x${h}`);
  await sesion(p,"flexiones",n);const g=()=>p.evaluate(()=>{const r=document.querySelector('[data-a="guardar"]').getBoundingClientRect();return r.top>0&&r.bottom<=innerHeight});ok(await g(),`${w}×${h}: «Guardar» a la vista`);await foto(p,`final-${w}x${h}`);await axe(p,`final ${w}×${h}`);
  await p.evaluate(()=>{const s=document.querySelector("#sesion");s.scrollTop=s.scrollHeight});ok(await p.evaluate(()=>document.querySelector("#que").getBoundingClientRect().bottom<=document.querySelector(".pie").getBoundingClientRect().top+1),`${w}×${h}: al bajar del todo, «Guardar» no tapa nada`);await p.context().close()}
 for(const w of [320,375,390,430]){p=await nueva({viewport:{width:w,height:844},isMobile:true,hasTouch:true,userAgent:"Mozilla/5.0 (iPhone; CPU iPhone OS 18_6 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.6 Mobile/15E148 Safari/604.1"});
  const v=await p.evaluate(()=>{const b=document.querySelector(".install-banner").getBoundingClientRect(),x=document.querySelector("#ib-x").getBoundingClientRect();return [b.right-x.right,x.top-b.top,b.height].map(Math.round)});ok(v[0]<=14&&v[1]<=30&&v[2]<=160,`aviso de instalar a ${w} px: la × arriba a la derecha ${v}`);if(w===390)await foto(p,"primera-vez");await p.context().close()}
 ok(!errs.length,"sin errores: "+errs);console.log(`${bien} correctas, ${mal} mal`);await b.close();srv.close();process.exit(mal?1:0)})().catch(e=>{console.error(e);process.exit(1)});
