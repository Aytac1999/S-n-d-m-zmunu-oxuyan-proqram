/* internetsiz (sandbox) hissə: sənəd yalnız burada oxunur, buradan internetə çıxış yoxdur */
const wait={};let n=0;
const ask=p=>new Promise((a,b)=>{wait[++n]=[a,b];parent.postMessage({id:n,yol:p},"*")});
const url=async p=>URL.createObjectURL(new Blob([await ask(p)],{type:"text/javascript"}));
let ou=null;
window.QABIQ=2;window.HOST={bytes:ask,ocrURL:()=>ou=ou||url("lib/oxuyucu.js"),trWorker:async()=>{const w=new Worker(await url("lib/tercume.js")),d=new TextDecoder();
  w.postMessage({boot:{wasm:await ask("lib/bergamot-translator-worker.wasm"),glue:d.decode(await ask("lib/bergamot-translator-worker.js"))}});return w}};
addEventListener("message",e=>{if(e.source!==parent)return;const m=e.data;
  if(m.id){const w=wait[m.id];delete wait[m.id];m.data?w[0](m.data):w[1](Error("fayl tapılmadı"));return}
  if(m.app){const s=document.createElement("style");s.textContent=m.app["stil.css"];document.head.append(s);
    document.body.insertAdjacentHTML("afterbegin",m.app["govde.html"].replace("ikon/48.png",m.ikon));
    const j=document.createElement("script");j.textContent=m.app["proqram.js"];document.body.append(j)}});
parent.postMessage({hazir:1},"*");
