/* İcazə: kodların özü yox, SHA-256 izi GitHub-dakı icazeler.json faylındadır */
const SIYAHI="https://raw.githubusercontent.com/Aytac1999/S-n-d-m-zmunu-oxuyan-proqram/main/icazeler.json",DUZELIS="https://github.com/Aytac1999/S-n-d-m-zmunu-oxuyan-proqram/edit/main/icazeler.json",ABC="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",KODRE=/^[A-HJ-NP-Z2-9]{12}$/;
const bugun=()=>{const d=new Date();return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const tarix=s=>s.split("-").reverse().join(".");
/* kod bu kompüterdə və (Chrome hesabı varsa) hesabda saxlanır ki, yenidən qurulanda dəyişməsin */
async function kodlar(){
  const l=(await chrome.storage.local.get("kod")).kod;let y;try{y=(await chrome.storage.sync.get("kod")).kod}catch{}
  const a=[...new Set([l,y].filter(k=>KODRE.test(k||"")))];
  if(!a.length)a.push([...crypto.getRandomValues(new Uint8Array(12))].map(x=>ABC[x%32]).join(""));
  return a}
async function saxla(k){await chrome.storage.local.set({kod:k});try{await chrome.storage.sync.set({kod:k})}catch{}}
function qerar(j,h){const e=(j.istifadeciler||{})[h],ad=(j.admin||[]).includes(h);
  if(ad)return{ok:true,admin:true,bitir:null};
  if(e&&e.blok)return{ok:false,s:"blok"};
  if(e)return e.bitir&&bugun()>e.bitir?{ok:false,s:"bitib",bitir:e.bitir}:{ok:true,bitir:e.bitir||null};
  return j.hamisina_ac?{ok:true,bitir:null}:{ok:false,s:"yox"}}
async function icaze(ac,bagla,ver){
  const ks=await kodlar();let kod=ks[0];await chrome.storage.local.set({kod});
  const yaz=q=>$("v").textContent="kod "+kod+(q&&q.bitir?" · bitir "+tarix(q.bitir):"")+" · versiya "+ver;
  const kilid=t=>{bagla();$("kmsj").textContent=t;$("kkod").hidden=false;$("kkod").firstChild.textContent=kod;$("kyox").hidden=false;$("xeb").hidden=true;$("adm").hidden=true;$("admb").hidden=true};
  $("kkod").lastChild.onclick=e=>navigator.clipboard.writeText(kod).then(()=>e.target.textContent="Kopyalandı");
  $("kyox").onclick=()=>location.reload();
  const tetbiq=q=>{yaz(q);
    if(q.ok&&q.bitir&&bugun()>q.bitir)q={ok:false,s:"bitib",bitir:q.bitir};
    if(!q.ok)return kilid(q.s==="bitib"?"İcazənin müddəti bitib ("+tarix(q.bitir)+"). Yeniləmək üçün bu kodu proqramı verən şəxsə göndərin:":q.s==="blok"?"İcazə ləğv edilib. Kodunuz:":"İcazə gözlənilir. İstifadə üçün bu kodu proqramı verən şəxsə göndərin:");
    const g=q.bitir?Math.ceil((new Date(q.bitir+"T23:59:59")-Date.now())/864e5):null;
    $("xeb").hidden=!(g!==null&&g<=7);$("xeb").textContent="İcazənin bitməsinə "+g+" gün qalıb ("+(q.bitir?tarix(q.bitir):"")+").";ac()};
  yaz();const{kes}=await chrome.storage.local.get("kes"),k0=kes&&ks.includes(kes.kod)&&kes;
  if(k0&&k0.q.ok){kod=k0.kod;tetbiq(k0.q)}
  let j=null;for(let i=0;i<3&&!j;i++){try{const r=await fetch(SIYAHI+"?t="+Date.now(),{cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(10000)});if(r.ok)j=await r.json()}catch{}if(!j&&i<2)await new Promise(r=>setTimeout(r,1500))}
  if(!j){if(!(k0&&k0.q.ok))kilid("İcazə yoxlanıla bilmədi. İlk açılışda internet lazımdır, qoşulub yenidən yoxlayın. Kodunuz:");return}
  let q=null;for(const k of ks){const x=qerar(j,await sha(k));if(!q||x.ok&&!q.ok){q=x;kod=k}}
  await saxla(kod);await chrome.storage.local.set({kes:{kod,q}});tetbiq(q);
  if(q.admin)admin(j)}
async function admin(j){
  const{adlar={}}=await chrome.storage.local.get("adlar"),A=$("adm"),el=(t,x)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;return e};
  j.istifadeciler=j.istifadeciler||{};let deyisdi=false;
  const duy=(x,f)=>{const b=el("button",x);b.onclick=f;return b};
  const son=v=>{if(!v)return null;const d=new Date(),[n,t]=[+v.slice(0,-1),v.slice(-1)];if(t==="g")d.setDate(d.getDate()+n);else{const g=d.getDate();d.setMonth(d.getMonth()+n);if(d.getDate()!==g)d.setDate(0)}
    return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
  const MD=[["3m","3 ay"],["1g","1 gün"],["3g","3 gün"],["1m","1 ay"],["5m","5 ay"],["6m","6 ay"],["12m","1 il"],["","limitsiz"]];
  const ciz=msj=>{A.textContent="";
    const f=el("p"),k=el("input"),n=el("input"),m=el("select");k.placeholder="istifadəçinin kodu";k.maxLength=20;n.placeholder="adı";MD.forEach(([v,x])=>{const o=el("option",x);o.value=v;m.append(o)});
    f.append(k," ",n," ",m," ",duy("İcazə ver",async()=>{const c=k.value.replace(/\s/g,"").toUpperCase();if(!KODRE.test(c))return ciz("Kod 12 simvol olmalıdır, səhv yazılıb: "+c);
      const h=await sha(c);j.istifadeciler[h]={bitir:son(m.value)};if(n.value.trim()){adlar[h]=n.value.trim();await chrome.storage.local.set({adlar})}deyisdi=true;ciz("Əlavə olundu. Qüvvəyə minməsi üçün aşağıdakı addımı edin.")}));
    A.append(el("p","Adminsiniz. Adlar yalnız bu kompüterdə saxlanır."),f);if(msj){const p=el("p",msj);p.className="msj";A.append(p)}
    const t=el("table"),h=el("tr");["Ad","Bitir","Vəziyyət",""].forEach(x=>h.append(el("th",x)));t.append(h);
    for(const[k,e]of[...(j.admin||[]).map(k=>[k,{admin:1}]),...Object.entries(j.istifadeciler).filter(([k])=>!(j.admin||[]).includes(k))]){
      const r=el("tr"),i=el("input");i.value=adlar[k]||"";i.placeholder=k.slice(0,8)+" (ad yazın)";i.onchange=async()=>{adlar[k]=i.value;await chrome.storage.local.set({adlar})};
      const c=el("td"),d=el("td");c.append(i);if(!e.admin)d.append(duy(e.blok?"Aç":"Blokla",()=>{if(e.blok)delete e.blok;else e.blok=true;deyisdi=true;ciz()})," ",duy("Sil",()=>{delete j.istifadeciler[k];deyisdi=true;ciz()}));
      r.append(c,el("td",e.bitir?tarix(e.bitir):"limitsiz"),el("td",e.admin?"admin":e.blok?"bloklanıb":e.bitir&&bugun()>e.bitir?"müddət bitib":"aktiv"),d);t.append(r)}
    A.append(t);
    if(deyisdi){const p=el("p");p.className="msj";p.append(duy("Siyahını kopyala və GitHub-u aç",async()=>{await navigator.clipboard.writeText(JSON.stringify(j,null,2)+"\n");window.open(DUZELIS,"_blank","noopener")}),el("div","Açılan səhifədə mətnin içinə klikləyin, Ctrl+A, Ctrl+V edin, sonra yaşıl Commit changes düyməsini basın. Bir neçə dəqiqəyə qüvvəyə minir."));A.append(p)}};
  ciz();$("admb").hidden=false;$("admb").onclick=()=>A.hidden=!A.hidden}
