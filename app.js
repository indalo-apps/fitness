// Fitness · lógica. © 2026 Carlos Moreno Otto. Todos los derechos reservados.
"use strict";
const VERSION=document.querySelector('meta[name="app-version"]').content;
const REPO="https://github.com/indalo-apps/fitness";
const NOVEDADES=[["2.4",["🪜 Programa por niveles para las flexiones: 54 sesiones para llegar a 20, 50 y 100 seguidas, con sus series y sus descansos.","🔀 Es opcional: elígelo en Ajustes › Ejercicios › Flexiones. Puedes empezar por cualquier sesión y volver a las series a tu medida cuando quieras."]],["2.3",["💪 Dominadas desde cero: si aún no te sale ninguna, la app te pone negativas para conseguir la primera.","⏱️ Series y descanso propios para cada ejercicio, en Ajustes › Ejercicios.","📈 Cada ejercicio sube a su ritmo: las dominadas, más despacio; abdominales y sentadillas, en proporción."]],["2.2",["😌 Los días de descanso, Hoy dice que descansas y qué toca después. Al terminar lo del día, también.","🎯 Debajo de tus series ves cuánto falta para subir.","✍️ Toca el número de una serie para escribirlo, sin ir de uno en uno. La plancha se escribe en minutos y segundos.","🏋️ Instrucciones propias de cada ejercicio, y una explicación antes de tu primera prueba.","🗓️ Calendario: toca cualquier día para apuntar un entrenamiento o corregirlo, y cada día dice con su inicial qué hiciste.","📈 Progreso más corto, con las sesiones antes que las insignias."]],["2.1",["💪 Iconos nuevos de los cinco ejercicios, con el mismo deportista de las ilustraciones.","🌙 El aspecto oscuro es ahora el principal. En Ajustes puedes elegir claro o automático.","🏠 Hoy: la semana, más grande; cada ejercicio de la lista lleva a la derecha su estado.","🗓️ Calendario: vista de todo el año, un punto por ejercicio y la explicación en el botón de información.","📈 Progreso: nombre bajo cada icono, comparación entre el primer día y tu mejor marca, e insignias en forma de escudo.","📲 Icono nuevo de la app: un brazo en negro y oro. El iPhone conserva el antiguo si ya la tenías instalada."]],["2.0",["🎨 Diseño nuevo, deportivo: negro y amarillo, con una ilustración de cada ejercicio.","🏠 Hoy enseña de un vistazo la semana y lo que toca, con un solo botón para empezar. Toca otro ejercicio de la lista para ponerlo arriba.","⏱️ En la sesión: cuenta atrás de 3 segundos, anillo de progreso y resumen al terminar.","📈 Progreso con récord, evolución, mejora desde la primera prueba e insignias, y Calendario con tu mejor racha."]],["1.0",["💪 Primera versión de Fitness, que sigue donde lo dejó Flexiones.","🎯 Series a tu medida: una prueba de máximo decide cuántas haces, y lo que consigues cada día ajusta el plan.","🗓️ Calendario con tus días de entrenamiento y tu racha.","➕ Cinco ejercicios: flexiones, dominadas, abdominales, sentadillas y plancha."]]];
// Ejercicios. t: se mide en segundos. Las metas de fábrica se cambian en Ajustes
const EJ={flexiones:{n:"Flexiones",una:"flexión",varias:"flexiones",meta:50,prog:true},
  dominadas:{n:"Dominadas",una:"dominada",varias:"dominadas",meta:10,neg:true},
  abdominales:{n:"Abdominales",una:"abdominal",varias:"abdominales",meta:50},
  sentadillas:{n:"Sentadillas",una:"sentadilla",varias:"sentadillas",meta:50},
  plancha:{n:"Plancha",t:true,meta:120}};
const IDS=Object.keys(EJ),SERIES=[3,4,5],DESCANSOS=[30,45,60,90,120,180];
// Método (ver Ajustes › Método y fuentes): series al 75 % del máximo; se sube tras SUBE sesiones completas,
// se baja tras BAJA sin completar y la prueba se repite cada CADA días.
// Si subir supone más de un DIEZ por ciento (y no son flexiones, que siguen a su fuente), hacen falta SUBE_L sesiones
const PARTE=.75,SUBE=3,SUBE_L=5,DIEZ=.1,BAJA=2,CADA=14,SOBRA=3;
// Negativas (sin ninguna dominada): series de NEG_N, bajando en estos segundos
const NEG=[3,5,7],NEG_N=3;
// Programa por niveles de flexiones (ver Método y fuentes): m, las seguidas que se buscan; d, el día de cada sesión; s, sus series; p, los segundos de descanso tras cada serie
const PROG=[
  {m:20,d:[1,2,3,4,6,8,9,10,12,14],
   s:[[2,3,4,3,2],[3,4,4,3,2],[4,4,3,5,4],[5,6,6,4,4],[7,6,6,5,3],[8,8,6,7,6],[10,6,10,8,6],[12,8,8,10,8],[14,10,14,8,8],[20]],
   p:[[60,60,60,60],[60,60,60,60],[60,60,60,60],[90,90,90,90],[90,90,90,90],[90,90,90,90],[120,120,120,120],[120,120,120,120],[120,120,120,120],[]]},
  {m:50,d:[1,3,5,8,10,12,15,17,19,22,24,26,29,31,33,36,38,40,43],
   s:[[16,12,14,10,10],[16,16,12,11,10],[18,16,12,12,10],[20,16,14,12,12],[22,12,18,12,12],[24,20,16,12,8],[26,20,14,12,10],[28,22,14,12,10],[28,22,14,12,12],[30,20,20,10,10],[32,20,18,10,12],[32,22,18,14,10],[34,18,20,16,12],[34,20,18,16,12],[36,22,16,16,14],[38,24,18,14,12],[38,22,16,20,12],[40,18,24,16,16],[50]],
   p:[[90,90,90,90],[90,90,90,90],[90,90,90,90],[90,90,90,90],[90,90,90,90],[120,120,120,120],[120,120,120,120],[120,120,120,120],[120,120,120,120],[120,120,120,120],[120,120,120,120],[120,120,120,120],[120,120,120,120],[180,180,180,180],[180,180,180,180],[180,180,180,180],[180,180,180,180],[180,180,180,180],[]]},
  {m:100,d:[1,3,5,8,10,12,15,17,19,22,24,26,29,31,33,36,38,40,43,45,47,50,52,54,57],
   s:[[34,24,22,20,18],[36,26,22,22,14],[38,26,22,22,14],[40,26,24,18,16],[40,28,24,18,16],[42,24,22,22,18],[46,26,24,20,16],[46,26,24,20,18],[48,26,26,20,16],[50,28,24,20,18],[50,26,26,22,18],[52,26,26,22,18],[54,28,24,22,18],[56,28,24,22,18],[58,28,24,22,18],[60,26,24,24,20],[62,30,24,22,18],[64,30,24,20,20],[66,30,24,22,20],[68,30,24,22,20],[70,32,24,22,18],[74,32,28,18,18],[76,32,24,20,20],[78,32,26,20,18],[100]],
   p:[[90,90,120,120],[120,90,90,90],[180,180,90,60],[180,120,180,90],[120,180,240,120],[120,180,240,180],[240,240,240,120],[240,240,240,180],[240,240,240,120],[240,240,240,120],[240,240,240,180],[240,240,240,180],[180,240,240,240],[240,240,240,240],[240,240,240,180],[240,240,240,180],[240,240,240,240],[240,240,240,240],[240,240,240,240],[240,240,240,240],[240,240,240,180],[240,240,240,240],[240,240,240,240],[240,240,240,240],[]]}];
const pgOk=a=>Array.isArray(a)&&a.length===2&&a.every(Number.isInteger)&&!!PROG[a[0]-1]&&!!PROG[a[0]-1].s[a[1]];
const pgS=a=>PROG[a[0]-1].s[a[1]],pgN=a=>PROG[a[0]-1].s.length;
// Días hasta la sesión siguiente: los de la tabla; entre niveles, dos
const pgEspera=a=>{const d=PROG[a[0]-1].d;return a[1]+1<d.length?d[a[1]+1]-d[a[1]]:2};
const AVISO="Esta app es una ayuda para llevar la cuenta y puede contener errores. No es consejo médico. Si tienes una lesión, un problema de corazón o llevas mucho sin hacer ejercicio, consulta antes con tu médico. Para si notas dolor, mareo o presión en el pecho.";

/* ===================== DATOS ===================== */
const KEY="fitness.v1";
let guardaOk=true;
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){guardaOk=false;const a=document.getElementById("aviso-guardado");if(a)a.hidden=false;return false}},
  del(k){try{localStorage.removeItem(k)}catch(e){}}};
const ent=(v,min,max,d)=>{v=Math.round(Number(v));return Number.isFinite(v)?Math.min(max,Math.max(min,v)):d};
const tope=id=>EJ[id].t?3600:999,paso=id=>EJ[id].t?5:1;
const lista=(a,max)=>Array.isArray(a)&&a.length&&a.length<=20&&a.every(n=>Number.isInteger(n)&&n>=0&&n<=max)?a.slice():null;
// El 75 % del máximo, hacia abajo (la plancha, de 5 en 5 segundos; si no llega a 5, de uno en uno)
const base75=(id,m)=>{const x=m*PARTE,p=x<paso(id)?1:paso(id);return Math.max(1,Math.floor(x/p)*p)};
// Cuánto se sube o se baja de una vez: flexiones y dominadas, 1; abdominales y sentadillas, un 5 %; la plancha, 5 segundos o un 5 % (menos, si se aguantan menos de 20)
const salto=(id,b)=>EJ[id].t?b<20?Math.max(1,Math.round(b*.1)):Math.max(5,Math.round(b*.01)*5):id==="abdominales"||id==="sentadillas"?Math.max(1,Math.round(b*.05)):1;
const hacenFalta=(id,b)=>id!=="flexiones"&&salto(id,b)/b>DIEZ?SUBE_L:SUBE;
// En la última serie, a partir de cuántas de más se considera que sobra
const deMas=(id,b)=>id==="dominadas"?2:SOBRA*(EJ[id].t?Math.min(5,salto(id,b)):1);
function reg(r){if(!r||!EJ[r.ej])return null;const m=tope(r.ej),h=lista(r.hechas,m),q=lista(r.plan,m);
  return h&&q&&Number.isFinite(r.t)&&r.t>0&&r.t<4e12?{t:Math.round(r.t),ej:r.ej,plan:q,hechas:h,...(r.prueba===true?{prueba:true}:{}),...(r.ej==="dominadas"&&!r.prueba&&NEG.includes(r.neg)?{neg:r.neg}:{}),...(EJ[r.ej].prog&&!r.prueba&&pgOk(r.pg)?{pg:r.pg.slice()}:{}),...(Array.isArray(r.a)&&[4,5,7].includes(r.a.length)?{a:[ent(r.a[0],0,m,0),ent(r.a[1],0,SUBE_L-1,0),ent(r.a[2],0,SUBE_L-1,0),ent(r.a[3],0,BAJA-1,0),EJ[r.ej].neg&&NEG.includes(r.a[4])?r.a[4]:0,...(EJ[r.ej].prog&&pgOk(r.a.slice(5))?r.a.slice(5):[0,0])]}:{})}:null}
function normaliza(o){o=o&&typeof o==="object"?o:{};const E={},oe=o.E&&typeof o.E==="object"?o.E:{};
  IDS.forEach(id=>{const e=oe[id]&&typeof oe[id]==="object"?oe[id]:{},m=tope(id);
    const neg=EJ[id].neg&&NEG.includes(e.neg)?e.neg:0; // neg: segundos de bajada, si aún se hacen negativas
    const pg=EJ[id].prog&&pgOk([e.niv,e.ses]); // niv y ses: nivel y sesión del programa (niv 0: series a medida)
    E[id]={niv:pg?e.niv:0,ses:pg?e.ses:0,base:neg?NEG_N:ent(e.base,0,m,0),bien:ent(e.bien,0,SUBE_L-1,0),sobra:ent(e.sobra,0,SUBE_L-1,0),mal:ent(e.mal,0,BAJA-1,0),neg,
      series:SERIES.includes(e.series)?e.series:0,descanso:DESCANSOS.includes(e.descanso)?e.descanso:0, // 0: los de todos
      meta:ent(e.meta,1,m,EJ[id].meta),ver:e.ver!==false}});
  return {v:1,E,log:(Array.isArray(o.log)?o.log:[]).map(reg).filter(Boolean).sort((a,b)=>a.t-b.t)}}
// Lo guardado por la app Flexiones (o una copia suya): se traen los entrenamientos y se calculan las series con la mejor
function deFlexiones(o){const n=normaliza({log:(o&&Array.isArray(o.log)?o.log:[]).map(r=>r&&typeof r==="object"?{...r,ej:"flexiones"}:null)}),m=Math.max(0,...n.log.flatMap(r=>r.hechas));
  if(m)n.E.flexiones.base=base75("flexiones",m);return n}
let traidos=0;
let S=(()=>{const g=store.get(KEY,null);if(g)return normaliza(g);const f=store.get("flexiones.v1",null);
  if(f&&Array.isArray(f.log)&&f.log.length){const n=deFlexiones(f);traidos=n.log.length;if(traidos)store.set(KEY,n);return n}return normaliza(null)})();
const FS={s:.92,m:1,l:1.12,xl:1.25};
// v 2: desde la 2.1 el aspecto de fábrica es el oscuro. Un «auto» guardado antes era el de fábrica, no una elección
const PREF0={v:2,theme:"dark",fs:"m",descanso:60,series:4,sonido:true,tic:true,vibra:true,fuerte:false,copiaT:0};
function limpiaPref(o){o=o&&typeof o==="object"?o:{};const p={...PREF0};
  if(["light","dark"].includes(o.theme)||o.theme==="auto"&&o.v===2)p.theme=o.theme;if(FS[o.fs])p.fs=o.fs;
  p.descanso=ent(o.descanso,10,600,60);p.series=ent(o.series,3,5,4);
  ["sonido","tic","vibra","fuerte"].forEach(k=>{if(typeof o[k]==="boolean")p[k]=o[k]});
  p.copiaT=Number.isFinite(o.copiaT)&&o.copiaT>0?o.copiaT:0;return p}
let PREF=limpiaPref(store.get(KEY+".pref",null));
const serDe=id=>S.E[id].series||PREF.series,descDe=id=>S.E[id].descanso||PREF.descanso;
// pgDe: la sesión del programa que toca, o null. listo: ya tiene series, a medida o del programa
const pgDe=id=>S.E[id].niv?[S.E[id].niv,S.E[id].ses]:null,listo=id=>!!(S.E[id].base||S.E[id].niv);
const guarda=()=>store.set(KEY,S),guardaPref=()=>store.set(KEY+".pref",PREF);
// C: lo que se está haciendo; se guarda a cada paso para poder seguirlo si se cierra la app
function leeCurso(){const c=store.get(KEY+".curso",null);if(!c||!EJ[c.ej])return null;const m=tope(c.ej),p=lista(c.plan,m),pr=c.prueba===true;
  if(!p||!["serie","descanso","fin"].includes(c.fase)||pr&&(p.length!==1||c.fase==="descanso"))return null;
  const h=(Array.isArray(c.hechas)?c.hechas:[]).slice(0,p.length).map(n=>ent(n,0,m,0));
  if(c.fase==="fin"?h.length!==p.length:h.length>=p.length)return null;if(c.fase==="descanso"&&!h.length)return null;
  return {ej:c.ej,plan:p,hechas:h,fase:c.fase,cuenta:c.fase==="serie"?ent(c.cuenta,0,m,0):0,hasta:+c.hasta||0,total:ent(c.total,1,3600,60),ini:0,...(c.fase==="fin"&&c.fin>0&&c.fin<=Date.now()?{fin:Math.round(c.fin)}:{}),...(pr?{prueba:true}:{}),...(!pr&&c.ej==="dominadas"&&NEG.includes(c.neg)?{neg:c.neg}:{}),...(!pr&&EJ[c.ej].prog&&pgOk(c.pg)&&pgS(c.pg).join()===p.join()?{pg:c.pg}:{})}}
let C=leeCurso(),enSesion=false;
const guardaC=()=>C?store.set(KEY+".curso",C):store.del(KEY+".curso");

/* ===================== UTILIDADES ===================== */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const suma=a=>a.reduce((x,y)=>x+y,0);
const nf=n=>n.toLocaleString("es-ES");
const mmss=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
const num=(id,n)=>EJ[id].t?mmss(n):nf(n);
const cant=(id,n)=>EJ[id].t?mmss(n):`${nf(n)} ${n===1?EJ[id].una:EJ[id].varias}`;
const cantN=(id,n,neg)=>neg?`${n} ${n===1?"negativa":"negativas"}`:cant(id,n);
const ser=n=>n===1?"1 serie":n+" series";
const MES=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];
const ini=t=>{const d=new Date(t);d.setHours(0,0,0,0);return d};
const haceDias=t=>Math.round((ini(Date.now())-ini(t))/864e5);
const cuando=t=>{const d=haceDias(t);return d<=0?"hoy":d===1?"ayer":`hace ${d} días`};
const fecha=t=>new Date(t).toLocaleDateString("es-ES",{weekday:"short",day:"numeric",month:"short",year:new Date(t).getFullYear()===new Date().getFullYear()?undefined:"numeric"});
function verCmp(a,b){const x=String(a).split(".").map(Number),y=String(b).split(".").map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){const d=(x[i]||0)-(y[i]||0);if(d)return d>0?1:-1}return 0}
let toastT;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),6000)}
const di=t=>{const v=$("#voz");v.textContent="";setTimeout(()=>{v.textContent=t},60)};
const mqD=matchMedia("(prefers-color-scheme: dark)");
function aspecto(){const d=PREF.theme==="dark"||PREF.theme!=="light"&&mqD.matches,r=document.documentElement;
  if(d)r.dataset.theme="dark";else delete r.dataset.theme;r.style.setProperty("--fs",FS[PREF.fs]||1);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{m.content=enSesion||d||tab==="hoy"?"#080f18":"#f4f5f7"})}
mqD.addEventListener("change",aspecto);
function barras(a,px,et,rot){const max=Math.max(...a,1);return `<div class="barras${a.length>7?" muchas":""}" role="img" aria-label="${et}">${a.map((n,i)=>`<div>${rot?rot[i]:n}<i style="height:${Math.max(3,Math.round(n/max*px))}px"></i></div>`).join("")}</div>`}
const de=id=>S.log.filter(r=>r.ej===id);
// Las negativas no son dominadas: no cuentan para el récord, la meta, los totales ni la gráfica
const reales=L=>L.filter(r=>!r.neg);
const mejor=id=>Math.max(0,...reales(de(id)).flatMap(r=>r.hechas));
const completo=r=>r.plan.every((n,i)=>r.hechas[i]>=n);
// Racha: días de entrenamiento seguidos sin dejar pasar más de 3 días entre uno y otro
function racha(){const ds=[...new Set(S.log.map(r=>+ini(r.t)))].sort((a,b)=>b-a);if(!ds.length||haceDias(ds[0])>4)return 0;
  let n=1;for(let i=1;i<ds.length&&Math.round((ds[i-1]-ds[i])/864e5)<=4;i++)n++;return n}
// La racha más larga que ha habido, con la misma regla
function mejorRacha(){const ds=[...new Set(S.log.map(r=>+ini(r.t)))].sort((a,b)=>a-b);let m=0,n=0;ds.forEach((d,i)=>{n=i&&Math.round((d-ds[i-1])/864e5)<=4?n+1:1;m=Math.max(m,n)});return m}
// Cuántos días van de lo último que se hizo a lo siguiente: dos o, en el programa, los de su tabla
const espera=id=>{const u=de(id).pop();return u&&u.pg&&S.E[id].niv?pgEspera(u.pg):2};
// Qué toca hoy en un ejercicio: un día sí y otro no, y prueba cada dos semanas
function estado(id){const e=S.E[id],l=de(id),u=l[l.length-1],p=l.filter(r=>r.prueba).pop();
  if(!listo(id))return {k:"nuevo",t:"Sin empezar"};
  const d=u?haceDias(u.t):99;
  if(d<=0)return {k:"hecho",t:"Hecho hoy"};
  if(d<espera(id))return {k:"descansa",t:"Hoy descansas"};
  if(!e.niv&&(!p||haceDias(p.t)>=CADA))return {k:"prueba",t:"Toca prueba"};
  return {k:"toca",t:"Hoy toca"}}
// Lo que pasa con las series al guardar una sesión: sube, repite o baja
function avance(id,plan,hechas,neg,pg){const e={...S.E[id]},b=plan[0];let t="";
  if(pg){const [n,s]=pg,z=pgN(pg);if(e.niv!==n||e.ses!==s)return {e,t};
    if(!completo({plan,hechas}))t=`Sin completar: la próxima vez repites la sesión ${s+1}.`;
    else if(s+1<z){e.ses++;t=`Sesión completa: la próxima es la ${s+2} de ${z}.`}
    else if(n<PROG.length){e.niv++;e.ses=0;t=`Nivel ${n} superado. Ahora, el nivel ${n+1}: hasta ${PROG[n].m} flexiones seguidas.`}
    else t=`Programa terminado: ${PROG[n-1].m} flexiones seguidas.`;
    return {e,t}}
  if(e.niv||b!==e.base||(neg||0)!==e.neg)return {e,t};
  const ok=completo({plan,hechas});
  if(neg){const i=NEG.indexOf(neg);
    if(ok){e.mal=0;e.bien++;if(e.bien<SUBE)t=`Sesión completa: ${e.bien} de ${SUBE} para el paso siguiente.`;
      else{e.bien=0;if(i<NEG.length-1){e.neg=NEG[i+1];t=`${SUBE} sesiones completas: ahora, baja en ${e.neg} segundos.`}else t="Ya controlas la bajada: haz la prueba, a ver si sale la primera dominada."}}
    else if(e.mal+1>=BAJA){e.mal=e.bien=0;e.neg=NEG[Math.max(0,i-1)];t=e.neg<neg?`Otra vez sin completarla: vuelves a bajar en ${e.neg} segundos.`:"La próxima vez repites."}
    else{e.mal++;t="Sin completar: la próxima vez repites."}
    return {e,t}}
  const p=salto(id,b),n=hacenFalta(id,b);
  if(ok){e.mal=0;e.bien++;if(hechas[hechas.length-1]>=b+deMas(id,b))e.sobra++;
    const sobra=e.sobra>=SUBE; // si sobra en tres, sube el doble o, donde hacen falta más sesiones, sube ya
    if(e.bien>=n||sobra){t=`${e.bien} sesiones completas: subes a `;e.base=Math.min(tope(id),b+(sobra&&n===SUBE?2*p:p));e.bien=e.sobra=0;t+=`${num(id,e.base)} por serie.`}
    else t=`Sesión completa: ${e.bien} de ${n} para subir.`}
  else if(e.mal+1>=BAJA){e.base=Math.max(1,b-p);e.mal=e.bien=e.sobra=0;t=e.base<b?`Otra vez sin completarla: bajas a ${num(id,e.base)} por serie.`:"La próxima vez repites."}
  else{e.mal++;t=`Sin completar: la próxima vez repites ${num(id,b)} por serie.`}
  return {e,t}}
function aplicaPrueba(id,m){const e=S.E[id];
  if(!m&&EJ[id].neg&&(!e.base||e.neg||e.mal)){if(!e.neg){e.neg=NEG[0];e.base=NEG_N;e.bien=e.sobra=e.mal=0}
    return `De momento, negativas: ${serDe(id)} series de ${NEG_N}, bajando en ${e.neg} segundos.`}
  const c=base75(id,m),g=m>=e.meta?"¡Meta conseguida! ":e.neg?"¡Ya te salen dominadas! ":"";
  if(e.niv){if(c>e.base)e.base=c;return `${g}Sigues con el programa.`}
  if(e.base&&!e.neg&&c<e.base&&!e.mal)return `${g}Sigues con ${num(id,e.base)} por serie.`;
  e.base=c;e.bien=e.sobra=e.mal=e.neg=0;return `${g}Tus series: ${num(id,c)}${m*PARTE<1?".":`, el 75 % de ${num(id,m)}.`}`}

// Cómo estaban las series antes de guardar algo (r.a): si es lo último de ese ejercicio, borrarlo o corregirlo las devuelve ahí
const foto=id=>{const e=S.E[id];return [e.base,e.bien,e.sobra,e.mal,e.neg,e.niv,e.ses]};
const ultimo=r=>{const l=de(r.ej);return !!r.a&&l[l.length-1].t===r.t};
const vuelveA=r=>{const [base,bien,sobra,mal,neg,niv,ses]=r.a;Object.assign(S.E[r.ej],{base,bien,sobra,mal,neg:neg||0,niv:niv||0,ses:ses||0})};
// Cuánto falta para subir
function subir(id){const e=S.E[id];
  if(e.niv){const P=PROG[e.niv-1];return e.ses+1<P.s.length?`Si la completas, pasas a la <b>sesión ${e.ses+2}</b>.`:e.niv<PROG.length?`Es la prueba del nivel: con <b>${P.m} seguidas</b>, pasas al <b>nivel ${e.niv+1}</b>.`:`Es la última: <b>${P.m} flexiones seguidas</b>.`}
  if(e.neg){const n=Math.max(1,SUBE-e.bien),i=NEG.indexOf(e.neg);return `${n===1?"Una sesión completa más":n+" sesiones completas más"} y ${i<NEG.length-1?`bajas en <b>${NEG[i+1]} segundos</b>`:"<b>repites la prueba</b>"}.`}
  const n=Math.max(1,hacenFalta(id,e.base)-e.bien),a=num(id,Math.min(tope(id),e.base+salto(id,e.base)));
  return n===1?`Una sesión completa más y subes a <b>${a}</b>.`:`${n} sesiones completas más y subes a <b>${a}</b>.`}
// Lo siguiente que toca, cuando hoy no toca nada: dentro de cuántos días y qué ejercicios
function proximo(v){const l=v.filter(listo).map(id=>({id,n:espera(id)-Math.max(0,haceDias(de(id).pop().t))})),n=Math.min(...l.map(x=>x.n));
  return {n,ids:l.filter(x=>x.n===n).map(x=>x.id)}}
const enDias=n=>n===1?"Mañana":n===2?"Pasado mañana":`Dentro de ${n} días`;
const yLista=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" y "+a[a.length-1];

/* ===================== CAMPOS PARA ESCRIBIR ===================== */
// Un número o, si el ejercicio es de aguantar, minutos y segundos
function campo(k,id,v,t,cero){const i=(q,x,max,n)=>`<input id="${q}" type="number" inputmode="numeric" min="0" max="${max}" value="${x}"${n?` aria-label="${n}"`:""}>`;
  return EJ[id].t?`<div class="campo" role="group" aria-labelledby="${k}-l"><span class="lab" id="${k}-l">${t}</span><div class="mmss"><span>${i(k+"-m",v?Math.floor(v/60):"",60,"Minutos")}<small aria-hidden="true">min</small></span><span>${i(k+"-s",v?v%60:"",59,"Segundos")}<small aria-hidden="true">s</small></span></div></div>`
    :`<div class="campo"><label for="${k}">${t}</label>${i(k,v===0&&cero?0:v||"",tope(id))}</div>`}
// null: vacío; NaN: no vale
function leeCampo(k,id,min){const n=q=>$("#"+q).value.trim();let v;
  if(EJ[id].t){const m=n(k+"-m"),s=n(k+"-s");if(m===""&&s==="")return null;v=Number(m)*60+Number(s);if(Number(m)<0||Number(s)<0)v=NaN}
  else{if(n(k)==="")return null;v=Number(n(k))}
  return Number.isInteger(v)&&v>=min&&v<=tope(id)?v:NaN}
const rango=(id,min)=>EJ[id].t?`un tiempo de ${mmss(min)} a ${mmss(tope(id))}`:`un número entero del ${min} al ${tope(id)}`;
const enfoca=(k,id)=>{const e=$("#"+k+(EJ[id].t?"-m":""));if(e){e.focus();e.select()}};

/* ===================== PANTALLAS ===================== */
const SVI=(p,c)=>`<svg viewBox="0 0 24 24" aria-hidden="true"${c?` class="${c}"`:""}>${p}</svg>`;
// Iconos de trazo (24 × 24), todos con el mismo grosor. Los de las pestañas, del kit «Fitness-Iconos»
const IC={hoy:'<path d="M14 2 4 14H11L10 22 20 9H13Z"/>',cal:'<path d="M6 5H18Q21 5 21 8V18Q21 21 18 21H6Q3 21 3 18V8Q3 5 6 5ZM8 3V7M16 3V7M3 10H21M8 15L11 18 16 13"/>',progreso:'<path d="M3 4V21H21M6 15L11 10 15 13 21 5M6 15h.1M11 10h.1M15 13h.1M21 5h.1"/>',ajustes:'<path d="M10 2H14L14.6 4.5 16.5 5.3 19 4.3 21 7.7 19 9.5 19.3 12 22 13.5 21 17 18 17 16.4 18.7 16 21.5H8L7.6 18.7 6 17 3 17 2 13.5 4.7 12 5 9.5 3 7.7 5 4.3 7.5 5.3 9.4 4.5ZM15.5 12A3.5 3.5 0 1 1 8.5 12A3.5 3.5 0 1 1 15.5 12"/>',
  llama:'<path d="M12 3c.5 4 6 6 6 11.5a6 6 0 0 1-12 0c0-2 .9-3.6 2.2-4.8.2 1.6.9 2.6 1.9 3.2C9.8 9 10.3 5.6 12 3Z"/>',
  hecho:'<path d="M4 12L10 18 20 6"/>',pausa:'<path d="M8 5V19M16 5V19"/>',play:'<path d="M6 4L20 12 6 20Z" fill="currentColor"/>',estrella:'<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6-5.4-3-5.4 3 1.1-6L3.2 9.4l6.1-.8Z" fill="currentColor"/>',punto:'<circle cx="12" cy="12" r="6" fill="currentColor"/>',aro:'<circle cx="12" cy="12" r="7"/>',
  sig:'<path d="M9 5L16 12 9 19"/>',reloj:'<path d="M12 5a8 8 0 1 0 .01 0M10 2H14M12 9V13L15 15"/>',aspecto:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor"/>',instalar:'<path d="M12 3V15M7 10L12 15 17 10M4 20H20"/>',
  datos:'<path d="M4 7c0-2.7 16-2.7 16 0v10c0 2.7-16 2.7-16 0ZM4 7c0 2.7 16 2.7 16 0M4 12c0 2.7 16 2.7 16 0"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11V17M12 7.5V7.6"/>',libro:'<path d="M4 5c3-1.5 5-1.5 8 0 3-1.5 5-1.5 8 0V19c-3-1.5-5-1.5-8 0-3-1.5-5-1.5-8 0ZM12 5V19"/>',
  aviso:'<path d="M12 4L21 20H3ZM12 10V14M12 17V17.1"/>',lapiz:'<path d="M4 20l1-4L16 5l3 3L8 19ZM13.5 7.5l3 3"/>',version:'<path d="M20 12a8 8 0 1 1-2.3-5.7M20 4V8H16"/>',trofeo:'<path d="M8 4H16V10a4 4 0 0 1-8 0ZM8 6H4V7a4 4 0 0 0 4 4M16 6H20V7a4 4 0 0 1-4 4M12 14V18M8 20H16"/>',
  copia:'<path d="M12 15V3M7 8L12 3 17 8M4 20H20"/>',borrar:'<path d="M4 7H20M9 7V4H15V7M6 7L7 20H17L18 7"/>',sonido:'<path d="M4 10V14H8L13 18V6L8 10ZM16 9a4 4 0 0 1 0 6"/>',pesa:'<path d="M3 9V15M7 6V18M17 6V18M21 9V15M7 12H17"/>'};
// Ejercicios: el deportista en dos tonos (y la silueta, para tamaños pequeños), en img/ic. Se pintan con el color del texto
const pic=(id,sil)=>`<span class="pic i-${id}${sil?" sil":""}" aria-hidden="true"></span>`;
const ico=n=>SVI(IC[n],"ic");
const TABS=[["hoy","Hoy"],["cal","Calendario"],["progreso","Progreso"],["ajustes","Ajustes"]];
// El estado de cada ejercicio lleva su icono y su texto: punto, estrella, visto, pausa o aro vacío
const ESTI={toca:"punto",prueba:"estrella",hecho:"hecho",descansa:"pausa",nuevo:"aro"};
const chip=s=>`<span class="chip k-${s.k}">${ico(ESTI[s.k])}${s.t}</span>`;
let tab="hoy",mes=null,anio=null,calV="mes",ejP="flexiones",todos=false,dest=null;
const hero=id=>`<img class="hero h-${id}" src="img/${id}.webp" alt="" width="1200" height="400">`;
const plan=id=>{if(S.E[id].niv)return `<b class="plan">Sesión ${S.E[id].ses+1}</b>`;const b=num(id,S.E[id].base);return `<b class="plan"><span aria-hidden="true">${serDe(id)} × ${b}</span><span class="sr">${serDe(id)} series de ${b}</span></b>`};
const metaTxt=(id,pct)=>{const e=S.E[id],m=mejor(id);return `<p class="hint">${m>=e.meta?`<b>Meta conseguida:</b> ${pct?cant(id,m):num(id,m)}.`:m?`Mejor serie: <b>${num(id,m)}</b> de ${num(id,e.meta)}${pct?` (${Math.round(m/e.meta*100)} % de la meta)`:""}.`:`Meta: ${EJ[id].t?"aguantar "+mmss(e.meta):e.meta+" en una serie"}.`}</p>`};
const barra=x=>`<div class="meta" aria-hidden="true"><i style="width:${Math.min(100,Math.round(x*100))}%"></i></div>`;
const metaBarra=id=>barra(mejor(id)/S.E[id].meta);
// El programa en Hoy: por dónde se va, las series y los descansos de la sesión
const pausas=a=>!a.length?"Una sola serie, sin descansos":a.every(x=>x===a[0])?"Descansos de "+mmss(a[0]):"Descansos: "+a.map(mmss).join(" · ");
const progHTML=pg=>{const P=PROG[pg[0]-1];return `${barra(pg[1]/P.s.length)}<ol class="pasos pg" aria-label="Series">${P.s[pg[1]].map(n=>`<li>${n}</li>`).join("")}</ol><p class="hint">${pausas(P.p[pg[1]])}.</p>`};
// Los días de esta semana, de lunes a domingo
function semana(){const hoy=ini(Date.now()),ds=new Set(S.log.map(r=>+ini(r.t))),D=["lunes","martes","miércoles","jueves","viernes","sábado","domingo"],nom=[];let h="";
  for(let i=0;i<7;i++){const f=new Date(hoy);f.setDate(hoy.getDate()-(hoy.getDay()+6)%7+i);const si=ds.has(+f);if(si)nom.push(D[i]);h+=`<i class="${si?"si":""}${+f===+hoy?" hoy":""}">${"LMXJVSD"[i]}<s>${si?ico("hecho"):""}</s></i>`}
  const n=nom.length,r=racha();return `<div class="semana"><div class="sem-c"><b>${n} ${n===1?"día":"días"} esta semana</b>${r?`<span class="racha">${ico("llama")}<span>Racha: <b>${r}</b><span class="sr"> ${r===1?"entreno":"entrenos"}</span></span></span>`:""}</div><span class="dias" role="img" aria-label="${n?"Has entrenado el "+nom.join(", "):"Aún no has entrenado esta semana"}">${h}</span></div>`}
// El ejercicio de la portada: el que se ha tocado en la lista o, si no, el primero al que le toca
const ORD={toca:0,prueba:0,nuevo:1,hecho:2,descansa:2};
// null: hoy ya no toca nada de lo empezado (descanso o todo hecho), y la portada es el resumen del día
const destacado=v=>{if(dest&&v.includes(dest))return dest;const id=v.slice().sort((a,b)=>ORD[estado(a).k]-ORD[estado(b).k])[0];return estado(id).k==="nuevo"&&v.some(x=>listo(x))||ORD[estado(id).k]===2?null:id};
function resumenHTML(v){const de1=k=>v.filter(id=>estado(id).k===k).map(id=>EJ[id].n.toLowerCase()),h=de1("hecho"),d=de1("descansa"),p=proximo(v);
  const pr=id=>{const u=de(id).filter(r=>r.prueba).pop();return !S.E[id].niv&&(!u||haceDias(u.t)+p.n>=CADA)};
  return `<div class="ej resumen"><div class="ej-c"><h2 tabindex="-1">${h.length?"Hecho por hoy":"Hoy descansas"}</h2></div><p>${h.length?`Has entrenado ${yLista(h)}.`:v.filter(id=>estado(id).k==="descansa").every(id=>haceDias(de(id).pop().t)===1)?`Ayer entrenaste ${yLista(d)}.`:`Te toca descansar de ${yLista(d)}.`}</p>
  <div class="prox"><small>${enDias(p.n)}</small><ul>${p.ids.map(id=>`<li>${pic(id)}<b>${EJ[id].n}</b>${pr(id)?`<span class="plan">Prueba</span>`:plan(id)}</li>`).join("")}</ul></div>${v.some(id=>!listo(id))?`<p class="hint">Si quieres empezar otro ejercicio, tócalo en la lista.</p>`:""}</div>`}
const VERP=(c,t)=>`<button class="btn ${c}" data-a="programa">${t||"Ver el programa"}</button>`;
function destHTML(id){const d=EJ[id],e=S.E[id],s=estado(id),pg=pgDe(id),sr=`<span class="sr"> de ${d.n}</span>`,cab=`<div class="ej-c"><h2>${d.n}</h2>${listo(id)?plan(id):""}</div><div class="ej-e">${chip(s)}${pg?`<p class="hint">Nivel ${pg[0]}, hasta ${PROG[pg[0]-1].m} seguidas: <b>${pg[1]+1}</b> de ${pgN(pg)}.</p>`:e.base?metaTxt(id):""}</div>`;
  if(s.k==="nuevo")return `<div class="ej k-nuevo"><div class="ej-c"><h2>${d.n}</h2></div><p class="hint">${d.t?"Aguanta todo lo que puedas":"Haz todas las que puedas de una vez"} y la app calcula tus series.${d.neg?" Si no te sale ninguna, también tiene un programa para ti.":""}</p><button class="btn pri gr block" data-a="prueba" data-ej="${id}">${ico("play")}Hacer la prueba${sr}</button>${d.prog?VERP("block","Seguir el programa por niveles"):""}</div>`;
  const bE=(c,t)=>`<button class="btn ${c}" data-a="empezar" data-ej="${id}">${t}</button>`,bP=(c,t)=>`<button class="btn ${c}" data-a="prueba" data-ej="${id}">${t}</button>`;
  const b=s.k==="toca"?bE("pri gr block",`${ico("play")}Empezar ${d.n.toLowerCase()}`)+(pg?VERP("block"):bP("block",`Prueba de máximo${sr}`)):
    s.k==="prueba"?`<p class="hint">${de(id).some(r=>r.prueba)?"Dos semanas desde la última: repítela.":"La prueba ajusta las series a tu máximo."}</p>`+bP("pri gr block",`${ico("estrella")}Hacer la prueba${sr}`)+bE("block",`Empezar sin prueba${sr}`):
    `<div class="fila-b">${bE("",`Entrenar igualmente${sr}`)}${pg?VERP(""):bP("",`Prueba${sr}`)}</div>`;
  return `<div class="ej k-${s.k}">${cab}${pg?progHTML(pg):metaBarra(id)}${s.k==="prueba"?"":`<p class="hint sube">${subir(id)}</p>`}${e.neg?`<p class="hint">Negativas: sube con un salto o desde un banco y baja en ${e.neg} segundos, sin dejarte caer.</p>`:""}${pg?pg[0]===1?`<p class="hint">Si no te salen, hazlas con las rodillas apoyadas.</p>`:"":id==="flexiones"&&e.base<5?`<p class="hint">Con menos de 5 por serie, hazlas con las rodillas apoyadas.</p>`:""}${b}</div>`}
// A la derecha, el estado con su icono y siempre una flecha: la fila se toca
function filaEj(id){const d=EJ[id],e=S.E[id],s=estado(id),m=mejor(id);
  return `<button class="fila-ej k-${s.k}" data-dest="${id}"><span class="pc">${pic(id)}</span><span class="fe-n"><b>${d.n}</b><small>${listo(id)?plan(id)+" ":""}<span>${e.niv?`nivel ${e.niv} · `:e.neg?"negativas · ":""}${s.t}</span></small>${listo(id)?`<i class="mini" aria-hidden="true"><i style="width:${e.niv?e.ses/pgN(pgDe(id))*100:Math.min(100,m/e.meta*100)}%"></i></i>`:""}</span>${s.k==="nuevo"?"":`<span class="est" aria-hidden="true">${ico(ESTI[s.k])}</span>`}<span class="ir" aria-hidden="true">${ico("sig")}</span></button>`}
function vHoy(){const f=new Date().toLocaleDateString("es-ES",{weekday:"long",day:"numeric",month:"long"});
  const cab=`<div class="p-c"><p>${f[0].toUpperCase()+f.slice(1)}</p></div><h1>Hoy</h1>${semana()}`,port=(id,c)=>`<section class="portada">${cab}${id?hero(id):""}${c}</section>`;
  if(C){const d=EJ[C.ej],n=C.hechas.length;
    return `<div class="v-hoy">${port(C.ej,`<div class="ej"><div class="ej-c"><h2>${d.n}</h2></div><div class="ej-e"><span class="chip k-toca">${ico("pausa")}${C.prueba?"Prueba a medias":"A medias"}</span></div><p>Lo dejaste a medias. ${C.fase==="fin"?"Falta guardarlo.":C.prueba?`Llevas ${cant(C.ej,C.cuenta)}.`:`Llevas ${n} de ${ser(C.plan.length)}.`}</p><button class="btn pri gr block" data-a="seguir">${ico("play")}Seguir</button><button class="btn block" data-a="descartar">Descartar</button></div>`)}${installBannerHTML()}</div>`}
  const v=IDS.filter(id=>S.E[id].ver);
  if(!v.length)return `<div class="v-hoy">${port(null,"")}${installBannerHTML()}<section class="card vacio" style="margin-top:14px"><p>No hay ningún ejercicio a la vista.</p><button class="btn pri" data-a="ir-ajustes">Elegir ejercicios</button></section></div>`;
  const id=destacado(v);
  return `<div class="v-hoy">${port(id||proximo(v).ids[0],id?destHTML(id):resumenHTML(v))}${installBannerHTML()}<div class="bajo">${v.length>1||!id?`<div class="lista">${v.filter(x=>x!==id).map(filaEj).join("")}</div>`:""}<button class="btn block" data-a="ir-ajustes">Elegir los ejercicios de Hoy</button></div></div>`}
// El año entero, un cuadro por mes. El tamaño de la marca (no solo el tono) dice cuántos ejercicios hubo ese día
function anioHTML(y){const hoy=ini(Date.now()),por={};
  S.log.forEach(r=>{const d=new Date(r.t);if(d.getFullYear()===y){const k=d.getMonth()+"-"+d.getDate();(por[k]=por[k]||new Set()).add(r.ej)}});
  const tot=Object.keys(por).length;let h="";
  for(let k=0;k<12;k++){const m=new Date(y,k,1),n=new Date(y,k+1,0).getDate();let c="<i></i>".repeat((m.getDay()+6)%7),t=0;
    for(let d=1;d<=n;d++){const e=por[k+"-"+d];if(e)t++;c+=`<i class="${e?"n"+Math.min(3,e.size):"n0"}"></i>`}
    h+=`<button class="ma" data-mes="${k}"${m>hoy?" disabled":""}><span class="ma-t"><b aria-hidden="true">${MES[k][0].toUpperCase()+MES[k].slice(1,3)}</b><span class="sr">${MES[k]}, </span><span>${t||""}<span class="sr">${t?t===1?" día entrenado":" días entrenados":"sin entrenar"}</span></span></span><span class="cu" aria-hidden="true">${c}</span></button>`}
  return {tot,h:`<div class="anio" role="group" aria-labelledby="cal-t">${h}</div><p class="ley-a"><span class="cu" aria-hidden="true"><i class="n1"></i><i class="n2"></i><i class="n3"></i></span>1, 2 y 3 o más ejercicios al día</p>`}}
function vCal(){const hoy=ini(Date.now()),m=mes||new Date(hoy.getFullYear(),hoy.getMonth(),1),y=m.getFullYear(),k=m.getMonth();
  const dias=new Date(y,k+1,0).getDate(),hueco=(m.getDay()+6)%7,por={},prim=S.log.length?ini(S.log[0].t):null,actual=y===hoy.getFullYear()&&k===hoy.getMonth();
  S.log.forEach(r=>{const d=new Date(r.t);if(d.getFullYear()===y&&d.getMonth()===k)(por[d.getDate()]=por[d.getDate()]||[]).push(r)});
  let c=["L","M","X","J","V","S","D"].map(x=>`<div class="cs" aria-hidden="true">${x}</div>`).join("")+"<div></div>".repeat(hueco);
  for(let n=1;n<=dias;n++){const f=new Date(y,k,n),rs=por[n],eh=+f===+hoy;
    if(rs){const ids=[...new Set(rs.map(r=>r.ej))],pr=rs.filter(r=>r.prueba).map(r=>EJ[r.ej].n);
      c+=`<button class="cd si${eh?" hoy":""}" data-cal="${+f}"><b>${n}</b>${pr.length?`<em aria-hidden="true">★</em>`:""}${`<span class="pts" aria-hidden="true">${ids.length===1?pic(ids[0],true):""}${ids.map(i=>`<i>${EJ[i].n[0]}</i>`).join("")}</span>`}<span class="sr"> de ${MES[k]}${eh?", hoy":""}: ${ids.map(i=>EJ[i].n).join(", ")}${pr.length?"; con prueba de "+pr.join(", "):""}</span></button>`}
    else{const desc=prim&&f>prim&&f<hoy;const den=`<b>${n}</b><span>${eh?"hoy":desc?`<i class="des"></i>`:""}</span>`;
      c+=f>hoy?`<div class="cd fut">${den}</div>`:`<button class="cd${eh?" hoy":desc?" no":""}" data-cal="${+f}">${den}<span class="sr"> de ${MES[k]}: ${desc?"descanso":"sin entrenar"}</span></button>`}}
  const r=racha(),mr=mejorRacha(),A=calV==="anio",ya=anio||hoy.getFullYear(),an=A?anioHTML(ya):null,n=A?an.tot:Object.keys(por).length;
  const nav=(q,t,fin)=>`<div class="cal-c"><button class="x" data-a="${q}-ant" aria-label="${A?"Año":"Mes"} anterior">‹</button><h2 id="cal-t">${t}</h2><button class="x" data-a="${q}-sig" aria-label="${A?"Año":"Mes"} siguiente"${fin?" disabled":""}>›</button></div>`;
  const vb=(k,t)=>`<button data-a="ver-${k}" aria-pressed="${calV===k}">${t}</button>`;
  return `<div class="cab"><h1>Calendario</h1><button class="x" data-a="leyenda" aria-label="Cómo se lee el calendario">${ico("info")}</button></div><div class="calw">
  <div class="lado"><div class="tres"><div>${ico("cal")}<b>${n}</b>${n===1?"día entrenado":"días entrenados"}<small>en ${A?ya:MES[k]}</small></div><div>${ico("llama")}<b>${r}</b>${r===1?"entreno":"entrenos"}<small>racha actual</small></div><div>${ico("trofeo")}<b>${mr}</b>${mr===1?"entreno":"entrenos"}<small>mejor racha</small></div></div>
  <div class="seg vista" role="group" aria-label="Vista">${vb("mes","Mes")}${vb("anio","Año")}</div></div>
  <div class="mes">${A?nav("anio",ya,ya>=hoy.getFullYear())+an.h:nav("mes",`${MES[k]} de ${y}`,actual)+`<div class="cal" role="group" aria-labelledby="cal-t">${c}</div><p class="hint">Toca un día para verlo, corregirlo o apuntar un entrenamiento.</p>`}</div></div>`}
const LEYENDA=()=>`<ul class="ley"><li><i class="l-si" aria-hidden="true"></i>Día entrenado. Toca cualquier día para ver, corregir o apuntar.</li><li><i class="ley-s" aria-hidden="true">${pic("flexiones",true)}</i>Un solo ejercicio ese día: su silueta y su inicial.</li><li><i class="pts" aria-hidden="true"><i>F</i><i>P</i></i>Varios: la inicial de cada uno (${IDS.map(i=>EJ[i].n[0]+", "+EJ[i].n.toLowerCase()).join("; ")}).</li><li><i aria-hidden="true">★</i>Hubo prueba de máximo.</li><li><i aria-hidden="true"><i class="des"></i></i>Descanso.</li><li><i class="l-hoy" aria-hidden="true"></i>Hoy.</li></ul><p><b>La racha</b> cuenta entrenos: días en que has entrenado, aunque no sean seguidos. Se corta si pasan más de 3 días sin entrenar.</p><p><b>En «Año»</b>, cuanto más grande es la marca, más ejercicios hiciste ese día. Toca un mes para abrirlo.</p>`;
const regHTML=(r,conFecha)=>`<div class="reg"><div><b>${conFecha?fecha(r.t):EJ[r.ej].n}</b> · ${r.prueba?"Prueba":r.neg?"Negativas":r.pg?`Nivel ${r.pg[0]}, sesión ${r.pg[1]+1}`:"Sesión"}<div class="s">${r.hechas.map(n=>num(r.ej,n)).join(EJ[r.ej].t?" · ":"-")}</div><span class="hint">${r.prueba?"De una vez":cantN(r.ej,suma(r.hechas),r.neg)+(r.neg?` en ${r.neg} s`:"")+(completo(r)?" · ✓ completa":" · sin completar")}</span></div><button class="x" data-corrige="${r.t}" aria-label="Corregir: ${EJ[r.ej].n}, ${fecha(r.t)}">${ico("lapiz")}</button><button class="x" data-borra="${r.t}" aria-label="Borrar: ${EJ[r.ej].n}, ${fecha(r.t)}">✕</button></div>`;
// Evolución: la mejor serie de cada sesión de las últimas 8 semanas. Círculo: sesión; rombo: prueba
function grafica(id,L){const u=reales(L).filter(r=>r.t>=Date.now()-56*864e5).slice(-24);if(u.length<2)return "";
  const d=EJ[id],v=u.map(r=>Math.max(...r.hechas)),meta=S.E[id].meta,top=Math.max(...v,1)*1.2,W=320,H=150,B=H-22,x=i=>+(16+i*(W-32)/(u.length-1)).toFixed(1),y=n=>+(B-n/top*(B-22)).toFixed(1),z=u.length-1;
  const pts=v.map((n,i)=>`${x(i)},${y(n)}`).join(" "),fc=t=>new Date(t).toLocaleDateString("es-ES",{day:"numeric",month:"short"});
  return `<section class="card evo"><h2 class="t3">Evolución de la mejor serie</h2><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Mejor serie de cada día${d.t?", en segundos":""}, del ${fc(u[0].t)} al ${fc(u[z].t)}: ${v.join(", ")}"><defs><linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0"/><stop offset="1"/></linearGradient></defs><path class="area" fill="url(#gr)" d="M${x(0)},${B} L${pts.replace(/ /g," L")} L${x(z)},${B}Z"/>${meta<=top?`<path class="lmeta" d="M6 ${y(meta)}H${W-6}"/><text x="6" y="${y(meta)-5}">Meta: ${num(id,meta)}</text>`:""}<path class="eje" d="M6 ${B}H${W-6}"/><polyline class="lin" pathLength="100" points="${pts}"/>${v.map((n,i)=>{const a=x(i),b=y(n);return u[i].prueba?`<path class="pt pr" d="M${a} ${b-6.5}L${a+6.5} ${b} ${a} ${b+6.5} ${a-6.5} ${b}Z"/>`:`<circle class="pt" cx="${a}" cy="${b}" r="4"/>`}).join("")}<text class="val" x="${x(z)}" y="${y(v[z])-11}" text-anchor="end">${num(id,v[z])}</text><text x="6" y="${H-5}">${fc(u[0].t)}</text><text x="${W-6}" y="${H-5}" text-anchor="end">${fc(u[z].t)}</text></svg><p class="hint" style="margin-top:8px">Últimas 8 semanas. ● sesión · ◆ prueba de máximo.${meta>top?` Meta: ${num(id,meta)}.`:""}</p></section>`}
// Insignia: escudo relleno si está conseguida y hueco si no, con su icono o su número
const escudo=q=>`<svg class="esc" viewBox="0 0 48 54" aria-hidden="true"><path class="e" d="M24 2 45 9V28C45 40 36 48 24 52 12 48 3 40 3 28V9Z"/><path class="b" d="M24 7 40 12.5V28C40 37 33.5 43 24 46.5 14.5 43 8 37 8 28V12.5Z"/>${IC[q]?`<g class="g" transform="translate(12 14)">${IC[q]}</g>`:`<text x="24" y="35" text-anchor="middle">${q}</text>`}</svg>`;
function insignias(id,L,lar){const ses=L.filter(r=>!r.prueba),m=mejor(id),meta=S.E[id].meta;
  const I=[["Primera prueba",L.some(r=>r.prueba),"estrella"],["Sesión completa",ses.some(completo),"hecho"],["5 sesiones",ses.length>=5,5],["10 sesiones",ses.length>=10,10],["25 sesiones",ses.length>=25,25],["Media meta",m*2>=meta,"½"],["Meta conseguida",m>=meta,"trofeo"]];
  if(!lar)return `<section class="card"><h2 class="t3">Insignias: ${I.filter(x=>x[1]).length} de ${I.length}</h2><div class="insig-r" aria-hidden="true">${I.map(([,ok,q])=>`<span class="${ok?"ok":""}">${escudo(q)}</span>`).join("")}</div><button class="btn block" data-a="insignias">Ver qué es cada una</button></section>`;
  return `<ul class="insig">${I.map(([t,ok,q])=>`<li class="${ok?"ok":""}">${escudo(q)}<span>${t}<small>${ok?"Conseguida":"Pendiente"}</small></span></li>`).join("")}</ul>`}
const COPA='<svg class="copa" viewBox="0 0 48 48" aria-hidden="true"><path d="M13 9H5v4c0 6 4 10 10 10M35 9h8v4c0 6-4 10-10 10" fill="none" stroke="#d99a00" stroke-width="3.5"/><path d="M12 5H36V18a12 12 0 0 1-24 0Z" fill="#ffca28"/><path d="M29 5H36V18a12 12 0 0 1-12 12c4-3 5-8 5-12Z" fill="#d99a00"/><path d="M21.5 29H26.5V36H21.5Z" fill="#d99a00"/><path d="M14 43V40a4 4 0 0 1 4-4H30a4 4 0 0 1 4 4V43Z" fill="#ffca28"/><path d="M17 9V18a7 7 0 0 0 2 5" fill="none" stroke="#fff3c4" stroke-width="2.5" stroke-linecap="round"/></svg>';
// Del primer máximo (la primera prueba o, si no hay, el primer día) a la mejor marca
function comparativa(id,T){const L=reales(T).filter(r=>suma(r.hechas));if(L.length<2)return "";const p0=L.find(r=>r.prueba)||L[0],a=Math.max(...p0.hechas),m=mejor(id);if(!a||!m)return "";const q=Math.round((m-a)/a*100);
  const f=(t,s,n,c)=>`<div class="cmp ${c}"><span>${t} <small>${s}</small></span><b>${num(id,n)}</b><i aria-hidden="true"><i style="width:${Math.max(4,n/m*100)}%"></i></i></div>`;
  return `<section class="card comp"><h2 class="t3">Del principio a hoy</h2>${f("Al empezar",fecha(p0.t),a,"c0")}${f("Tu mejor marca",fecha(L.find(r=>r.hechas.includes(m)).t),m,"c1")}<p class="hint"><b>${q>0?"+":""}${nf(q)} %</b> ${p0.prueba?"desde la primera prueba":"desde el primer día"}.</p></section>`}
function vProgreso(){const v=IDS.filter(id=>S.E[id].ver||de(id).length);if(!v.includes(ejP))ejP=v[0]||"flexiones";
  const id=ejP,d=EJ[id],L=de(id),tot=r=>suma(r.hechas),nm=d.n.toLowerCase();
  let h=`<div class="cab"><h1>Progreso</h1></div><div class="ejs" role="group" aria-label="Ejercicio">${v.map(x=>`<button data-ejp="${x}" aria-pressed="${x===id}" >${pic(x)}<span>${EJ[x].n}</span></button>`).join("")}</div><h2 class="ej-t">${d.n}</h2>`;
  if(!L.length)return h+`<section class="card vacio">${hero(id)}<p>Aquí verás tu récord, tu evolución y cada sesión de ${nm}.</p>${listo(id)?`<button class="btn pri" data-a="ir-hoy">Ir a Hoy</button>`:`<button class="btn pri" data-a="prueba" data-ej="${id}">${ico("play")}Hacer la primera prueba</button>`}</section>`;
  const lun=ini(Date.now());lun.setDate(lun.getDate()-(lun.getDay()+6)%7);const ses=L.filter(r=>!r.prueba),m=mejor(id),R=reales(L),rec=R.find(r=>r.hechas.includes(m))||L[0];
  h+=`<div class="prog"><div><section class="card record"><div class="rc-i">${COPA}</div><div><small>Récord personal</small><b>${num(id,m)}</b><span>${d.t?"aguantando":m===1?d.una+" seguida":d.varias+" seguidas"} · ${fecha(rec.t)}</span></div></section>
  <section class="card"><h2 class="t3">Meta de ${nm}</h2>${metaBarra(id)}${metaTxt(id,true)}${listo(id)?`<p class="hint">${S.E[id].niv?`Programa: nivel ${S.E[id].niv}, sesión ${S.E[id].ses+1}. `:""}${subir(id)}</p>`:""}</section>
  ${comparativa(id,L)}<div class="tres cifras"><div><b>${num(id,suma(R.map(tot)))}</b>${d.t?"en total":d.varias+" en total"}</div><div><b>${nf(ses.length)}</b>${ses.length===1?"sesión":"sesiones"}</div><div><b>${num(id,suma(R.filter(r=>r.t>=+lun).map(tot)))}</b>esta semana</div></div>
  ${grafica(id,L)}</div><div>`;
  const vis=todos?L:L.slice(-5);
  h+=`<h2>Sesiones y pruebas</h2><section class="card filas">${vis.slice().reverse().map(r=>regHTML(r,true)).join("")}</section>`;
  if(vis.length<L.length)h+=`<button class="btn block" data-a="todos">Ver las ${L.length}</button>`;
  return h+`<div class="tras">${insignias(id,L)}</div></div></div>`}
const seg=(id,t,ops,val,cl)=>`<div class="aj"><h3 id="g-${id}">${t}</h3><div class="seg ${cl||""}" role="group" aria-labelledby="g-${id}">${ops.map(([k,l])=>`<button data-pref="${id}" data-v="${k}" aria-pressed="${String(val)===String(k)}">${l}</button>`).join("")}</div></div>`;
const fila=(a,t,s,c,i)=>`<button class="fila ${c||""}" data-a="${a}">${i?`<i class="fi" aria-hidden="true">${ico(i)}</i>`:""}<span><b>${t}</b>${s?`<small>${s}</small>`:""}</span><i class="chev" aria-hidden="true">›</i></button>`;
// Interruptor de sí o no: toda la fila se pulsa
const sw=(id,t,s)=>`<button class="fila" role="switch" aria-checked="${PREF[id]}" data-sw="${id}"><span><b>${t}</b>${s?`<small>${s}</small>`:""}</span><span class="sn" aria-hidden="true">${PREF[id]?"Sí":"No"}</span><span class="interr" aria-hidden="true"><i></i></span></button>`;
const gt=(i,t)=>`<h2 class="gt"><span class="gi">${ico(i)}</span>${t}</h2>`;
function vAjustes(){
  return `<div class="cab"><h1>Ajustes</h1></div><div class="ajs">
  <div class="grupo">${gt("aspecto","Apariencia")}<section class="card">${seg("fs","Tamaño de letra",[["s",.8,"Pequeña"],["m",1,"Normal"],["l",1.25,"Grande"],["xl",1.5,"Muy grande"]].map(([k,e,l])=>[k,`<span class="aa" style="font-size:${e}rem" aria-hidden="true">A</span><small>${l}</small>`]),PREF.fs)}<p class="previa">Así se lee: <b>4 × 12</b> · Hoy toca</p>${seg("theme","Aspecto",[["dark","Oscuro"],["light","Claro"],["auto","Automático"]].map(([k,l])=>[k,`<span class="mt ${k}" aria-hidden="true"></span><small>${l}</small>`]),PREF.theme,"temas")}</section></div>
  <div class="grupo" id="g-ejs">${gt("pesa","Ejercicios")}<section class="card filas">${IDS.map(id=>{const e=S.E[id];return `<button class="fila" data-ajej="${id}"><span class="pc">${pic(id)}</span><span><b>${EJ[id].n}</b><small>${e.ver?"A la vista":"Oculto"} · Meta: ${num(id,e.meta)}${e.niv?` · Programa: nivel ${e.niv}, sesión ${e.ses+1}`:e.neg?" · Negativas":e.base?" · Por serie: "+num(id,e.base):""}${e.series&&!e.niv?` · ${e.series} series`:""}${e.descanso&&!e.niv?" · Descanso: "+mmss(e.descanso):""}</small></span><i class="chev" aria-hidden="true">›</i></button>`}).join("")}</section></div>
  <div class="grupo">${gt("reloj","Entrenamiento")}<section class="card">${seg("series","Series por sesión",[[3,"3"],[4,"4"],[5,"5"]],PREF.series)}${seg("descanso","Descanso entre series",[30,45,60,90,120].map(s=>[s,mmss(s)]),PREF.descanso)}<p class="hint" style="margin:10px 0 0">Valen para todos, salvo los que tengan los suyos en Ejercicios.</p></section>
  <section class="card filas">${sw("tic","Sonido al contar cada una")}${sw("sonido","Pitidos de descanso y de tiempo")}${"vibrate" in navigator?sw("vibra","Vibración"):""}${"audioSession" in navigator?sw("fuerte","Sonar aunque el móvil esté en silencio","Puede parar la música que tengas puesta"):""}${fila("probar","Probar sonido",IS_IOS&&!PREF.fuerte?`Si no lo oyes, quita el modo silencio del ${IS_IPAD?"iPad":"iPhone"} y sube el volumen`:"","","sonido")}</section></div>
  <div class="grupo">${gt("instalar","Instalar en el móvil")}<section class="card filas">${isStandalone()?`<p class="hint" style="margin:14px 0">✓ Ya la estás usando como app instalada.</p>`:fila("instalar","Cómo añadirla a la pantalla de inicio","Sin tienda y sin registrarse","","instalar")}</section></div>
  <div class="grupo">${gt("datos","Tus datos")}<section class="card filas">${fila("copia","Guardar copia",PREF.copiaT?"Última copia: "+cuando(PREF.copiaT):"Aún no has guardado ninguna","","copia")}${fila("restaurar","Restaurar copia","Sustituye lo que hay ahora","","instalar")}${fila("borrar-todo","Borrar todo","Sesiones, pruebas y series","danger","borrar")}<input type="file" id="arch" accept=".json,application/json" hidden></section></div>
  <div class="grupo">${gt("info","Acerca de")}<section class="card"><div class="acerca"><img src="icon-192.png" alt="" width="58" height="58"><div><b>Fitness</b><br><span class="hint">Creada por Carlos Moreno Otto</span></div></div><p class="hint">© 2026 Carlos Moreno Otto. Todos los derechos reservados. Uso personal gratuito. Ilustraciones e iconos: kits de diseño «Fitness B», «Fitness-Iconos» y «Fitness-03», aportados por el autor. Letra de los títulos y los números: Barlow Condensed (Jeremy Tribby), licencia SIL Open Font License 1.1.</p><div class="fila-b"><a class="btn" href="${REPO}/issues" target="_blank" rel="noopener">Contacto y sugerencias</a><button class="btn" data-a="privacidad">Privacidad</button></div></section></div>
  <div class="grupo">${gt("libro","Método y fuentes")}<section class="card filas">${fila("fuentes","De dónde sale el método","Series al 75 % de tu máximo","","libro")}</section></div>
  <div class="grupo">${gt("aviso","Aviso")}<section class="card"><p style="margin:0">${AVISO}</p></section></div>
  <div class="grupo">${gt("version","Versión")}<section class="card filas">${fila("buscar","Buscar actualizaciones",`<span id="upd" role="status">Versión ${VERSION}. Se actualiza sola.</span>`,"","version")}${fila("novedades","Ver novedades","","","estrella")}</section></div></div>`}
let pintado="";
function render(foco){const dia=new Date().toDateString();if(pintado&&pintado!==dia)dest=null; // al cambiar de día, la portada vuelve a lo que toca
  document.body.classList.toggle("en-hoy",tab==="hoy");
  $("#app").innerHTML={hoy:vHoy,cal:vCal,progreso:vProgreso,ajustes:vAjustes}[tab]();pintado=dia;
  $("#tabs").innerHTML=TABS.map(([k,l])=>`<button data-tab="${k}"${tab===k?' aria-current="page"':""}>${ico(k)}<span>${l}</span></button>`).join("");
  if(foco){const e=$(foco);e&&e.focus({preventScroll:true})}}
// Al llegar a una pantalla, las barras y las marcas aparecen con un movimiento breve (sin él, si el móvil pide menos movimiento)
let llegaT;function llega(c){const a=$("#app");a.classList.remove("llega","cambia");void a.offsetWidth;a.classList.add(c||"llega");clearTimeout(llegaT);llegaT=setTimeout(()=>a.classList.remove("llega","cambia"),900)}
function ir(t){tab=t;mes=anio=null;calV="mes";aspecto();render(`[data-tab="${t}"]`);llega();scrollTo(0,0)}

/* ===================== SESIÓN ===================== */
let cambio=0,cerrada=0,ultPit=-1,ultQ=-1,sono=false,avisado=false,ultToque=0,reloj=0,pre=0,ultPct=0,pulso=false;
const fase=f=>{C.fase=f;cambio=Date.now()};
const fija=()=>!!(C.neg||C.pg); // ni en las negativas ni en el programa hay serie al máximo
const libre=()=>!!C.prueba||!fija()&&C.hechas.length===C.plan.length-1; // serie sin tope: todas las que se pueda
function empezar(d){const id=d.ej,e=S.E[id];if(!EJ[id]||!listo(id))return;const pg=pgDe(id);C={ej:id,plan:pg?pgS(pg).slice():Array(serDe(id)).fill(e.base),hechas:[],fase:"serie",cuenta:0,hasta:0,total:descDe(id),ini:0,...(pg?{pg}:e.neg?{neg:e.neg}:{})};cuentaAtras(id);abreSesion()}
// Antes de la primera prueba de todas, qué es y el aviso de salud
const PRIMERA=id=>`<p>${EJ[id].t?"Aguanta todo lo que puedas, sin límite.":"Haz todas las que puedas de una vez, sin parar y sin límite de tiempo."} Con ese número, la app pone tus series: el 75 % de tu máximo.${EJ[id].neg?" Si no te sale ninguna, empiezas con negativas: subir con ayuda y bajar despacio.":""}</p><p>Después se entrena un día sí y otro no, y la prueba se repite cada dos semanas.</p><p class="hintbox">${AVISO}</p>`;
function prueba(d){const id=d.ej;if(!EJ[id])return;
  if(!d.ya&&!S.log.some(r=>r.prueba)){openSheet("Tu primera prueba",PRIMERA(id),`<button class="btn pri gr block" data-a="prueba-ya" data-ej="${id}">${ico("play")}Empezar la prueba</button>`);return}
  C={ej:id,prueba:true,plan:[S.E[id].meta],hechas:[],fase:"serie",cuenta:0,hasta:0,total:60,ini:0};cuentaAtras(id);abreSesion()}
// Al empezar, tres segundos de cuenta atrás para colocarse (los ejercicios de aguantar ya tienen la suya, de cinco)
function cuentaAtras(id){pre=EJ[id].t?0:Date.now()+3000;ultPit=-1;ultPct=0}
function abreSesion(){preparaSonido();enSesion=true;cambio=Date.now();C.ini=0;guardia();$("#sesion").hidden=false;fondo(true);aspecto();despierta();
  if(C.fase==="descanso"&&C.hasta<=Date.now())fase("serie");
  clearInterval(reloj);reloj=setInterval(tic,200);pintaSesion()}
function salSesion(pop){enSesion=false;pre=0;clearInterval(reloj);
  // Sin nada hecho no queda nada a medias (una prueba abierta sin querer, por ejemplo)
  if(C){C.ini=0;if(C.fase==="serie"&&!C.hechas.length&&!C.cuenta)C=null}
  guardaC();$("#sesion").hidden=true;$("#sesion").innerHTML="";fondo(false);aspecto();despierta();cerrada=Date.now();
  if(pop!==true)suelta();render('[data-a="seguir"],.ej .btn,.resumen h2');llega();scrollTo(0,0)}
const fondo=v=>{["#app","#tabs"].forEach(s=>{$(s).inert=v});document.body.classList.toggle("con-hoja",v)};
function destello(){const s=$("#sesion");s.classList.remove("destello");void s.offsetWidth;s.classList.add("destello");setTimeout(()=>s.classList.remove("destello"),900)}
// Anillo de progreso alrededor del círculo: a, lo que lleva (de 0 a 100); de, desde dónde se anima
const aro=(a,de,id)=>`<svg class="aro" viewBox="0 0 120 120" aria-hidden="true"><circle class="pista" cx="60" cy="60" r="56"/><circle class="av"${id?` id="${id}"`:""} cx="60" cy="60" r="56" pathLength="100" style="--a:${a};--de:${de}"/></svg>`;
const sello=ok=>`<svg class="sello${ok?"":" med"}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" pathLength="100"/><path d="M19 33L28 42 46 23" pathLength="100"/></svg>`;
const pasos=()=>`<ol class="pasos" aria-label="Series">${C.plan.map((n,i)=>{const h=C.hechas.length,ya=i<h,a=i===h;return `<li class="${ya?"ya":a?"act":""}"${a?' aria-current="step"':""}>${ya?`<span class="sr">Hecha: </span>${num(C.ej,C.hechas[i])}`:num(C.ej,n)+(i===C.plan.length-1&&!fija()?"+":"")}</li>`}).join("")}</ol>`;
const ajuste=(i,t)=>{const id=C.ej,v=C.hechas[i];return `<div class="ajuste"><span>${t}</span><div><button class="x" data-aj="${i}" data-d="-1" aria-label="Menos en la serie ${i+1}"${v<=0?" disabled":""}>−</button><button class="esc-n" data-n="${i}" aria-label="${num(id,v)} en la serie ${i+1}: escribir el número">${num(id,v)}</button><button class="x" data-aj="${i}" data-d="1" aria-label="Más en la serie ${i+1}"${v>=tope(id)?" disabled":""}>+</button></div></div>`};
function pintaSesion(foco){guardaC();
  const id=C.ej,d=EJ[id],e=S.E[id],i=C.hechas.length,n=C.plan.length,L=libre(),p=C.plan[i],N=C.neg,su=id==="flexiones";let h,f; // su: con el móvil en el suelo se puede tocar en cada una
  const cab=t=>`<div class="ses-c">${C.fase==="fin"?`<button class="btn" data-a="no-guardar">No guardar</button>`:`<button class="btn" data-a="salir">Salir</button>`}<b>${pic(id)}<span>${t}</span></b></div>`;
  const tit=C.prueba?`${d.n} · Prueba`:n===1?`${d.n} · Una serie`:`${d.n} · Serie ${Math.min(i+1,n)} de ${n}`;
  if(C.fase==="serie"&&pre){f='[data-a="salta"]';
    h=cab(tit)+(C.prueba?"":pasos())+`<div class="centro"><div class="disco hueco prep" role="timer" aria-label="Cuenta atrás">${aro(100,100,"aro-p")}<b id="pre-n">3</b><span>Prepárate</span></div><p class="hint" style="margin:0">${C.prueba?"Haz todas las que puedas sin parar.":`Empiezas con ${cantN(id,p,N)}${N?`, bajando en ${N} segundos`:""}.`} ${id==="flexiones"?"Deja el móvil en el suelo.":"Deja el móvil a mano."}</p></div><button class="btn gr block" data-a="salta">Empezar ya</button>`;
  }else if(C.fase==="serie"&&d.t){f='[data-a="arranca"],[data-a="para"]';
    h=cab(tit)+(C.prueba?"":pasos())+`<div class="centro"><div class="disco hueco tiempo" role="timer" aria-label="${d.n}">${aro(0,0,"aro-t")}<b id="crono">${C.ini?"5":mmss(L?0:p)}</b><span id="crono-t">${C.ini?"Prepárate":"sin empezar"}</span></div><p class="hint" style="margin:0">${C.prueba?`Aguanta todo lo que puedas. Tu meta es ${mmss(e.meta)}.`:L?`La última: aguanta todo lo que puedas. Como mínimo, ${mmss(p)}.`:`Aguanta ${mmss(p)}. Al pulsar tienes 5 segundos para colocarte.`}</p></div><button class="btn pri gr block" data-a="${C.ini?"para":"arranca"}">${C.ini?"Parar":"Empezar"}</button>`;
  }else if(C.fase==="serie"){const q=p-C.cuenta,pct=Math.min(100,Math.round(C.cuenta/(C.prueba?e.meta:p)*100)),de=ultPct,pu=pulso;ultPct=pct;pulso=false;f='[data-a="hecha"]';
    h=cab(tit)+(C.prueba?"":pasos())+`<div class="centro" data-toca="cuenta"><button class="disco${pu?" pulso":""}" data-a="cuenta" aria-label="Contar una. ${L?"Llevas "+C.cuenta:"Quedan "+q}">${aro(pct,de)}<b>${L?C.cuenta:q}</b><span>${C.prueba?"de "+e.meta:L?"mínimo "+p:C.cuenta?"te quedan":N?q===1?"negativa":"negativas":q===1?d.una:d.varias}</span></button><p class="hint" style="margin:0">${N?`Sube con un salto o desde un banco y baja en ${N} segundos, sin dejarte caer. Al acabar, pulsa «Serie hecha».`:C.prueba?su?"Todas las que puedas, sin parar. Toca en cada una o apunta el número al final.":"Todas las que puedas, sin parar. Al acabar, pulsa «He terminado» y escribe cuántas.":L?su?"La última: todas las que puedas. Toca la pantalla en cada una, o hazlas y apunta el número al final.":"La última: todas las que puedas. Al acabar, pulsa «He terminado» y escribe cuántas.":su?"Deja el móvil en el suelo y toca la pantalla en cada una, o hazlas y pulsa el botón.":"Hazlas y pulsa «Serie hecha». Si alguien te las cuenta, puede tocar la pantalla en cada una."}</p></div><div class="fila-c"><button class="btn gr" data-a="menos"${C.cuenta?"":" disabled"}>−1</button><button class="btn pri gr" data-a="hecha">${L?"He terminado":C.cuenta?`Terminar con ${C.cuenta}`:"Serie hecha"}</button></div>`;
  }else if(C.fase==="descanso"){f='[data-a="ya"]';
    h=cab(`${d.n} · Descanso`)+pasos()+`<div class="centro"><div class="disco hueco desc" role="timer" aria-label="Descanso">${aro(100,100,"arco")}<b id="seg"></b><span>Descanso</span></div><p class="luego">Después: ${L?(d.t?"todo lo que aguantes":"todas las que puedas"):d.t?"aguantar "+mmss(p):cantN(id,p,N)}</p></div>${ajuste(i-1,"Has hecho")}<div class="fila-b"><button class="btn gr" data-a="mas15">+15 s</button><button class="btn pri gr" data-a="ya">Empezar ya</button></div>`;
  }else if(C.prueba){f="#fin-t";
    h=cab(tit)+`<div class="logro">${sello(true)}<h1 id="fin-t" tabindex="-1">${C.hechas[0]>=e.meta?"¡Meta conseguida!":"Prueba hecha"}</h1></div><section class="card" style="margin:0">${campo("num",id,C.hechas[0],d.t?"¿Cuánto has aguantado?":"¿Cuántas has hecho de una vez?")}<p class="hint" style="margin:8px 0 0">Tus series serán el 75 % de ${d.t?"este tiempo":"este número"}.${d.neg?" Si no te ha salido ninguna, también vale.":id==="flexiones"?" Si no te sale ninguna, hazlas con las rodillas apoyadas y escribe esas.":""}</p>${d.neg?`<button class="btn block" data-a="cero" style="margin-top:12px">No me ha salido ninguna</button>`:""}<p class="mal" id="num-mal" role="alert"></p></section><div class="pie"><button class="btn pri gr block" data-a="guardar">Guardar</button></div>`;
  }else{const a=avance(id,C.plan,C.hechas,N,C.pg),ok=completo(C);f="#fin-t";
    const tot=suma(C.hechas),nOk=C.plan.filter((x,k)=>C.hechas[k]>=x).length;
    h=cab(d.n)+`<div class="logro">${sello(ok)}<h1 id="fin-t" tabindex="-1">${!N&&Math.max(...C.hechas)>=e.meta?"¡Meta conseguida!":ok?"¡Sesión completa!":"Sesión hecha"}</h1></div>
    <div class="tres"><div><b>${num(id,tot)}</b>${d.t?"en total":N?tot===1?"negativa":"negativas":tot===1?d.una:d.varias}</div><div><b>${num(id,Math.max(...C.hechas))}</b>mejor serie</div><div><b>${nOk} de ${n}</b>${nOk===1?"serie completa":"series completas"}</div></div>
    <section class="card" style="margin:0"><h2 class="t3">¿Cuánto has hecho?</h2><p class="hint">Toca un número para escribirlo.</p>${C.hechas.map((_,k)=>ajuste(k,`Serie ${k+1} <span class="hint">de ${num(id,C.plan[k])}${k===n-1&&!fija()?"+":""}</span>`)).join("")}</section>
    <p class="hintbox" id="que" style="margin:0">${a.t||"Se guarda sin cambiar tus series."}</p><div class="pie"><button class="btn pri gr block" data-a="guardar">Guardar</button></div>`}
  $("#sesion").innerHTML=`<div class="ses">${h}</div>`;
  if(C.fase==="descanso")pintaTiempo();
  const el=$(foco||f);el&&el.focus({preventScroll:true})}
function pintaTiempo(){const s=Math.max(0,Math.ceil((C.hasta-Date.now())/1000)),e=$("#seg");if(!e)return s;const t=mmss(s);if(e.textContent!==t)e.textContent=t;$("#arco").style.setProperty("--a",Math.min(100,Math.max(0,(C.hasta-Date.now())/C.total/10)).toFixed(1));return s}
function tic(){if(!enSesion||!C)return;
  if(pre){const q=pre-Date.now(),s=Math.ceil(q/1000),e=$("#pre-n");
    if(q<=0){pre=0;cambio=Date.now();pita(880,.4);vibra([200]);pintaSesion();di("Ya");return}
    if(e&&s!==ultPit){ultPit=s;e.textContent=s;$("#aro-p").style.setProperty("--a",Math.round((s-1)/3*100));pita(520,.12);vibra([60])}return}
  if(C.fase==="serie"&&EJ[C.ej].t&&C.ini){crono();return}
  if(C.fase!=="descanso")return;const s=pintaTiempo();
  if(s<=0){const tarde=Date.now()-C.hasta>1500,L=libre();fase("serie");if(!tarde){pita(880,.5);vibra([300]);destello()}pintaSesion();$("#sesion").scrollTop=0;di(`Serie ${C.hechas.length+1}${L?", la última":""}`);return}
  if(s<=3&&s!==ultPit){ultPit=s;pita(520,.12);vibra([60])}}
// Ejercicios de aguantar: 5 segundos para colocarse y después el reloj
function crono(){const ahora=Date.now(),L=libre(),p=C.plan[C.hechas.length],e=$("#crono"),t=$("#crono-t"),ar=$("#aro-t");if(!e)return;
  if(ahora<C.ini){const s=Math.ceil((C.ini-ahora)/1000);e.textContent=s;ar.style.setProperty("--a",((C.ini-ahora)/50).toFixed(1));if(s<=3&&s!==ultPit){ultPit=s;pita(520,.12)}return}
  const el=Math.floor((ahora-C.ini)/1000);ar.style.setProperty("--a",Math.min(100,(ahora-C.ini)/10/(C.prueba?S.E[C.ej].meta:p)).toFixed(1));
  if(!sono){sono=true;pita(880,.4);vibra([200]);di("Ya")}
  if(L){e.textContent=mmss(el);t.textContent=C.prueba?"de "+mmss(S.E[C.ej].meta):el>=p?"✓ mínimo hecho":"mínimo "+mmss(p);
    if(el>=p&&!avisado){avisado=true;pita(660,.2);vibra([120]);di(C.prueba?"Meta":"Mínimo hecho")}
    if(el>=tope(C.ej))terminaSerie(tope(C.ej))}
  else{const q=p-el;if(q<=0){pita(880,.5);vibra([300]);destello();terminaSerie(p);return}
    e.textContent=mmss(q);t.textContent="aguanta";if(q<=3&&q!==ultQ){ultQ=q;pita(520,.12)}}}
function terminaSerie(n){C.hechas.push(n);C.cuenta=0;C.ini=0;ultPct=0;vibra([80]);
  if(C.hechas.length>=C.plan.length){fase("fin");C.fin=Date.now();di(C.prueba?"Prueba terminada":"Has terminado")}
  else{C.total=C.pg?PROG[C.pg[0]-1].p[C.pg[1]][C.hechas.length-1]:descDe(C.ej);C.hasta=Date.now()+C.total*1000;ultPit=-1;fase("descanso");di(`Descanso de ${C.total} segundos`)}
  pintaSesion();$("#sesion").scrollTop=0}
const libreT=t=>{while(S.log.some(r=>r.t===t))t++;return t},ordena=()=>S.log.sort((a,b)=>a.t-b.t);
const minP=id=>EJ[id].neg?0:1; // lo mínimo que vale como prueba: cero, donde hay programa para empezar
function guardarSesion(){const c=C,id=c.ej,pr=c.prueba;
  if(pr){const n=leeCampo("num",id,minP(id));if(n===null||Number.isNaN(n)){$("#num-mal").textContent=`Escribe ${rango(id,minP(id))}.`;enfoca("num",id);return}c.hechas=[n]}
  S=normaliza(store.get(KEY,S)); // lo último guardado, por si otra ventana ha cambiado algo
  const t=libreT(c.fin||Date.now()),a=foto(id); // la hora es la de terminar, aunque se guarde más tarde
  let msg;if(pr)msg=aplicaPrueba(id,c.hechas[0])+(haceDias(t)?"":" Mañana descansas.");else{const a=avance(id,c.plan,c.hechas,c.neg,c.pg);S.E[id]=a.e;msg=a.t}
  S.log.push({t,ej:id,plan:c.plan,hechas:c.hechas,...(pr?{prueba:true}:{}),...(c.neg?{neg:c.neg}:{}),...(c.pg?{pg:c.pg}:{}),a});ordena();
  const ok=guarda();C=null;guardaC();tab="hoy";dest=null;salSesion();if(ok)toast(("Guardado. "+msg).trim());
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}}
/* Sonido, vibración y pantalla encendida */
let audio=null,vela=null;
function preparaSonido(){if(!PREF.sonido&&!PREF.tic)return;try{if(navigator.audioSession)navigator.audioSession.type=PREF.fuerte?"playback":"auto"}catch(e){}
  try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();if(audio.state!=="running")audio.resume()}catch(e){}}
function pita(f,d,cual){if(!PREF[cual||"sonido"]||!audio)return;try{const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.5,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
function vibra(p){if(PREF.vibra&&navigator.vibrate)try{navigator.vibrate(p)}catch(e){}}
async function despierta(){try{if(enSesion&&document.visibilityState==="visible"){if(!vela&&navigator.wakeLock){const v=await navigator.wakeLock.request("screen");if(!enSesion){v.release();return}vela=v;v.addEventListener("release",()=>{if(vela===v)vela=null})}}else if(vela){const v=vela;vela=null;await v.release()}}catch(e){}}

/* ===================== HOJAS Y «ATRÁS» ===================== */
// Un solo paso de historial protege las capas: «atrás» cierra la hoja o sale de la sesión sin perderla.
// Al cerrar con un botón, ese paso se quita para que «atrás» no se quede sin hacer nada
let guardada=false,ignoraPop=false,vuelve=null,PQ=null;
function guardia(){if(!guardada){history.pushState({capa:1},"");guardada=true}}
function suelta(){if(guardada&&!ignoraPop&&!enSesion&&$("#sheet").hidden){ignoraPop=true;history.back()}}
addEventListener("popstate",()=>{guardada=false;
  if(ignoraPop){ignoraPop=false;if(enSesion||!$("#sheet").hidden)guardia();return}
  if(!$("#sheet").hidden){closeSheet(true);if(enSesion)guardia()}else if(enSesion)salSesion(true)});
function openSheet(tit,cuerpo,pie){const s=$("#sheet");if(s.hidden)vuelve=document.activeElement;guardia();
  s.innerHTML=`<div class="sheet-bg" data-cierra><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="sh-t"><button class="xbtn" data-cierra aria-label="Cerrar">✕</button><h2 id="sh-t">${tit}</h2>${cuerpo}<div class="pila" style="margin-top:16px">${pie||`<button class="btn pri block" data-cierra>Entendido</button>`}</div></div></div>`;
  s.hidden=false;fondo(true);$("#sesion").inert=true;s.querySelector(".xbtn").focus()}
function closeSheet(pop){const s=$("#sheet");if(s.hidden)return;s.hidden=true;s.innerHTML="";PQ=FR=null;$("#sesion").inert=false;if(!enSesion)fondo(false);if(vuelve&&document.contains(vuelve))vuelve.focus({preventScroll:true});if(pop!==true)suelta()}
function pregunta(tit,txt,si,fn){openSheet(tit,`<p>${txt}</p>`,`<button class="btn danger block" data-a="si">${si}</button><button class="btn block" data-cierra>Cancelar</button>`);PQ=fn}
function hojaFecha(ts){const a=+ini(ts),rs=S.log.filter(r=>+ini(r.t)===a),b=c=>`<button class="btn ${c}block" data-apunta="${a}">Apuntar un entrenamiento</button>`;
  openSheet(fecha(ts),rs.length?`<div>${rs.map(r=>regHTML(r)).join("")}</div>`:`<p>No hay nada apuntado este día.</p>`,rs.length?b("")+`<button class="btn pri block" data-cierra>Entendido</button>`:b("pri "))}
// Apuntar algo de un día (r: null) o corregir lo ya guardado
let FR=null;
function hojaReg(f,foco){FR=f;const {ej,pr,r}=f,n=pr?1:r?r.hechas.length:S.E[ej].niv?5:serDe(ej),e=S.E[ej],N=!pr&&(r?r.neg:e.neg);let h="";
  if(!r)h=`<div class="campo"><label for="fr-ej">Ejercicio</label><select id="fr-ej">${IDS.map(id=>`<option value="${id}"${id===ej?" selected":""}>${EJ[id].n}</option>`).join("")}</select></div><div class="seg dos" role="group" aria-label="Qué hiciste"><button data-frp="0" aria-pressed="${!pr}">${e.neg?"Negativas":"Sesión"}</button><button data-frp="1" aria-pressed="${pr}">Prueba de máximo</button></div>`;
  h+=`<div class="${pr?"":"fr-s"}${EJ[ej].t?" t":""}">${Array.from({length:n},(_,i)=>campo("fr"+i,ej,r?r.hechas[i]:0,pr?EJ[ej].t?"¿Cuánto aguantaste?":"¿Cuántas de una vez?":"Serie "+(i+1),!!r)).join("")}</div>`;
  const q=r?ultimo(r)?"Es lo último que hiciste de este ejercicio: tus series se vuelven a calcular.":"Tus series no cambian.":pr&&!listo(ej)?"Con esta prueba se ponen tus series.":"Tus series no cambian."+(pr?"":" Deja vacías las que no hiciste.");
  openSheet(r?`Corregir ${N?"negativas":EJ[ej].n.toLowerCase()}`:"Apuntar un entrenamiento",`<p class="hint">${fecha(f.ts)}</p>${h}<p class="hint" style="margin:10px 0 0">${q}</p><p class="mal" id="fr-mal" role="alert"></p>`,`<button class="btn pri block" data-greg>Guardar</button>`);
  if(foco)$(foco).focus()}
function guardaReg(){const {ej,pr,r,ts}=FR,n=pr?1:r?r.hechas.length:S.E[ej].niv?5:serDe(ej),m0=pr?minP(ej):0;let v=Array.from({length:n},(_,i)=>leeCampo("fr"+i,ej,m0));
  if(!r)v=v.filter(x=>x!==null);const mal=t=>{$("#fr-mal").textContent=t};
  if(v.some(x=>x===null||Number.isNaN(x))){mal(`Escribe ${rango(ej,m0)}${n>1?" en cada serie":""}.`);return}
  if(!v.length||!suma(v)&&!(pr&&!m0)){mal(pr?`Escribe ${rango(ej,m0)}.`:"Escribe al menos una serie.");return}
  S=normaliza(store.get(KEY,S));let m="Tus series no cambian.";const calc=x=>{if(x.prueba)m=aplicaPrueba(ej,x.hechas[0]);else{const a=avance(ej,x.plan,x.hechas,x.neg,x.pg);S.E[ej]=a.e;m=a.t}};
  if(r){const x=S.log.find(q=>q.t===r.t);if(!x){closeSheet();render();return}const u=ultimo(x);x.hechas=v;if(u){vuelveA(x);calc(x)}}
  else{const e=S.E[ej],hoy=+ini(Date.now())===ts,x={t:libreT(hoy?Date.now():new Date(ts).setHours(12)),ej,plan:pr?[e.meta]:e.base&&!e.niv?Array(serDe(ej)).fill(e.base):v.slice(),hechas:v,...(pr?{prueba:true}:e.neg?{neg:e.neg}:{})};if(pr&&!listo(ej)){x.a=foto(ej);calc(x)}S.log.push(x);ordena()}
  const ok=guarda();closeSheet();render();if(ok)toast(`${r?"Corregido":"Apuntado"}. ${m}`)}
// Escribir el número de una serie, en vez de ir de uno en uno
function hojaSerie(i){const id=C.ej;openSheet(`Serie ${i+1}`,campo("ns",id,C.hechas[i],EJ[id].t?"¿Cuánto has aguantado?":"¿Cuántas has hecho?")+`<p class="mal" id="ns-mal" role="alert"></p>`,`<button class="btn pri block" data-gserie="${i}">Guardar</button>`);enfoca("ns",id)}
const sel=(k,t,ops,v)=>`<div class="campo"><label for="${k}">${t}</label><select id="${k}">${ops.map(([x,l])=>`<option value="${x}"${x===v?" selected":""}>${l}</option>`).join("")}</select></div>`;
function hojaEj(id){const d=EJ[id],e=S.E[id];
  openSheet(d.n,`${campo("ej-meta",id,e.meta,d.t?"Meta: cuánto quieres aguantar":"Meta: cuántas quieres hacer en una serie")}
  <div style="margin-top:14px">${e.niv?`<p class="hint" style="margin:0"><b>Sigues el programa por niveles</b>: nivel ${e.niv}, sesión ${e.ses+1} de ${pgN(pgDe(id))}. Las series y los descansos son los de cada sesión.</p>`:e.neg?`<p class="hint" style="margin:0"><b>Ahora haces negativas</b>: ${NEG_N} por serie, bajando en ${e.neg} segundos. Cuando te salga una dominada en la prueba, la app pasa a contarlas.</p>`:campo("ej-base",id,e.base,"Por serie")+`<p class="hint" style="margin:6px 0 0">Lo pone la prueba (el 75 % de tu máximo) y lo ajusta cada sesión. Cámbialo solo si no te cuadra.</p>`}</div>
  ${d.prog?`<button class="btn block" data-a="programa" style="margin-top:12px">${e.niv?"Ver o cambiar el programa":"Ver el programa por niveles"}</button>`:""}
  ${e.niv?"":`<div class="dos-c">${sel("ej-series","Series",[[0,`General (${PREF.series})`],...SERIES.map(n=>[n,n])],e.series)}${sel("ej-desc","Descanso",[[0,`General (${mmss(PREF.descanso)})`],...DESCANSOS.map(n=>[n,mmss(n)])],e.descanso)}</div>`}
  <h3 id="g-ver" style="margin-top:16px">Verlo en Hoy</h3><div class="seg dos" role="group" aria-labelledby="g-ver"><button data-ver="1" aria-pressed="${e.ver}">Sí</button><button data-ver="0" aria-pressed="${!e.ver}">No</button></div><p class="mal" id="ej-mal" role="alert"></p>`,
  `<button class="btn pri block" data-guarda-ej="${id}">Guardar</button>`)}
// Programa por niveles: las sesiones de un nivel, para verlas y elegir por cuál seguir
let PV=null;
function hojaProg(n,foco){const id="flexiones",e=S.E[id],m=mejor(id),su=m>=50?3:m>=20?2:1;n=n||e.niv||su;const P=PROG[n-1],s=e.niv===n?e.ses:0,ok=new Set(S.log.filter(r=>r.pg&&r.pg[0]===n&&completo(r)).map(r=>r.pg[1]));PV={n,s};
  openSheet("Programa por niveles",`<p>54 sesiones en tres niveles, hasta 100 flexiones seguidas. Cada sesión trae sus series y sus descansos.</p>
  <div class="seg" role="group" aria-label="Nivel">${PROG.map((x,i)=>`<button data-pn="${i+1}" aria-pressed="${n===i+1}">Nivel ${i+1}<small>${x.m} seguidas</small></button>`).join("")}</div>
  <p class="hint" style="margin:12px 0 0">${e.niv?`Vas por el nivel ${e.niv}, sesión ${e.ses+1}.`:m?`Tu mejor serie es de ${m}: te va el nivel ${su}.`:"Si ya haces 20 seguidas, empieza por el nivel 2; si haces 50, por el 3."} Este nivel dura ${P.d[P.d.length-1]} días. Toca una sesión para empezar por ella.</p>
  <div class="ses-p">${P.s.map((x,i)=>`<button class="fila" data-ps="${i}" aria-pressed="${i===s}"><i class="rd" aria-hidden="true"></i><span><small>Sesión ${i+1} · Día ${P.d[i]}${ok.has(i)?" · ✓ Hecha":""}${e.niv===n&&e.ses===i?" · <b>Te toca</b>":""}</small><b class="plan">${x.join(" · ")}</b><small>${x.length>1?suma(x)+" en total. ":""}${pausas(P.p[i])}</small></span></button>`).join("")}</div>`,
  `<button class="btn pri block" data-a="pon-programa" id="pv-si"></button>${e.niv?`<button class="btn block" data-a="a-medida">Volver a las series a mi medida</button>`:""}`);
  $("#sheet .pila").classList.add("fija");pvBoton();
  if(foco)$(foco).focus();else if(s)$(`[data-ps="${s}"]`).scrollIntoView({block:"center"})}
function pvBoton(){const e=S.E.flexiones;$("#pv-si").textContent=e.niv===PV.n&&e.ses===PV.s?"Seguir donde estoy":`${e.niv?"Pasar a":"Empezar por"} la sesión ${PV.s+1} del nivel ${PV.n}`}
// Cambiar de plan a mano: borrar lo último ya no devuelve las series a como estaban antes
function ponPlan(niv,ses,m){const id="flexiones";S=normaliza(store.get(KEY,S));const e=S.E[id],igual=e.niv===niv&&e.ses===ses;if(!igual){e.niv=niv;e.ses=ses;e.ver=true;S.log.forEach(r=>{if(r.ej===id)delete r.a})}
  const ok=guarda();closeSheet();dest=id;ir("hoy");if(ok&&!igual)toast(m)}
const enlace=(u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const FUENTES=`<p><b>Series al 75 % de tu máximo.</b> De 3 a 5 series, con un minuto de descanso como mucho, un día sí y otro no, y una o dos más por serie cada semana. Es la preparación de flexiones de la ${enlace("https://www.in.gov/ilea/physical-fitness-standards/maximum-push-ups/","Indiana Law Enforcement Academy")}, que también recomienda hacerlas con las rodillas apoyadas si salen menos de 5 por serie.</p>
<p><b>Prueba de máximo, última serie al máximo y repetir lo que no se completa.</b> Del programa ${enlace("https://hundredpushups.com/","Hundred Pushups")}, de Steve Speirs.</p>
<p><b>Descansar entre un día y otro.</b> El ${enlace("https://pubmed.ncbi.nlm.nih.gov/19204579/","ACSM")} pide 48 horas para el mismo grupo muscular, y la ${enlace("https://www.nsca.com/education/articles/kinetic-select/determination-of-resistance-training-frequency/","NSCA")}, entre 1 y 3 días entre sesiones para quien empieza.</p>
<p><b>Negativas, si no sale ninguna dominada.</b> Series de ${NEG_N}, bajando entre 3 y 7 segundos y con un minuto de descanso o más: guía de dominadas de los ${enlace("https://www.marines.mil/Portals/1/Docs/PullupTrainingGuide.pdf","Marines de Estados Unidos")}. Los pasos de 3, 5 y 7 segundos y cuándo cambiar los pone la app.</p>
<p><b>Programa por niveles (opcional, solo en flexiones).</b> Las series, los descansos y los días de las 54 sesiones son los de la app Runtastic Push-Ups 1.13 para Android, con la que Fitness no tiene relación. El nivel 1 tiene días seguidos, con menos descanso del que pide el ACSM. Los dos días entre un nivel y el siguiente, repetir la sesión que no se completa y el nivel que se propone los pone esta app.</p>
<p><b>Lo que pone esta app y no viene de esas fuentes:</b> medir el máximo sin límite de tiempo; subir cada ${SUBE} sesiones completas, o cada ${SUBE_L} si subir supone más de un 10 % (en flexiones, siempre ${SUBE}); subir un 5 % en abdominales, sentadillas y plancha; bajar tras ${BAJA} sin completar; repetir la prueba cada dos semanas; usar el mismo método fuera de las flexiones; la racha, y las metas de fábrica, salvo las 50 flexiones.</p><p class="hint">Los enlaces abren páginas ajenas a la app.</p>`;
function descargar(n,t){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"application/json"}));a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2e4)}
async function hacerCopia(){const hecha=()=>{PREF.copiaT=Date.now();guardaPref();if(tab==="ajustes"&&$("#sheet").hidden&&!enSesion)render('[data-a="copia"]')};
  const t=JSON.stringify({app:"fitness",version:VERSION,datos:S,pref:PREF},null,1),d=new Date(),n=`fitness-${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}.json`;
  try{const f=new File([t],n,{type:"application/json"});if((IS_IOS||IS_ANDROID)&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});hecha();return}}catch(e){if(e&&e.name==="AbortError")return}
  descargar(n,t);hecha()}
async function leeCopia(f){let o=null;try{o=JSON.parse(await f.text())}catch(e){}
  const vieja=o&&o.app==="flexiones"&&o.datos&&Array.isArray(o.datos.log);
  if(!vieja&&(!o||o.app!=="fitness"||!o.datos||!Array.isArray(o.datos.log))){toast("Ese archivo no es una copia de Fitness");return}
  const n=vieja?deFlexiones(o.datos):normaliza(o.datos),cu=k=>`${k} ${k===1?"sesión o prueba":"sesiones y pruebas"}`;
  pregunta("Restaurar copia",`La copia${vieja?", de la app Flexiones,":""} tiene ${cu(n.log.length)}. Sustituirá lo que hay ahora (${cu(S.log.length)}).`,"Sustituir",()=>{S=n;C=null;guardaC();const ok=guarda();if(o.pref){const c=PREF.copiaT;PREF=limpiaPref(o.pref);PREF.copiaT=c;guardaPref();aspecto()}render();if(ok)toast("Copia restaurada")})}

/* ===================== INSTALAR EN LA PANTALLA DE INICIO ===================== */
const UA=navigator.userAgent;
const IS_IOS=/iPhone|iPad|iPod/.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const IS_ANDROID=/Android/.test(UA);
const IN_APP=/FBAN|FBAV|Instagram|Line\/|; wv\)|GSA\//.test(UA);
const IOS_OTHER=IS_IOS&&/CriOS|FxiOS|EdgiOS/.test(UA);
const IS_IPAD=/iPad/.test(UA)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
let deferredPrompt=null;
function iosVersion(){const sv=UA.match(/Version\/(\d+)(?:\.(\d+))?.*Safari/);if(sv&&!IOS_OTHER)return [+sv[1],+(sv[2]||0)];const os=UA.match(/OS (\d+)_(\d+)/);return os?[+os[1],+os[2]]:[0,0]}
function isStandalone(){return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true}
addEventListener("beforeinstallprompt",ev=>{ev.preventDefault();deferredPrompt=ev;if(tab==="hoy"&&$("#sheet").hidden)render()});
addEventListener("appinstalled",()=>{deferredPrompt=null;store.set("fitness-install-hide",1);closeSheet();render()});
function installBannerHTML(){
  if(isStandalone()||store.get("fitness-install-hide",0))return "";
  if(!IS_IOS&&!IS_ANDROID&&!deferredPrompt)return "";
  return `<div class="install-banner"><img src="icon-192.png" alt=""><div><b>Instálala en tu móvil</b>${IS_IOS?"Así el iPhone no borra tu progreso.":"A pantalla completa y sin conexión."}</div>
    <button class="x" id="ib-x" aria-label="No mostrar más el aviso de instalar">×</button><button class="btn pri" id="ib-how">${deferredPrompt?"Instalar":"Ver cómo"}</button></div>`;
}
async function installNow(){if(!deferredPrompt)return;deferredPrompt.prompt();try{await deferredPrompt.userChoice}catch(e){}deferredPrompt=null}
const SV=p=>`<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const SHARE_SVG=SV('<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>');
const DOTS_SVG=SV('<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>');
const MENU3_SVG=SV('<path d="M5 7h14M5 12h14M5 17h10"/>');
const HDOTS_SVG=SV('<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>');
const PLUS_SVG=SV('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>');
function openInstall(){
  if(deferredPrompt&&!IS_IOS){installNow();return}
  let body;
  if(IN_APP){
    body=`<p>Has abierto el enlace dentro de otra app. Para instalarla, ábrela primero en el navegador:</p>
      <ol class="steps-list"><li><span>Toca el menú ${DOTS_SVG} o el botón ${SHARE_SVG} de esta pantalla.</span></li>
      <li><span>Elige <b>«Abrir en ${IS_IOS?"Safari":"Chrome"}»</b> (o «Abrir en el navegador»).</span></li>
      <li><span>Allí, ve a <b>Ajustes → Cómo añadirla a la pantalla de inicio</b>.</span></li></ol>`;
  }else if(IS_IOS){
    const [maj,min]=iosVersion(),dev=IS_IPAD?"iPad":"iPhone";
    const ver=maj?`<p class="hintbox">Tu ${dev} tiene <b>iOS ${maj}${min?"."+min:""}</b>. Estos son los pasos para esa versión.</p>`:"";
    const end=`<li><span>Si aparece <b>«Abrir como app web»</b>, déjalo activado y pulsa <span class="kbd">Añadir</span> (arriba a la derecha).</span></li>
      <li><span>Listo: el icono <b>Fitness</b> aparecerá en tu pantalla de inicio. Ábrela siempre desde ahí.</span></li>`;
    if(maj&&(maj<16||(maj===16&&min<4))&&IOS_OTHER){
      body=ver+`<p>En esta versión de iOS solo se puede instalar desde <b>Safari</b>:</p>
        <ol class="steps-list"><li><span>Copia el enlace y ábrelo en <b>Safari</b>. <button class="btn" id="inst-copy" style="margin-top:6px">Copiar enlace</button></span></li>
        <li><span>Toca el botón <b>Compartir</b> ${SHARE_SVG} de la barra de abajo.</span></li>
        <li><span>Elige <b>«Añadir a pantalla de inicio»</b> ${PLUS_SVG}.</span></li>${end}</ol>`;
    }else if(IOS_OTHER){
      body=ver+`<p>Desde este navegador (o desde Safari):</p>
        <ol class="steps-list"><li><span>Toca el botón <b>Compartir</b> ${SHARE_SVG}, en la barra de direcciones o en el menú del navegador.</span></li>
        <li><span>Elige <b>«Añadir a pantalla de inicio»</b> ${PLUS_SVG}. Si no está, toca <b>«Más»</b> o baja en la lista.</span></li>${end}</ol>`;
    }else if(maj>=26){
      body=ver+`<ol class="steps-list">
        <li><span>${maj>=27&&!IS_IPAD?`Toca el botón ${MENU3_SVG} de tres rayas que está a la izquierda, dentro de la barra de la dirección (abajo).`:`Toca el botón ${HDOTS_SVG} que está a la derecha de la barra de la dirección${IS_IPAD?" (arriba)":" (abajo)"}.`}</span></li>
        <li><span>Toca <b>«Compartir»</b> ${SHARE_SVG}.</span></li>
        <li><span>Toca <b>«Ver más»</b> si hace falta, baja en la lista y elige <b>«Añadir a pantalla de inicio»</b> ${PLUS_SVG}.</span></li>${end}</ol>`;
    }else{
      body=ver+`<ol class="steps-list">
        <li><span>Toca el botón <b>Compartir</b> ${SHARE_SVG}${IS_IPAD?", arriba a la derecha.":", en el centro de la barra de abajo. Si no ves la barra, desliza un poco la página hacia arriba."}</span></li>
        <li><span>Baja en la lista y elige <b>«Añadir a pantalla de inicio»</b> ${PLUS_SVG}.</span></li>${end}</ol>`;
    }
  }else if(IS_ANDROID){
    body=`<p>En el móvil Android, con Chrome:</p><ol class="steps-list">
      <li><span>Toca el menú ${DOTS_SVG} (arriba a la derecha).</span></li>
      <li><span>Elige <b>«Añadir a pantalla de inicio»</b> o <b>«Instalar aplicación»</b>.</span></li>
      <li><span>Pulsa <span class="kbd">Instalar</span>. El icono aparecerá en tu pantalla de inicio.</span></li></ol>`;
  }else{
    body=`<p>Está pensada para el móvil: abre este mismo enlace en el teléfono y sigue los pasos que salen allí.</p>
      <ol class="steps-list"><li><span>En el ordenador también se puede instalar con Chrome o Edge: busca el icono de instalar ${PLUS_SVG} a la derecha de la barra de direcciones.</span></li></ol>`;
  }
  openSheet("Instalar la app",`<div class="about"><img src="icon-192.png" alt="" width="56" height="56"><span class="hint" style="margin:0">Gratis, sin tienda y sin registrarse</span></div>${IS_IOS&&!IN_APP&&S.log.length?`<div class="hintbox"><b>Haz antes una copia.</b> En el ${IS_IPAD?"iPad":"iPhone"}, la app instalada empieza vacía: no ve lo guardado en Safari. Guarda la copia aquí y, ya en la app, ve a <b>Ajustes → Restaurar copia</b>.<button class="btn block" id="inst-exp" style="margin-top:8px">${"Guardar copia"}</button></div>`:""}${body}
    <p class="hint">Una vez instalada se abre a pantalla completa, funciona sin conexión y se actualiza sola.</p>`,
    deferredPrompt?`<button class="btn pri block" id="inst-now">Instalar ahora</button>`:null);
}

/* ===================== EVENTOS ===================== */
const FRENO=["cero","hecha","ya","cuenta","guardar","arranca","para","menos"]; // tras cambiar de fase, un segundo toque sin querer no salta la siguiente
const ACC={empezar,prueba,"prueba-ya":d=>{const id=d.ej;closeSheet(true);prueba({ej:id,ya:true})},
  "no-guardar":()=>pregunta("¿Salir sin guardar?",`Se pierde ${C.prueba?"esta prueba":"esta sesión"}.`,"No guardar",()=>{C=null;salSesion()}),
  programa:()=>hojaProg(),"pon-programa":()=>ponPlan(PV.n,PV.s,`Programa: nivel ${PV.n}, sesión ${PV.s+1}`),"a-medida":()=>ponPlan(0,0,S.E.flexiones.base?"Vuelves a tus series a medida":"Haz la prueba para poner tus series"),
  insignias:()=>openSheet("Insignias",insignias(ejP,de(ejP),true)),
  cuenta:()=>{const t=Date.now();if(pre||t-ultToque<300)return;ultToque=t;// dos toques en menos de 0,3 s son uno
    C.cuenta=Math.min(tope(C.ej),C.cuenta+1);vibra([25]);const L=libre(),p=C.plan[C.hechas.length];
    if(!L&&C.cuenta>=p){pita(990,.12,"tic");terminaSerie(C.cuenta);return}
    if(L&&C.cuenta===(C.prueba?S.E[C.ej].meta:p)){pita(990,.3,"tic");di(C.prueba?"Meta":"Mínimo hecho")}else pita(700,.05,"tic");
    pulso=true;pintaSesion('[data-a="cuenta"]')},
  cero:()=>{$("#num").value=0;guardarSesion()},
  salta:()=>{pre=0;cambio=Date.now();pintaSesion()},
  menos:()=>{C.cuenta=Math.max(0,C.cuenta-1);pintaSesion(C.cuenta?'[data-a="menos"]':'[data-a="hecha"]')},
  hecha:()=>terminaSerie(C.cuenta||(C.prueba?0:C.plan[C.hechas.length])),
  arranca:()=>{C.ini=Date.now()+5000;ultPit=ultQ=-1;sono=avisado=false;pintaSesion()},
  para:()=>{const el=Math.floor((Date.now()-C.ini)/1000);if(el<0){C.ini=0;pintaSesion();return}terminaSerie(Math.min(tope(C.ej),el))},
  seguir:()=>{pre=0;abreSesion()},salir:()=>salSesion(),guardar:guardarSesion,"ir-hoy":()=>ir("hoy"),"ir-ajustes":()=>{ir("ajustes");$("#g-ejs").scrollIntoView({block:"start"})},todos:()=>{todos=true;render()},
  descartar:()=>pregunta("¿Descartar lo que tienes a medias?","No se guardará lo que llevas hecho.","Descartar",()=>{C=null;guardaC();render(".ej .btn")}),
  mas15:()=>{C.hasta+=15000;C.total=Math.max(C.total,Math.ceil((C.hasta-Date.now())/1000));ultPit=-1;guardaC();pintaTiempo()},
  ya:()=>{fase("serie");pintaSesion()},
  si:()=>{const f=PQ;closeSheet();f&&f()},
  "mes-ant":()=>{const h=new Date(),m=mes||new Date(h.getFullYear(),h.getMonth(),1);mes=new Date(m.getFullYear(),m.getMonth()-1,1);render('[data-a="mes-ant"]')},
  "mes-sig":()=>{const h=new Date(),m=mes||new Date(h.getFullYear(),h.getMonth(),1),s=new Date(m.getFullYear(),m.getMonth()+1,1);mes=s>h?null:s;render('[data-a="mes-sig"]:not(:disabled),[data-a="mes-ant"]')},
  probar:()=>{const s=PREF.sonido;PREF.sonido=true;preparaSonido();PREF.sonido=s;[0,350,700].forEach((d,i)=>setTimeout(()=>{const p=PREF.sonido;PREF.sonido=true;pita(i<2?520:880,i<2?.12:.5);PREF.sonido=p},d+60))},
  instalar:openInstall,copia:hacerCopia,restaurar:()=>$("#arch").click(),
  "borrar-todo":()=>pregunta("¿Borrar todo?","Se borran las sesiones, las pruebas y las series de todos los ejercicios. No se puede deshacer.","Borrar todo",()=>{S=normaliza(null);C=null;guardaC();guarda();render();toast("Borrado")}),
  privacidad:()=>openSheet("Privacidad",`<p>Fitness no recoge ningún dato. No hay cuentas, analítica ni publicidad.</p><p>Tus sesiones se guardan <b>solo en este dispositivo</b>. Si borras los datos del navegador o quitas la app, se pierden: guarda una copia desde Ajustes.</p><p>«Contacto y sugerencias» abre GitHub, y los enlaces de «Método y fuentes» abren las páginas de esas fuentes; cada una tiene sus propias normas.</p>`),
  fuentes:()=>openSheet("Método y fuentes",FUENTES),
  novedades:()=>verNovedades(null),leyenda:()=>openSheet("Cómo se lee",LEYENDA()),
  "ver-mes":()=>{calV="mes";render('[data-a="ver-mes"]')},"ver-anio":()=>{calV="anio";anio=mes?mes.getFullYear():null;render('[data-a="ver-anio"]')},
  "anio-ant":()=>{anio=(anio||new Date().getFullYear())-1;render('[data-a="anio-ant"]')},
  "anio-sig":()=>{const h=new Date().getFullYear();anio=Math.min(h,(anio||h)+1);render('[data-a="anio-sig"]:not(:disabled),[data-a="anio-ant"]')},
  buscar:async()=>{$("#upd").textContent="Buscando…";const v=await buscarVersion(true),m=$("#upd");if(m)m.textContent=!v?"No se ha podido comprobar. Prueba con conexión.":verCmp(v,VERSION)>0?`Hay una versión nueva (${v}). Se instalará en un momento.`:`Tienes la última versión (${VERSION}).`}};
document.addEventListener("click",e=>{const b=e.target.closest("button,[data-cierra]")||e.target.closest("[data-toca]");if(!b)return;const d=b.dataset;
  if(!enSesion&&Date.now()-cerrada<500)return; // el segundo toque de un doble toque no pulsa lo que queda debajo al cerrar la sesión
  if(enSesion)preparaSonido();
  if("cierra" in d){if(b.tagName==="BUTTON"||e.target===b)closeSheet();return}
  if(d.tab){if(d.tab==="hoy"&&tab==="hoy")dest=null;ir(d.tab);return}
  if(d.cal){hojaFecha(+d.cal);return}
  if(d.apunta){hojaReg({ts:+d.apunta,ej:IDS.find(id=>S.E[id].ver)||IDS[0],pr:false,r:null},"#fr-ej");return}
  if(d.corrige){const r=S.log.find(x=>x.t===+d.corrige);if(r)hojaReg({ts:r.t,ej:r.ej,pr:!!r.prueba,r});return}
  if(d.frp){hojaReg({...FR,pr:d.frp==="1"},`[data-frp="${d.frp}"]`);return}
  if("greg" in d){guardaReg();return}
  if(d.n){hojaSerie(+d.n);return}
  if(d.gserie){const i=+d.gserie,v=leeCampo("ns",C.ej,0);if(v===null||Number.isNaN(v)){$("#ns-mal").textContent=`Escribe ${rango(C.ej,0)}.`;return}
    C.hechas[i]=v;closeSheet();const y=$("#sesion").scrollTop;pintaSesion(`[data-n="${i}"]`);$("#sesion").scrollTop=y;return}
  if(d.mes){mes=new Date(anio||new Date().getFullYear(),+d.mes,1);calV="mes";render('[data-a="ver-mes"]');scrollTo(0,0);return}
  if(d.dest){dest=d.dest;render(".portada .btn");llega("cambia");scrollTo(0,0);di(EJ[dest].n);return}
  if(d.sw){PREF[d.sw]=!PREF[d.sw];guardaPref();render(`[data-sw="${d.sw}"]`);return}
  if(d.ejp){ejP=d.ejp;todos=false;render(`[data-ejp="${ejP}"]`);return}
  if(d.pn){hojaProg(+d.pn,`[data-pn="${d.pn}"]`);return}
  if(d.ps){PV.s=+d.ps;document.querySelectorAll("[data-ps]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));pvBoton();return}
  if(d.ajej){hojaEj(d.ajej);return}
  if(d.ver){document.querySelectorAll("[data-ver]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));return}
  if(d.guardaEj){const id=d.guardaEj,m=leeCampo("ej-meta",id,1),e2=S.E[id],lb=e2.neg||e2.niv?e2.base:leeCampo("ej-base",id,0),ba=lb||0,mb=Number.isNaN(lb);
    if(!m||mb){$("#ej-mal").textContent=!m?`En la meta, escribe ${rango(id,1)}.`:`En «Por serie», escribe ${rango(id,0)}.`;enfoca(m?"ej-base":"ej-meta",id);return}
    if(ba!==e2.base){e2.base=ba;e2.bien=e2.sobra=e2.mal=0;S.log.forEach(r=>{if(r.ej===id)delete r.a})}e2.meta=m;if(!e2.niv){e2.series=+$("#ej-series").value;e2.descanso=+$("#ej-desc").value}e2.ver=$('[data-ver="1"]').getAttribute("aria-pressed")==="true";
    const ok=guarda();closeSheet();render(`[data-ajej="${id}"]`);if(ok)toast("Guardado");return}
  if(d.aj){const i=+d.aj,id=C.ej;const p=paso(id),v=C.hechas[i];C.hechas[i]=ent(+d.d>0?Math.floor(v/p)*p+p:Math.ceil(v/p)*p-p,0,tope(id),0); // la plancha, a múltiplos de 5
    const y=$("#sesion").scrollTop,s=`[data-aj="${i}"][data-d="${d.d}"]`;pintaSesion(s+":not(:disabled)");$("#sesion").scrollTop=y;if(document.activeElement===document.body)$(`[data-aj="${i}"]:not(:disabled)`).focus();di(num(id,C.hechas[i]));return}
  if(d.borra){const r=S.log.find(x=>x.t===+d.borra);if(r)pregunta("¿Borrar esto?",`${fecha(r.t)} · ${EJ[r.ej].n} · ${r.prueba?"Prueba":"Sesión"} · ${r.hechas.map(n=>num(r.ej,n)).join(EJ[r.ej].t?" · ":"-")}. ${ultimo(r)&&r.a[5]&&(r.a[5]!==S.E[r.ej].niv||r.a[6]!==S.E[r.ej].ses)?`Vuelves a la sesión ${r.a[6]+1} del nivel ${r.a[5]}.`:!ultimo(r)||r.a[0]===S.E[r.ej].base?"Tus series no cambian.":r.a[0]?`Tus series vuelven a ${num(r.ej,r.a[0])}.`:"El ejercicio queda sin empezar."}`,"Borrar",()=>{if(ultimo(r))vuelveA(r);S.log=S.log.filter(x=>x.t!==r.t);guarda();render()});return}
  if(d.pref){PREF[d.pref]=d.v==="true"?true:d.v==="false"?false:d.pref==="descanso"||d.pref==="series"?+d.v:d.v;guardaPref();aspecto();render(`[data-pref="${d.pref}"][data-v="${d.v}"]`);return}
  if(b.id==="ib-how"||b.id==="inst-now"){b.id==="inst-now"?installNow():openInstall();return}
  if(b.id==="ib-x"){store.set("fitness-install-hide",1);render();return}
  if(b.id==="inst-exp"){hacerCopia();return}
  if(b.id==="inst-copy"){const u=location.origin+location.pathname;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>{b.textContent="✓ Enlace copiado"}).catch(()=>{b.textContent=u});return}
  const a=d.a||d.toca;
  if(a&&ACC[a]){if(enSesion&&FRENO.includes(a)&&Date.now()-cambio<500)return;ACC[a](d)}});
document.addEventListener("change",e=>{if(/^num(-[ms])?$/.test(e.target.id)&&C){C.hechas=[leeCampo("num",C.ej,0)||0];guardaC()}
  if(e.target.id==="fr-ej"&&FR)hojaReg({...FR,ej:e.target.value},"#fr-ej");
  if(e.target.id==="arch"&&e.target.files[0]){leeCopia(e.target.files[0]);e.target.value=""}});
document.addEventListener("keydown",e=>{const s=$("#sheet");
  if(e.key==="Enter"&&e.target.tagName==="INPUT"){const b=$("#sheet [data-guarda-ej],#sheet [data-gserie],#sheet [data-greg]")||s.hidden&&$('#sesion [data-a="guardar"]');if(b){e.preventDefault();b.click()}return}
  if(s.hidden)return;
  if(e.key==="Escape"){closeSheet();return}
  if(e.key==="Tab"){const f=[...s.querySelectorAll("button,a,input,select,textarea")];if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});
// Otra ventana de la app ha guardado algo: se lee lo último
addEventListener("storage",e=>{if(enSesion||e.key&&!e.key.startsWith(KEY))return;S=normaliza(store.get(KEY,null));C=leeCurso();PREF=limpiaPref(store.get(KEY+".pref",null));aspecto();if($("#sheet").hidden)render()});

/* ===================== ACTUALIZACIÓN AUTOMÁTICA ===================== */
// Al actualizarse, solo lo de la última versión; el resto se pide
function verNovedades(desde){const l=NOVEDADES.filter(([v])=>!desde||verCmp(v,desde)>0),v=desde?l.slice(0,1):l.slice(0,4);if(!v.length)return;
  openSheet(desde?"¡La app se ha actualizado!":"Novedades",v.map(([v,i])=>`<h3>Versión ${v}</h3><ul>${i.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`).join(""),l.length>v.length&&desde?`<button class="btn pri block" data-cierra>Entendido</button><button class="btn block" data-a="novedades">Ver versiones anteriores</button>`:null)}
// En cualquier dirección segura (también un dominio propio); no al abrir el archivo suelto
const EN_WEB=location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1";
let pendiente=false,ultB=0;
// Nunca se recarga en mitad de una sesión ni con una ventana abierta
const seguro=()=>!enSesion&&$("#sheet").hidden;
function actualizar(){if(!seguro()){pendiente=true;return}pendiente=false;$("#barra-act").hidden=false;setTimeout(()=>{if(!seguro()){$("#barra-act").hidden=true;pendiente=true;return}location.replace(location.pathname+"?u="+Date.now())},900)}
async function buscarVersion(f){if(!EN_WEB||f!==true&&Date.now()-ultB<4000)return null;ultB=Date.now();
  try{const j=await (await fetch("version.json?v="+Date.now(),{cache:"no-store"})).json(),v=String(j.version||"");if(!/^\d+(\.\d+)*$/.test(v))return null;if(verCmp(v,VERSION)>0)actualizar();return v}catch(e){return null}}
setInterval(()=>{if(pendiente)actualizar()},3000);setInterval(buscarVersion,90000);
function alVolver(){if(document.visibilityState!=="visible"){return}buscarVersion();despierta();if(enSesion&&audio)preparaSonido();if(!enSesion&&$("#sheet").hidden&&pintado!==new Date().toDateString())render()}
document.addEventListener("visibilitychange",alVolver);addEventListener("pageshow",alVolver);

aspecto();render();if(!guardaOk)$("#aviso-guardado").hidden=false;
if(traidos)setTimeout(()=>toast(`Hemos traído ${traidos===1?"tu entrenamiento":"tus "+traidos+" entrenamientos"} de Flexiones`),700);
if(/[?&]u=/.test(location.search))history.replaceState(null,"",location.pathname);
if(/[?&]instalar\b/.test(location.search)){history.replaceState(null,"",location.pathname);if(!isStandalone())setTimeout(openInstall,300)}
{const v=store.get("fitness-version",null);store.set("fitness-version",VERSION);if(v&&verCmp(VERSION,v)>0)setTimeout(()=>verNovedades(v),500)}
if(EN_WEB&&"serviceWorker" in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(r=>r.update()).catch(()=>{}));
