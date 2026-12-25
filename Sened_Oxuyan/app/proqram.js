if(!window.QABIQ){document.body.innerHTML="<main><div class=box><h2>Proqramı yenidən endirin</h2><p>Bu versiya üçün proqramı bir dəfə yenidən qurmaq lazımdır: github.com/Aytac1999/S-n-d-m-zmunu-oxuyan-proqram səhifəsində Code, sonra Download ZIP. Quraşdırma addımları həmin səhifədədir.</p></div></main>";throw Error("köhnə qabıq")}
const $=i=>document.getElementById(i);
/* ---- mətn köməkçiləri ---- */
const FM={"İ":"i","I":"i","ı":"i","ə":"e","Ə":"e","ö":"o","Ö":"o","ü":"u","Ü":"u","ş":"s","Ş":"s","ç":"c","Ç":"c","ğ":"g","Ğ":"g","ё":"е","Ё":"е","’":"'","\u00a0":" ","\u202f":" ","–":"-","—":"-"};
const fold=s=>{let r="";for(const c of s.split("")){const l=FM[c]||c.toLowerCase();r+=l.length===1?l:c}return r};
const uniq=a=>[...new Set(a)];
function num(s){
  s=s.replace(/[\s\u00a0\u202f']/g,"");
  const m=s.match(/[.,](\d+)$/);
  if(m){const seps=s.match(/[.,]/g),last=m[0][0],same=seps.every(x=>x===last);
    if(m[1].length===3&&(same&&(seps.length>1||last===",")||same&&s.split(last)[0].length<=3&&s[0]!=="0"))return+s.replace(/[.,]/g,"");
    return+(s.slice(0,-m[0].length).replace(/[.,]/g,"")+"."+m[1])}
  return+s}
const N="\\d{1,3}(?:[ \\u00a0\\u202f'.,]\\d{3})+(?:[.,]\\d{1,2})?(?!\\d)|\\d+(?:[.,]\\d+)?";
const CUR="azn|manat\\w*|₼|usd|\\$|(?:abs )?dollar\\w*|доллар\\p{L}*|eur|euro|avro|€|евро|rub|рубл\\p{L}*|руб|манат\\p{L}*|try|tl|gbp|£";
const fmt=x=>x.toLocaleString("ru-RU",{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/\u00a0/g," ");
/* sözlə yazılmış rəqəm: AZ, RU, EN */
const W={sifir:0,bir:1,iki:2,uc:3,dord:4,bes:5,alti:6,yeddi:7,sekkiz:8,doqquz:9,on:10,iyirmi:20,otuz:30,qirx:40,elli:50,altmis:60,yetmis:70,seksen:80,doxsan:90,
"ноль":0,"один":1,"одна":1,"два":2,"две":2,"три":3,"четыре":4,"пять":5,"шесть":6,"семь":7,"восемь":8,"девять":9,"десять":10,"одиннадцать":11,"двенадцать":12,"тринадцать":13,"четырнадцать":14,"пятнадцать":15,"шестнадцать":16,"семнадцать":17,"восемнадцать":18,"девятнадцать":19,"двадцать":20,"тридцать":30,"сорок":40,"пятьдесят":50,"шестьдесят":60,"семьдесят":70,"восемьдесят":80,"девяносто":90,"сто":100,"двести":200,"триста":300,"четыреста":400,"пятьсот":500,"шестьсот":600,"семьсот":700,"восемьсот":800,"девятьсот":900,
zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
function words(s){
  let tot=0,cur=0,any=false;
  for(const w of fold(s).split(/[^\p{L}]+/u).filter(Boolean)){
    if(w==="and")continue;
    if(w in W)cur+=W[w];
    else if(w==="yuz"||w==="hundred")cur=(cur||1)*100;
    else if(w==="min"||w==="thousand"||/^тысяч/.test(w)){tot+=(cur||1)*1e3;cur=0}
    else if(w==="milyon"||w==="million"||/^миллион/.test(w)){tot+=(cur||1)*1e6;cur=0}
    else break;
    any=true}
  return any?tot+cur:null}
/* ---- bəndlərə bölmə ---- */
const NUMRE=/^\s*(?:(?:madde|bend|статья|article|section|clause)\s*)?(\d{1,2}(?:\.\d{1,2}){0,3})(?:[.)](?=\s|\p{L})|\s+(?=\p{L}))/iu;
function split(text){
  const out=[];let c=null,sec="",sn="";
  const push=()=>{if(c&&c.t.trim()){c.t=c.t.replace(/[ \t]+/g," ").trim();
    const body=c.t.replace(NUMRE,"").trim(),f=fold(c.t);
    const head=body.length>2&&body.length<90&&!/[.;:,|]$/.test(body)&&!/\d{3}/.test(body)&&(c.n&&!c.n.includes(".")||body===body.toUpperCase()&&/\p{L}{3}/u.test(body));
    const mj=c.n.split(".")[0];if(head){sec=f;sn=mj}else if(c.n&&(!c.n.includes(".")||sn&&mj!==sn))sec="";out.push({t:c.t,f,n:c.n,head,sec:head?"":sec})}c=null};
  for(const raw of text.replace(/\r/g,"").split("\n")){
    const l=raw.trim();if(!l){push();continue}
    const m=fold(l).match(NUMRE),row=l.includes(" | "),up=l===l.toUpperCase()&&/\p{L}{4}/u.test(l)&&l.length<90;
    const prevUp=c&&c.up;
    if(m||row||up!==!!prevUp&&c||/^[-•*]\s/.test(l)||c&&/[.;:]$/.test(c.t)&&/^[\p{Lu}\d]/u.test(l)||(c&&c.row))push();
    if(c)c.t+=(/[\p{L}]-$/u.test(c.t)?"":" ")+l;else c={t:l,n:m?m[1]:"",row,up}
  }push();return out}
/* ---- axtarış açar sözləri (fold olunmuş) ---- */
const K={
 novu:{w:/muqavile\p{L}*\s*(?:№|n[o:]|nomre)|muqavilesi|№\s*\S*\d|договор\s*(?:№|n)|договор (?:поставки|купли|оказания|подряда|аренды)|(?:contract|agreement)\s*(?:№|no|n[:o])|^(?:договор|contract|agreement|muqavile)/u,first:12},
 terefler:{w:/voen|инн|\btin\b|tax id|bir terefden|diger terefden|с одной стороны|с другой стороны|в лице|represented by|on the one (?:hand|part)|direktor\p{L}* .{0,60}(?:sexsinde|terefinden)|sexsinde|bundan sonra|именуем|hereinafter|by and between|между.{0,20}и\b|и\s*,?\s*(?:действующ|в дальнейшем)|collectively\p{L}* (?:known|referred to) as|\bthe buyer\s*:|\bthe seller\s*:|\bthe (?:supplier|customer|contractor|lessor|lessee)\s*:/u,h:/terefler\p{L}* (?:huquqi|unvan|rekvizit)|rekvizit|реквизит|адреса|details of the parties/u},
 predmet:{w:/muqavilenin predmet|predmeti|предмет договора|является (?:поставка|оказание)|обязуется (?:поставить|передать|оказать)|subject (?:of|matter)|shall (?:supply|deliver|provide)|ohdesine goturur|oh?delik goturur|satir.{0,40}alir/u,h:/predmet|предмет|subject/u},
 mebleg:{w:/umumi (?:mebleg|deyer)|muqavilenin (?:mebleg|deyer|qiymet)|meblegi|общая (?:сумма|стоимость)|сумма договора|цена договора|total (?:amount|price|value)|contract (?:price|value|amount)|edv|ндс|\bvat\b/u,h:/mebleg|qiymet|deyer|стоимость|цена|сумма|price|value/u,amt:1},
 odenis:{w:/oden(?:is|il)|avans|qabaqcadan|bank gun|koc?ur(?:me|ul)|оплат|платеж|аванс|предоплат|банковских дн|payment|prepay|advance|\bpaid\b|payable|due date|bank(?:ing)? days/u,h:/oden|hesablasma|оплат|расчет|платеж|payment/u},
 tehvil:{w:/tehvil|catdiril|gonderilme|incoterms|\b(?:exw|fob|cif|cpt|cip|dap|ddp|fca|dat)\b|поставк|отгрузк|передач|приемк|deliver|shipment|dispatch/u,h:/tehvil|catdir|поставк|приемк|сдач|deliver/u},
 senedler:{w:/hesab-faktura|e-qaime|elektron qaime|qaime|tehvil-teslim akt|\bcmr\b|mense sertifikat|sertifikat|gomruk beyanname|invoys|счет-фактур|счет фактур|накладн|акт (?:приема|выполнен|сдачи)|сертификат|инвойс|commercial invoice|packing list|certificate|waybill|bill of lading/u,h:/sened|документ|documents/u},
 cerime:{w:/cerime|penya|peniya|gecik\p{L}* .{0,80}(?:%|faiz)|штраф|пен[яиюе]\b|неустойк|penalt|liquidated damages|late (?:fee|payment)|\bfine\b/u,h:/mesuliyyet|cerime|ответственност|штраф|liabilit|penalt/u},
 muddet:{w:/muddet\p{L}* (?:bit|uzad|erzinde quvve)|quvve\p{L}* (?:min|qal|dax)|muqavilenin muddeti|etibarlidir|uzadil|срок действия|вступает в силу|действует до|пролонг|продлева|valid until|enter\p{L}* into force|come\p{L}* into force|term of (?:this|the)|renew|extend/u,h:/muddet|срок|term|validity|duration/u},
 legv:{w:/legv|xitam|vaxtindan evvel|расторж|расторгн|прекращ|terminat|cancel/u,h:/legv|xitam|расторжен|прекращен|terminat/u},
 mubahise:{w:/mubahise|mehkeme|arbitraj|danisiq\p{L}* yol|спор[ыа]?\b|арбитраж|\bсуд|dispute|arbitrat|\bcourt|governing law|jurisdiction/u,h:/mubahise|спор|арбитраж|dispute|arbitrat/u},
 inv_nomre:{w:/(?:invoys|invoice|инвойс|счет(?:-фактура)?|hesab(?:-faktura)?|qaime|faktura)\p{L}*\s*(?:№|n[o:.]|nomre|#|number|на оплату)|№\s*\S*\d|invoice date|\btarix|\bдата\b/u,first:15},
 satici:{w:/satici|seller|supplier|exporter|shipper|beneficiary|продавец|поставщик|исполнитель|teqdim eden|gonderen|icraci/u},
 alici:{w:/alici|buyer|customer|consignee|bill to|importer|покупатель|заказчик|плательщик|грузополучатель|sifarisci/u},
 mallar:{rows:1,w:/malin adi|mallarin adi|mehsul|xidmetin adi|olcu vahid|miqdar|наименован|количеств|ед\.? ?изм|description|quantity|\bqty\b|unit price/u},
 cemi:{w:/\bcemi|yekun|umumi (?:mebleg|deyer)|итого|всего|общая (?:сумма|стоимость)|(?:grand |sub)?total|amount due/u,need:/\d/},
 edv:{w:/\bedv|\bндс|\bvat\b|elave deyer vergisi/u},
 bank:{w:/iban|swift|\bbik\b|бик|bank\p{L}* (?:adi|rekvizit|kod)|banki?:|hesablasma hesab|\bh\/h|\bm\/h|muxbir hesab|р\/с|к\/с|расчетный счет|bank name|account (?:no|number)|beneficiary bank|az\d{2}[a-z]{4}/u},
 istinad:{w:/(?:muqavile|sifaris|договор|контракт|заказ|contract|agreement|order|\bpo\b)\p{L}*.{0,25}(?:№|n[o:.]|nomre|#|\d{2}[.\/]\d{2}[.\/]\d{4})|(?:№|nomreli).{0,25}(?:muqavile|договор|контракт)/u},
 deyisiklik:{w:/deyisiklik|deyisdiril|asagidaki (?:kimi|redaksiya)|redaksiyada|elave edil|legv edil|evez(?:ine| edil)|muddetini uzad|изменени|изложить|в следующей редакции|дополнить|заменить|исключить|продл\p{L}* .{0,20}срок|amend|replaced? (?:by|with)|shall read|deleted|added|extend\p{L}* .{0,30}(?:the )?(?:original )?(?:contract|agreement|term)|additional period/u},
 y_mebleg:{w:/mebleg|qiymet|deyer|сумм|стоимост|цен[аыу]|amount|price|value/u,amt:1,need:/\d/},
 y_muddet:{w:/muddet|uzadil|tarixinedek|tarixine qeder|срок|продлить|до \d|term|extend|until/u,need:/\d/},
 diger:{w:/diger sertler|qalan (?:sert|bend)|deyismez|остальн\p{L}* (?:услови|пункт)|без изменени|other terms|remain\p{L}* (?:unchanged|in full force|in force)|ayrilmaz (?:hisse|terkib)|неотъемлем|integral part/u},
 imza:{w:/imzala\p{L}*|quvveye min|\btarix|подписан|вступает в силу|\bдата\b|signed|signature|\bdated\b|effective|\bdate\b/u,need:/\d{4}|_{3}/}
};
/* [ad, axtarış, vacibdir] */
const DOCS={
 muqavile:[["Növü, nömrəsi, tarixi","novu",1],["Tərəflər, VÖEN, imzalayanlar","terefler",1],["Predmet","predmet",1],["Məbləğ, valyuta, ƏDV","mebleg",1],["Ödəniş şərtləri","odenis",1],["Təhvil-təslim / çatdırılma","tehvil",1],["Tələb olunan sənədlər","senedler",1],["Cərimə / peniya","cerime",1],["Müddət və uzadılma","muddet",1],["Ləğv şərtləri","legv",1],["Mübahisələrin həlli","mubahise",1]],
 invoys:[["Nömrə və tarix","inv_nomre",1],["Satıcı","satici",1],["Alıcı","alici",1],["Mal / xidmətlər","mallar",1],["Ümumi məbləğ","cemi",1],["ƏDV","edv",1],["Bank rekvizitləri","bank",1],["Ödəniş şərtləri","odenis",1],["Müqavilə / sifariş istinadı","istinad",1],["Cərimə / peniya","cerime",0],["Mübahisələrin həlli","mubahise",0]],
 elave:[["Hansı müqaviləyə əlavədir","istinad",1],["Tərəflər, imzalayanlar","terefler",1],["Məqsəd / nə dəyişdirilir","deyisiklik",1],["Yeni məbləğ","y_mebleg",0],["Yeni müddət / tarix","y_muddet",0],["Ödəniş şərtləri","odenis",0],["Digər şərtlər","diger",0],["İmza və qüvvəyə minmə","imza",1],["Cərimə / peniya","cerime",0],["Mübahisələrin həlli","mubahise",0]],
 spesifikasiya:[["Hansı müqaviləyə aiddir","istinad",1],["Tərəflər","terefler",1],["Mallar, miqdar, qiymət","mallar",1],["Ümumi məbləğ","cemi",1],["ƏDV","edv",1],["Ödəniş şərtləri","odenis",1],["Çatdırılma / təhvil","tehvil",1],["İmza tarixi","imza",1],["Cərimə / peniya","cerime",0],["Mübahisələrin həlli","mubahise",0]]
};
/* ---- sənəd növünü özü tanısın ---- */
const LBL={muqavile:"Müqavilə",invoys:"İnvoys",elave:"Əlavə razılaşma",spesifikasiya:"Spesifikasiya"};
function guessType(text){
  const f=fold(text.slice(0,3000)),s={muqavile:0,invoys:0,elave:0,spesifikasiya:0};
  const hit=(t,re,w)=>{const m=f.match(re);if(m)s[t]+=w*Math.min(3,m.length)};
  hit("elave",/elave razilasma\p{L}*|elave n-?li razilasma|additional agreement|amendment (?:no|№|to)|extension agreement|дополнительн\p{L}* соглашени/gu,6);
  hit("spesifikasiya",/spesifikasiya\p{L}*(?! yoxdur)|спецификаци\p{L}*|specification (?:no|№|to|of)/gu,6);
  hit("invoys",/hesab-faktur\p{L}*|счет-фактур\p{L}*|счет фактур\p{L}*|\binvoice\b|инвойс\p{L}*|\be-?qaime\b|elektron qaime/gu,6);
  hit("muqavile",/muqavile\p{L}* №|muqavilesi\p{L}*|договор №|\bdogovor\b|\bsales contract\b|\bpurchase contract\b|\bservice contract\b/gu,4);
  hit("invoys",/\bqty\b|\bunit price\b|miqdar.{0,15}qiymet|количеств\p{L}* .{0,15}цен/gu,2);
  if(/ \| /.test(f)&&(f.match(/ \| /g)||[]).length>=3){s.invoys+=1;s.spesifikasiya+=1}
  let best=null,mx=0;for(const k in s)if(s[k]>mx){mx=s[k];best=k}
  return best}
const AMT=new RegExp(`(?:(\\$|€|₼|£|\\busd|\\beur|\\bazn)\\s?(${N}))|(?<![\\d.,])(${N})(\\s*\\([^)]{3,160}\\))?\\s*(${CUR})(?!\\p{L})`,"giu");
const amounts=s=>[...fold(s).matchAll(AMT)].map(m=>({v:num(m[2]||m[3]),i:m.index,s:s.slice(m.index,m.index+m[0].length)}));
/* cədvəl sətri: miqdar × qiymət = məbləğ */
function rowNums(c){
  const cells=c.t.includes(" | ")?c.t.split(" | "):c.t.split(/\s+/);
  return cells.map(x=>x.replace(/\s*(azn|usd|eur|₼|\$|€|manat)\s*/gi,"").trim()).filter(x=>new RegExp(`^(?:${N})$`).test(x)).map(num)}
function triple(c){
  if(/cemi|yekun|итого|всего|total/u.test(c.f))return null;
  const a=rowNums(c);
  for(let i=0;i<a.length-2;i++)for(let j=i+1;j<a.length-1;j++)for(let k=j+1;k<a.length;k++)
    if(a[k]>1&&a[i]>0&&a[j]>0&&!(a[i]===1&&i===0&&a.length>3)&&Math.abs(a[i]*a[j]-a[k])<=Math.max(.02,a[k]*1e-4))return{q:a[i],p:a[j],s:a[k],ok:1};
  if(c.t.includes(" | ")&&/\p{L}{2}/u.test(c.t)){const b=a.length===4&&Number.isInteger(a[0])&&a[0]<500?a.slice(1):a;if(b.length===3)return{q:b[0],p:b[1],s:b[2],ok:0}}
  return null}
function cut(c,re){
  const L=420;if(c.t.length<=L)return c.t;
  const i=Math.max(0,c.f.search(re));const s=Math.max(0,Math.min(i-120,c.t.length-L));
  const lead=s>0&&c.n?c.n+" ":"";return lead+(s?"…":"")+c.t.slice(s,s+L)+(s+L<c.t.length?"…":"")}
function find(cl,key){
  const k=K[key],g=new RegExp(k.w.source,"gu");
  if(k.rows){const r=cl.filter(c=>triple(c));if(r.length)return r.slice(0,40).map(c=>c.t)}
  let r=cl.map((c,i)=>{
    if(c.head&&!k.first||k.need&&!k.need.test(c.t))return{c,i,s:0};
    let s=Math.min(3,(c.f.match(g)||[]).length)*2;
    if(k.h&&k.h.test(c.sec))s+=3;
    if(s&&k.amt&&amounts(c.t).length)s+=3;
    if(k.first)s=i<k.first?s:0;
    if(s&&c.t.length<12)s-=2;
    return{c,i,s}}).filter(x=>x.s>0);
  const mx=Math.max(0,...r.map(x=>x.s));
  r=r.filter(x=>x.s>=mx*.45).sort((a,b)=>b.s-a.s||a.i-b.i).slice(0,4).sort((a,b)=>a.i-b.i);
  return uniq(r.map(x=>cut(x.c,k.w)))}
function analyse(text,type){
  const cl=split(text),F=fold(text),risk=[],miss=[],q=c=>"«"+(c.t.length>170?c.t.slice(0,170)+"…":c.t)+"»";
  const fields=DOCS[type].map(([l,k,must])=>{const v=find(cl,k);if(!v.length&&must)miss.push(l+": sənəddə tapılmadı");return[l,v]});
  if(type==="elave"){
    const tags=[];
    if(fields.find(x=>x[0].startsWith("Yeni müddət"))?.[1].length||/uzad\p{L}*|\bextend\p{L}*|additional period|прод\p{L}* срок|срок действия/u.test(F))tags.push("müddətin dəyişdirilməsi/uzadılması");
    if(fields.find(x=>x[0].startsWith("Yeni məbləğ"))?.[1].length||/qiymet\p{L}* .{0,15}dəyi\p{L}*|mebleg\p{L}* .{0,15}dəyi\p{L}*|цен\p{L}* измен\p{L}*|сумм\p{L}* измен\p{L}*|price (?:change|increase|adjust)/u.test(F))tags.push("məbləğin/qiymətin dəyişdirilməsi");
    if(fields.find(x=>x[0].startsWith("Ödəniş"))?.[1].length)tags.push("ödəniş şərtlərinin dəyişdirilməsi");
    if(/rekvizit\p{L}*|реквизит\p{L}*|bank hesab\p{L}* (?:dəyi|yeni)|hesab nomresi\p{L}* dəyi\p{L}*|change\p{L}* of (?:bank )?details/u.test(F))tags.push("rekvizitlərin dəyişdirilməsi");
    if(tags.length)fields.unshift(["Məqsəd",[uniq(tags).join(", ")]])}
  /* boş yerlər */
  const blanks=cl.filter(c=>/_{3,}|\.{6,}|…{2,}|\[\s*\]|«\s*»\s*_|\bxx+\b/iu.test(c.t));
  blanks.slice(0,12).forEach(c=>miss.push("Boş yer: "+q(c)));if(blanks.length>12)miss.push(`Daha ${blanks.length-12} boş yer var`);
  /* VÖEN */
  const vo=[...F.matchAll(/(?:voen|v\.o\.e\.n\.?)\s*[:№-]*\s*(\d[\d ]*\d)/gu)].map(m=>m[1].replace(/ /g,""));
  uniq(vo).filter(v=>v.length!==10).forEach(v=>risk.push(`VÖEN 10 rəqəm olmalıdır, burada ${v.length} rəqəmdir: ${v}`));
  /* rəqəm və sözlə */
  for(const c of cl)for(const m of c.f.matchAll(new RegExp(`(?<![\\d.,])(${N})\\s*(?:${CUR}|%)?\\s*\\(([^)]{2,160})\\)`,"gu"))){
    const w=words(m[2]);if(w!==null&&w!==Math.floor(num(m[1])))risk.push(`Rəqəm və sözlə yazılış fərqlidir: ${m[1].trim()} və «${c.t.substr(m.index+m[0].lastIndexOf("(")+1,m[2].length)}»${c.n?" (bənd "+c.n+")":""}`)}
  /* mətn qaydaları */
  const R=[
   [/birterefli (?:qayda|sekil|olaraq)|односторонн|unilateral/u,"Birtərəfli hüquq verən bənd"],
   [/avtomatik (?:olaraq )?.{0,40}uzad|ozu-?ozune uzad|автоматическ\p{L}* .{0,30}(?:продл|пролонг)|считается продленн|automatically (?:renew|extend)/u,"Avtomatik uzadılma"],
   [/100 ?% ?.{0,40}(?:avans|qabaqcadan|предоплат|advance|prepay)|(?:avans|qabaqcadan|предоплат|advance|prepay).{0,40}100 ?%/u,"100% qabaqcadan ödəniş"],
   [/qaytarilmir|geri qaytarilm|не возвраща|невозвратн|non-?refundable/u,"Geri qaytarılmayan ödəniş"],
   [/qeyri-?rezident|нерезидент|non-?resident/u,"Qeyri-rezident qeyd olunub, ödəniş mənbəyində vergini yoxlayın"],
   [/(?:london|лондон|москв|moscow|istanbul|стамбул|icc|lcia|мкас|geneva|dubai).{0,80}(?:arbitr|арбитраж|mehkeme|суд|court)|(?:arbitr|арбитраж|mehkeme|суд|court).{0,80}(?:london|лондон|москв|moscow|istanbul|стамбул|\bicc\b|lcia|мкас|geneva|dubai)/u,"Mübahisəyə xaricdə baxıla bilər"],
   [/qiymet\p{L}* .{0,50}(?:deyisdirmek huquq|birterefli)|(?:вправе|право) .{0,40}изменить .{0,20}цен|right to (?:change|adjust|increase) .{0,20}price/u,"Qiymət dəyişdirilə bilər"],
   [/geriye (?:samil|isle)|распространяет\p{L}* .{0,30}(?:на отношения|с \d)|retroactiv/u,"Geriyə şamil olunma"]];
  for(const[re,l]of R)cl.filter(c=>re.test(c.f)).slice(0,3).forEach(c=>risk.push(l+": "+q(c)));
  for(const c of cl){if(!K.cerime.w.test(c.f))continue;
    const daily=/(?:gun|день|дня|day)/u.test(c.f);
    for(const m of c.f.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:\([^)]*\)\s*)?(?:%|faiz|процент|per ?cent)/gu)){const v=+m[1].replace(",",".");
      if(daily&&v>=.5&&v<20){risk.push(`Gecikməyə görə yüksək faiz ola bilər (${m[1]}%, ildə təxminən ${Math.round(v*365)}%): ${q(c)}`);break}}}
  /* hesablama */
  if(type==="invoys"||type==="spesifikasiya"||type==="muqavile"){
    const rows=cl.map(c=>[c,triple(c)]).filter(x=>x[1]);
    rows.filter(x=>!x[1].ok).slice(0,10).forEach(([c,t])=>risk.push(`Sətirdə hesab düz gəlmir: ${t.q} × ${t.p} = ${fmt(t.q*t.p)}, yazılıb ${fmt(t.s)}: ${q(c)}`));
    const last=re=>{for(const c of cl){if(!re.test(c.f)||triple(c))continue;const t=c.f.replace(/\d+(?:[.,]\d+)?\s*%/g," ");const a=[...t.matchAll(new RegExp(`(?<![\\d.,])(${N})(?![\\d])`,"gu"))].map(m=>num(m[1]));if(a.length)return a[a.length-1]}return null};
    const TOT="cemi|yekun|итого|всего|total";
    if(rows.length>1){
      const sum=rows.reduce((a,x)=>a+x[1].s,0),all=cl.filter(c=>!triple(c)&&new RegExp(TOT+"|umumi|общая","u").test(c.f)).flatMap(c=>[...c.f.matchAll(new RegExp(`(?<![\\d.,])(${N})(?!\\d)`,"gu"))].map(m=>num(m[1])));
      if(all.length&&!all.some(v=>Math.abs(v-sum)<.03||Math.abs(v-sum*1.18)<.06))risk.push(`Tapılan ${rows.length} sətrin cəmi ${fmt(sum)} edir, sənəddəki yekunla uyğun gəlmir. Yoxlayın.`)}
    const vat=last(/^(?!.*(?:edv-?siz|edv ile|без ндс|с ндс|excl|incl|edv-?li|edv daxil|yekun|cemi|total|итого|всего)).*(?:\bedv|\bндс|\bvat\b)/u),base=last(/edv-?siz|без ндс|excl\p{L}*\.? vat|subtotal|net amount/u);
    if(vat&&base&&vat>1&&Math.abs(base*.18-vat)>.05)risk.push(`ƏDV 18% ilə uyğun gəlmir: ${fmt(base)} × 18% = ${fmt(base*.18)}, yazılıb ${fmt(vat)}`);
  }
  const am=[],seen={};for(const a of amounts(text)){const k=a.v;if(a.v>0&&!seen[k]){seen[k]=1;am.push(a.s.replace(/\s*\([^)]*\)\s*/g," ").replace(/\s+/g," ").trim())}}
  const facts=[["VÖEN",uniq(vo)],["Tarixlər",uniq([...text.matchAll(/(?<!\d)(?:\d{1,2}[.\/-]\d{1,2}[.\/-]\d{4}|\d{4}-\d{2}-\d{2})(?!\d)|\d{1,2}\s+(?:yanvar|fevral|mart|aprel|may|iyun|iyul|avqust|sentyabr|oktyabr|noyabr|dekabr|января|февраля|марта|апреля|мая|июня|июля|августа|сентября|октября|ноября|декабря|january|february|march|april|june|july|august|september|october|november|december)\s+\d{4}/giu)].map(m=>m[0]))],["Məbləğlər",am],["Faizlər",uniq([...text.matchAll(/\d+(?:[.,]\d+)?\s?%/g)].map(m=>m[0]))],["IBAN",uniq([...text.matchAll(/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b/g)].map(m=>m[0]))]].filter(x=>x[1].length);
  return{fields,risk:uniq(risk),miss,facts}}
/* ---- RU/EN bəndin azərbaycanca qısa məzmunu (lüğət üzrə, tərcümə deyil) ---- */
const PER={"банковск":"bank günü","рабоч":"iş günü","календарн":"təqvim günü",bank:"bank günü",business:"iş günü",working:"iş günü",calendar:"təqvim günü"};
const G=[
 [/(\d+)\s*(?:\([^)]*\)\s*)?(?:(банковск|рабоч|календарн|bank|business|working|calendar)\p{L}*\s+)?(?:дн(?:ей|я)|день|days?)(?!\p{L})/gu,m=>m[1]+" "+(m[2]?PER[m[2]]:"gün")],
 [/(\d+)\s*(?:\([^)]*\)\s*)?(?:месяц\p{L}*|months?)(?!\p{L})/gu,m=>m[1]+" ay"],
 [/(\d+)\s*(?:\([^)]*\)\s*)?(?:год(?:а|у)?|лет|years?)(?!\p{L})/gu,m=>+m[1]<100?m[1]+" il":null],
 [/(\d+(?:[.,]\d+)?)\s?%/gu,m=>m[1]+"%"],
 [/(?:за )?кажд\p{L}+ (?:\p{L}+ )?д(?:ень|ня)|(?:per|each|every) (?:\p{L}+ )?day|daily/gu,"hər gün üçün"],
 [/(?<!\p{L})(?:не|нельзя|без)(?!\p{L})|\b(?:not|no|without|neither|nor)\b/gu,"DİQQƏT: inkar var"],
 [/кроме|за исключением|except|unless/gu,"istisna var"],
 [/поставщик\p{L}*|\bsupplier/gu,"təchizatçı"],[/продавец|продавц\p{L}*|\bseller/gu,"satıcı"],[/покупател\p{L}*|\bbuyer|\bpurchaser/gu,"alıcı"],
 [/заказчик\p{L}*|\bcustomer|\bclient\b/gu,"sifarişçi"],[/исполнител\p{L}*|подрядчик\p{L}*|\bcontractor/gu,"icraçı"],[/арендодател\p{L}*|\blessor|\blandlord/gu,"icarəyə verən"],[/арендатор\p{L}*|\blessee|\btenant/gu,"icarəçi"],
 [/обязан\p{L}*|обязуется|\b(?:shall|must)\b(?! (?:not )?be )|undertakes/gu,"borcludur"],[/вправе|имеет право|имеют право|\bmay\b|entitled|has the right/gu,"hüququ var"],
 [/предоплат\p{L}*|аванс\p{L}*|prepa(?:y|id)\p{L}*|advance pay\p{L}*|in advance/gu,"qabaqcadan ödəniş"],[/(?<!пред)оплат\p{L}*|оплач\p{L}*|платеж\p{L}*|\bpay(?:ment|able|s)?\b|\bpaid\b/gu,"ödəniş"],
 [/односторонн\p{L}*|unilateral\p{L}*/gu,"birtərəfli"],[/расторж\p{L}*|расторгн\p{L}*|прекращ\p{L}*|terminat\p{L}*|cancel\p{L}*/gu,"müqavilənin ləğvi"],
 [/просроч\p{L}*|задержк\p{L}*|\bdelay\p{L}*|\boverdue|late (?:payment|delivery)/gu,"gecikmə"],[/(?<!\p{L})пен[яиюе](?!\p{L})|неустойк\p{L}*|штраф\p{L}*|penalt\p{L}*|liquidated damages|\bfine\b/gu,"cərimə/peniya"],
 [/автоматическ\p{L}*|automatically/gu,"avtomatik"],[/продл\p{L}*|пролонг\p{L}*|\brenew\p{L}*|\bextend\p{L}*|extension/gu,"uzadılma"],
 [/вступает в силу|enters? into force|comes? into force|effective date/gu,"qüvvəyə minir"],[/действует до|valid until/gu,"qüvvədədir (tarixədək)"],
 [/арбитраж\p{L}*|arbitrat\p{L}*/gu,"arbitraj"],[/(?<!\p{L})суд(?:е|а|у|ом|ебн\p{L}*)?(?!\p{L})|\bcourts?\b/gu,"məhkəmə"],[/(?<!\p{L})спор\p{L}{0,3}(?!\p{L})|\bdisputes?\b/gu,"mübahisə"],[/переговор\p{L}*|negotiation\p{L}*/gu,"danışıqlar"],[/governing law|governed by|законодательств\p{L}*/gu,"tətbiq olunan qanun"],
 [/поставк\p{L}*|поставить|поставля\p{L}*|\bdeliver\p{L}*|\bshipment/gu,"çatdırılma"],[/приемк\p{L}*|acceptance/gu,"qəbul"],[/оборудован\p{L}*|equipment/gu,"avadanlıq"],[/(?<!\p{L})товар\p{L}*|\bgoods\b/gu,"mal"],[/услуг\p{L}*|\bservices?\b/gu,"xidmət"],[/(?<!\p{L})работ[ыа]?(?!\p{L})|\bworks\b/gu,"iş"],
 [/общ\p{L}+ (?:сумма|стоимость)|total (?:amount|price|value)/gu,"ümumi məbləğ"],[/(?<!\p{L})цен[аыуе](?!\p{L})|\bprices?\b/gu,"qiymət"],[/изменен\p{L}*|изменить|\bamend\p{L}*|\bchange[sd]?\b/gu,"dəyişiklik"],
 [/(?<!\p{L})ндс(?!\p{L})|\bvat\b/gu,"ƏDV"],[/возврат\p{L}*|возвраща\p{L}*|refund\p{L}*/gu,"geri qaytarma"],[/счет-?\s?фактур\p{L}*|\binvoices?\b|инвойс\p{L}*/gu,"hesab-faktura"],[/накладн\p{L}*|waybill/gu,"qaimə"],[/сертификат\p{L}*|certificates?/gu,"sertifikat"],[/(?<!\p{L})акт\p{L}{0,2}(?!\p{L})/gu,"akt"],
 [/гаранти\p{L}*|warrant\p{L}*|guarantee\p{L}*/gu,"zəmanət"],[/конфиденциальн\p{L}*|confidential\p{L}*/gu,"məxfilik"],[/форс-?\s?мажор\p{L}*|непреодолим\p{L}*|force majeure/gu,"fors-major"],[/ответственност\p{L}*|liab(?:le|ility)/gu,"məsuliyyət"],[/уведом\p{L}*|\bnoti(?:ce|fy|fication)\p{L}*/gu,"bildiriş"],[/письменн\p{L}*|\bwrit(?:ten|ing)\b/gu,"yazılı"]
];
const foreign=s=>{const cy=(s.match(/[а-яё]/giu)||[]).length,la=(s.match(/[a-zəğışçöü]/giu)||[]).length;
  if(cy>la&&cy>5)return true;if(/[əğışçöüı]/i.test(s))return false;
  return(s.match(/\b(?:the|of|and|to|by|in|is|be|shall|within|for|any|this|days?|after|payment|contract|agreement|seller|buyer)\b/gi)||[]).length>=2};
function gist(s){
  if(!foreign(s))return"";const f=fold(s),h=[];
  for(const[re,a]of G)for(const m of f.matchAll(re)){const t=typeof a==="function"?a(m):a;if(t)h.push([m.index,t])}
  for(const a of amounts(s))h.push([a.i,a.s.replace(/\s*\([^)]*\)\s*/g," ").replace(/доллар\p{L}*( США)?/iu,"ABŞ dolları").replace(/рубл\p{L}*/iu,"rubl").replace(/манат\p{L}*/iu,"manat").trim()]);
  const r=uniq(h.sort((a,b)=>a[0]-b[0]).map(x=>x[1]));
  return r.length>1||r.length&&/\d/.test(r[0])?"Qısa məzmun: "+r.join(" · "):""}
/* ---- fayl oxuma ---- */
let type="muqavile",result="",stop=false;
const say=t=>$("st").textContent=t,chk=()=>{if(stop)throw{user:"Dayandırıldı."}};
const bytes=async c=>new Uint8Array(await HOST.bytes("dil/"+c+".gz"));
let prog="";const workers={};
async function ocr(lang){
  if(workers[lang])return workers[lang];
  say("Skan oxuyucu hazırlanır…");
  return workers[lang]=await Tesseract.createWorker(await Promise.all(lang.split("+").map(async c=>({code:c,data:await bytes(c)}))),1,{workerPath:await HOST.ocrURL(),workerBlobURL:false,cacheMethod:"none",logger:m=>{if(m.status==="recognizing text")say(prog+" "+Math.round(m.progress*100)+"%")}})}
let pref="aze+eng";
/* % işarəsi AZ/RU modelində rəqəmə çevrilə bilir (1% → 196), ona görə ingilis modeli ilə tutuşdurulur */
async function fix(d,go){
  const e=(await go("eng")).words.map(w=>({b:w.bbox,m:w.text.match(/(\d+(?:[.,]\d+)?)\s?%/)})).filter(x=>x.m);chk();
  let t=d.text,cur=0;
  for(const w of d.words){const i=t.indexOf(w.text,cur);if(i<0)continue;cur=i+w.text.length;if(w.text.includes("%"))continue;
    const m=w.text.match(/\d[\d.,]*/);if(!m)continue;const b=w.bbox;
    const h=e.find(x=>Math.min(x.b.y1,b.y1)-Math.max(x.b.y0,b.y0)>(b.y1-b.y0)*.5&&Math.min(x.b.x1,b.x1)-Math.max(x.b.x0,b.x0)>(b.x1-b.x0)*.6);
    if(h&&m[0].startsWith(h.m[1])){const n=w.text.replace(m[0],h.m[1]+"%");t=t.slice(0,i)+n+t.slice(cur);cur=i+n.length}}
  return t.replace(/(^|\s)N[əe9o]\.? ?(?=\d)/g,"$1№ ")}
/* hər səhifə: əvvəl bir dil, inam azdırsa o biri dil də yoxlanır */
async function scan(img){
  chk();const go=async l=>(await(await ocr(l)).recognize(img)).data;
  const a=await go(pref);chk();if(a.confidence>=82)return fix(a,go);
  const o=pref==="aze+eng"?"rus+eng":"aze+eng",b=await go(o);chk();
  if(b.confidence>a.confidence){pref=o;return fix(b,go)}return fix(a,go)}
function docx(html){
  const d=new DOMParser().parseFromString(html,"text/html"),o=[];
  const walk=n=>{for(const e of n.children){
    if(e.tagName==="TABLE")e.querySelectorAll("tr").forEach(r=>o.push([...r.children].map(c=>c.textContent.trim().replace(/\s+/g," ")).filter(Boolean).join(" | ")));
    else if(/^(UL|OL|DIV)$/.test(e.tagName))walk(e);
    else if(e.tagName==="LI"){const c=e.cloneNode(true);c.querySelectorAll("ul,ol,table").forEach(x=>x.remove());o.push(c.textContent);walk(e)}
    else{e.querySelectorAll("br").forEach(b=>b.replaceWith("\n"));o.push(e.textContent)}}};
  walk(d.body);return o.join("\n\n")}
async function pdfPage(p){
  const it=(await p.getTextContent({disableCombineTextItems:true})).items.filter(x=>x.str.trim()),L=[];
  for(const x of it){const y=x.transform[5],h=Math.abs(x.transform[3])||x.height||10;let l=L.find(l=>Math.abs(l.y-y)<h*.4);if(!l)L.push(l={y,h,a:[]});l.a.push({x:x.transform[4],w:x.width,s:x.str})}
  /* hərfləri itən və ya kodlaşdırması pozulan səhifə şəkil kimi oxunsun */
  if(it.filter(x=>/^[əƏğĞşŞıİ\s]+$/.test(x.str)).length>4||it.filter(x=>/[\uE000-\uF8FF\uFFFD]/.test(x.str)).length>4)return"";
  L.sort((a,b)=>b.y-a.y);let r="",py=null;
  for(const l of L){l.a.sort((a,b)=>a.x-b.x);let s="",e=null;for(const a of l.a){if(e!==null){const g=a.x-e;s+=g>l.h*1.2?" | ":g>l.h*.12?" ":""}s+=a.s;e=a.x+a.w}
    /* | yalnız cədvələ bənzər sətirdə qalsın */
    if((s.match(/ \| /g)||[]).length<2)s=s.replace(/ \| /g," ");
    r+=(py!==null&&py-l.y>l.h*2.2?"\n\n":"\n")+s;py=l.y}
  return r}
async function read(f){
  prog="Skan oxunur:";const n=f.name.toLowerCase(),buf=()=>f.arrayBuffer();
  if(/\.(jpe?g|png|webp|bmp)$/.test(n)||/^image\/(jpeg|png|webp|bmp)$/.test(f.type))return{t:await scan(await(async()=>{const b=await createImageBitmap(f),k=Math.min(3,Math.max(1,2000/Math.max(b.width,b.height))),c=document.createElement("canvas");c.width=b.width*k;c.height=b.height*k;const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,c.width,c.height);g.drawImage(b,0,0,c.width,c.height);return c})()),scan:1};
  if(n.endsWith(".txt")){const b=await buf();try{return{t:new TextDecoder("utf-8",{fatal:true}).decode(b)}}catch{return{t:new TextDecoder("windows-1251").decode(b)}}}
  if(n.endsWith(".docx"))return{t:docx((await mammoth.convertToHtml({arrayBuffer:await buf()},{convertImage:mammoth.images.imgElement(async()=>({src:""}))})).value)};
  if(n.endsWith(".pdf")){
    let pdf;try{pdf=await pdfjsLib.getDocument({data:await buf(),isEvalSupported:false}).promise}catch(e){throw{user:e.name==="PasswordException"?"PDF parolla qorunur: "+f.name:"PDF açılmadı: "+f.name}}
    let out="",sc=0;
    for(let i=1;i<=pdf.numPages;i++){chk();say(`PDF oxunur: ${i}/${pdf.numPages}`);const p=await pdf.getPage(i),t=await pdfPage(p);
      if(t.trim().length>=40)out+="\n"+t;
      else{sc=1;prog=`Skan oxunur: səhifə ${i}/${pdf.numPages}`;out+="\n\n"+await scan(await(async()=>{const v=p.getViewport({scale:2.6}),c=document.createElement("canvas");c.width=v.width;c.height=v.height;await p.render({canvasContext:c.getContext("2d"),viewport:v}).promise;return c})())}}
    return{t:out,scan:sc}}
  throw{user:(n.endsWith(".doc")?"Köhnə .doc faylı oxunmur, Word-də .docx kimi yadda saxlayın: ":"Bu fayl növü oxunmur: ")+f.name}}
/* ---- tam tərcümə: RU→EN→AZ, EN→AZ, kompüterin içində ---- */
const TR=new Map();let tw=null,tid=0;const tp={};
const tcall=(name,...args)=>new Promise((a,b)=>{tp[++tid]=[a,b];tw.postMessage({id:tid,name,args})});
const gz=async p=>new Response(new Blob([await HOST.bytes(p)]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
let tready=null;const tloaded={};
async function model(k,f,t){return tloaded[k]=tloaded[k]||(async()=>tcall("loadTranslationModel",{from:f,to:t},{model:await gz(`dil/model.${k}.gz`),shortlist:await gz(`dil/lex.${k}.gz`),vocabs:[await gz(`dil/vocab.${k}.gz`)]}))()}
function engine(){return tready=tready||(async()=>{tw=await HOST.trWorker();
  tw.onmessage=({data:m})=>{const p=tp[m.id];delete tp[m.id];m.error?p[1](m.error):p[0](m.result)};
  tw.onerror=e=>{for(const i in tp){tp[i][1](e);delete tp[i]}};await tcall("initialize",{cacheSize:0})})()}
let docF=false;
const setDoc=t=>{const l=(t.match(/\p{L}/gu)||[]).length||1,a=(t.match(/[əğışçöü]/gi)||[]).length;docF=a/l<.02};
const need1=s=>foreign(s)||docF&&/\p{Ll}{3}/u.test(s)&&!/[əğı]/i.test(s.replace(/I/g,""))&&!/\b(?:IBAN|SWIFT)\b/.test(s);
const isRu=s=>(s.match(/[а-яё]/giu)||[]).length>(s.match(/[a-z]/gi)||[]).length;
const pre=s=>s.replace(new RegExp(`(?<![\\d.,])(${N})(\\s*)\\(([^)]{2,120})\\)`,"gu"),(m,a,_,b)=>words(b)===Math.floor(num(a))?a:m).replace(/(?<!\p{L})г\.\s*(?=\p{Lu})/gu,"города ").replace(/именуем\p{L}*(?:\s+в\s+дальнейшем)?/giu,"далее").replace(/уведомив\s+(.{2,60}?)\s+за\s+(?=\d)/giu,"письменно уведомив $1 не менее чем за ").replace(/(\d{1,2})\.(\d{1,2})\.(\d{4})\s*г\.?(?!\p{L})/gu,"$1.$2.$3");
const post=s=>s.replace(/^\s*[-–]\s+/,"").replace(/\s+-(?=\p{Ll})/gu,"-").replace(/qəbul-?\s?(?:və\s)?(?:köç|ötür|təhvil|çatdır)\p{L}* (?:sertifikat|şəhadətnamə|akt)/giu,"təhvil-təslim akt").replace(/(?<!\p{L})cəza(?!\p{L})/gu,"cərimə").replace(/\bTIN\b/g,"VÖEN/INN");
const nums=s=>(s.match(/\d+/g)||[]).map(x=>x.replace(/^0+(?=\d)/,"")).join("").split("").sort().join("");
/* sətri hissələrə böl: cədvəl xanaları ayrıca, bəndin nömrəsi tərcüməyə getmir */
const parts=s=>s.split(" | ").map(c=>{const m=c.match(/^(\s*…?\s*\d{1,2}(?:\.\d{1,2})*\.?\s+)(?=[\p{L}«"])/u);return{h:m?m[1]:"",b:m?c.slice(m[1].length):c}});
async function translate(list){
  const need=uniq(list).filter(s=>!TR.has(s)&&need1(s));if(!need.length)return;
  say("Tərcümə hazırlanır…");await engine();await model("enaz","en","az");
  if(need.some(isRu))await model("ruen","ru","en");
  for(let i=0;i<need.length;i++){chk();say(`Tərcümə olunur: ${i+1}/${need.length}`);
    const s=need[i],ps=parts(s),w=ps.filter(p=>/\p{L}{2}/u.test(p.b)&&!/^[A-Z0-9 .,-]{2,}$/.test(p.b)||/[А-ЯЁ]{2}/u.test(p.b));
    for(const ru of[true,false]){const g=w.filter(p=>isRu(p.b)===ru);if(!g.length)continue;
      const r=await tcall("translate",{models:ru?[{from:"ru",to:"en"},{from:"en",to:"az"}]:[{from:"en",to:"az"}],texts:g.map(p=>({text:pre(p.b),html:false,qualityScores:false}))});
      g.forEach((p,k)=>p.t=post(r[k].target.text.trim()))}
    const t=ps.map(p=>p.h+(p.t??p.b)).join(" | ");
    TR.set(s,{t,bad:nums(s)!==nums(t)})}
}
const quote=x=>(x.match(/«(.{15,})»/u)||[])[1];
function az(s){const r=TR.get(s);if(!r)return gist(s);return"Tərcümə: "+r.t+(r.bad?" ⚠ Rəqəmlər orijinaldan fərqlidir, əslinə baxın.":"")}
let seq=0;
async function render(t,n){
  setDoc(t);const my=++seq,d=analyse(t,type),L=[...d.fields.flatMap(f=>f[1]),...d.risk.map(quote).filter(Boolean)],note=[...n];
  if(L.some(need1)){try{await translate(L);note.push("Tərcüməni proqram edir, səhv ola bilər. Orijinal bənd əsasdır.")}catch(e){if(e.user)throw e;console.error(e);note.push("Tərcümə alınmadı, yalnız açar sözlər göstərilir.")}}
  if(my===seq)show(d,note)}
/* ---- ekran ---- */
const el=(t,x,c)=>{const e=document.createElement(t);if(x!=null)e.textContent=x;if(c)e.className=c;return e};
function show(d,notes){
  const out=$("out");out.textContent="";let p="";
  const box=(t,c)=>{const b=el("div",null,"box "+(c||""));b.append(el("h2",t));out.append(b);p+="\n"+t.toLocaleUpperCase("az")+"\n";return b};
  notes.forEach(n=>{out.append(el("p",n));p+=n+"\n"});
  const list=(t,a,c,e)=>{const b=box(t,c),u=el("ul");(a.length?a:[e]).forEach(x=>{const i=el("li",x),q=quote(x),z=q?az(q):"";if(z)i.append(el("div",z,"az"));u.append(i);p+="- "+x+"\n"+(z?"  "+z+"\n":"")});b.append(u)};
  list("Diqqət edin",d.risk,"risk","Qaydalar üzrə risk tapılmadı. Bu, riskin olmadığı demək deyil.");
  const dl=(t,a)=>{const l=el("dl");a.forEach(([k,v])=>{l.append(el("dt",k));p+="\n"+k+":\n";(v.length?v:["Tapılmadı"]).forEach(x=>{const d=el("dd",x,v.length?"":"no"),z=v.length?az(x):"";if(z)d.append(el("div",z,"az"));l.append(d);p+=x+"\n"+(z?z+"\n":"")})});box2.append(l)};
  let box2=box("Vacib hissələr");dl("",d.fields);
  if(d.facts.length){box2=box("Rəqəmlər və tarixlər");dl("",d.facts.map(([k,v])=>[k,[v.slice(0,40).join("; ")]]))}
  list("Çatışmayan və ya boş yerlər",d.miss,"","Tapılmadı");
  result=p.trim();$("copy").hidden=false}
let last=null;
const tabs=[...document.querySelectorAll(".tab")];
function tab(t){type=t;tabs.forEach(b=>{b.classList.toggle("on",b.dataset.t===t);b.setAttribute("aria-selected",b.dataset.t===t)});if(last&&!$("go").disabled)again()}
async function again(){stop=false;$("go").disabled=true;$("stop").hidden=false;try{await render(last.t,last.n);say("Hazırdır. Bəndləri sənədin özündən də yoxlayın.")}catch(e){say(e.user||"Alınmadı.")}$("go").disabled=false;$("stop").hidden=true}
tabs.forEach(b=>b.onclick=()=>!$("go").disabled&&tab(b.dataset.t));tab("muqavile");
const reset=()=>{last=null;$("out").textContent="";$("copy").hidden=true;say("")};
$("file").onchange=$("txt").oninput=reset;
$("go").onclick=async()=>{
  const fs=[...$("file").files],ps=$("txt").value.trim();if(!fs.length&&!ps){say("Əvvəlcə fayl seçin və ya mətn yapışdırın.");return}
  reset();stop=false;$("go").disabled=true;$("stop").hidden=false;
  try{let t=ps;const n=[];let s=0;for(const f of fs){say("Fayl oxunur…");const r=await read(f);t+="\n\n"+r.t;s=s||r.scan}
    if(!t.trim())throw{user:"Faylda mətn tapılmadı."};
    if(s)n.push("Skan oxunuşunda səhv ola bilər: məbləğ, tarix və VÖEN-i əslindən yoxlayın.");
    const gt=guessType(t);if(gt&&gt!==type){n.unshift("Sənəd növü avtomatik tanındı: "+LBL[gt]+". Başqa cür istəyirsinizsə, yuxarıdan tabı dəyişin.");tab(gt)}await render(t,n);last={t,n};say("Hazırdır. Bəndləri sənədin özündən də yoxlayın.")
  }catch(e){console.error(e);say(e.user||"Alınmadı. Faylın açıldığını yoxlayıb yenidən cəhd edin.")}
  $("go").disabled=false;$("stop").hidden=true};
$("stop").onclick=async()=>{stop=true;say("Dayandırılır…")};
$("copy").onclick=()=>{const ok=()=>say("Kopyalandı.");const old=()=>{const a=el("textarea",result);document.body.append(a);a.select();document.execCommand("copy");a.remove();ok()};navigator.clipboard?navigator.clipboard.writeText(result).then(ok,old):old()};
/* faylı pəncərəyə atmaq */
const bx=document.querySelector(".box");
addEventListener("dragover",e=>{e.preventDefault();bx.classList.add("over")});
addEventListener("dragleave",()=>bx.classList.remove("over"));
addEventListener("drop",e=>{e.preventDefault();bx.classList.remove("over");if($("go").disabled||!e.dataTransfer.files.length)return;$("file").files=e.dataTransfer.files;reset();$("go").click()});
