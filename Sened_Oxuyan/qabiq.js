const KOK="https://raw.githubusercontent.com/Aytac1999/S-n-d-m-zmunu-oxuyan-proqram/main/Sened_Oxuyan/app/";
const F=["proqram.js","stil.css","govde.html"],$=i=>document.getElementById(i);
const boyuk=(a,b)=>{a=a.split(".").map(Number);b=b.split(".").map(Number);for(let i=0;i<3;i++)if(a[i]!==b[i])return a[i]>b[i];return false};
const sha=async s=>[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)))].map(x=>x.toString(16).padStart(2,"0")).join("");
async function yukle(kok,opt){const v=await(await fetch(kok+"versiya.json",opt)).json();return{v,al:async()=>{const f={};for(const n of F){const r=await fetch(kok+n,opt);if(!r.ok)throw Error(n);f[n]=await r.text();if(await sha(f[n])!==v.fayllar[n])throw Error("uyğunsuz fayl: "+n)}return{versiya:v.versiya,f}}}}
/* yalnız dil/ və lib/ içindəki sabit fayllar verilir */
const OK=/^(dil|lib)\/[\w.-]+$/;
let app;
addEventListener("message",async e=>{if(e.source!==$("f").contentWindow)return;const m=e.data;
  if(m.hazir){const b=new Uint8Array(await(await fetch("ikon/48.png")).arrayBuffer());$("f").contentWindow.postMessage({app:app.f,ikon:"data:image/png;base64,"+btoa(String.fromCharCode(...b))},"*");return}
  let d=null;try{if(OK.test(m.yol))d=await(await fetch(m.yol)).arrayBuffer()}catch{}
  $("f").contentWindow.postMessage({id:m.id,data:d},"*",d?[d]:[])});
let acildi=false;
const ac=()=>{if(acildi)return;acildi=true;$("kilid").hidden=true;$("f").hidden=false;$("f").src="app.html"};
const bagla=()=>{if(acildi){acildi=false;$("f").src="about:blank"}$("f").hidden=true;$("kilid").hidden=false};
(async()=>{
  const {v,al}=await yukle("app/"),{app:s}=await chrome.storage.local.get("app");
  app=s&&boyuk(s.versiya,v.versiya)?s:await al();
  icaze(ac,bagla,app.versiya);
  /* arxa planda yeniləmə: internet yoxdursa səssiz keçilir */
  try{const y=await yukle(KOK,{cache:"no-cache",signal:AbortSignal.timeout(20000),credentials:"omit"});
    if(boyuk(y.v.versiya,app.versiya)){const n=await y.al();await chrome.storage.local.set({app:n});
      $("yeni").firstChild.textContent="Yeni versiya hazırdır: "+n.versiya;$("yeni").hidden=false;$("yeni").lastChild.onclick=()=>location.reload()}}catch{}
})();
