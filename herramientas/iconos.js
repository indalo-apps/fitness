// © 2026 Carlos Moreno Otto. Hace el icono recortable y og.png: node herramientas/iconos.js (necesita playwright)
const {chromium}=require("playwright"),fs=require("fs"),path=require("path");const R=path.join(__dirname,"..");
// El icono (un brazo en negro y oro) viene del kit «Fitness-03», en todos los tamaños. Aquí solo se hacen, a partir de icon-1024.png,
// el de Android con forma recortada (algo más pequeño, sin despegarlo de la esquina por donde sale el hombro) y og.png
const brazo="data:image/png;base64,"+fs.readFileSync(path.join(R,"icon-1024.png")).toString("base64");
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{}),p=await b.newPage();
  const foto=async(f,w,h,html)=>{await p.setViewportSize({width:w,height:h});await p.setContent(`<body style="margin:0">${html}`);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(R,f)})};
  await foto("icon-maskable-512.png",512,512,`<div style="width:512px;height:512px;background:#050e16;position:relative"><img src="${brazo}" style="position:absolute;right:0;bottom:0;width:88%"></div>`);
  const t=fs.readFileSync(path.join(R,"fuentes/barlow-condensed-latin-800-italic.woff2")).toString("base64");
  await foto("og.png",1200,630,`<style>@font-face{font-family:B;src:url(data:font/woff2;base64,${t})}</style><div style="width:1200px;height:630px;background:#080f18;color:#f1f4f7;display:flex;align-items:center;gap:70px;padding:0 90px;box-sizing:border-box;font-family:B"><img src="${brazo}" width="430" style="border-radius:96px"><div><div style="font-size:170px;line-height:1;text-transform:uppercase">Fitness</div><div style="font-size:58px;margin-top:14px">Series a tu medida</div></div></div>`);
  await b.close()})();
