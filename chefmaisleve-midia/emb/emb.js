/* Chef Mais Leve: escolha de embalagem nos kits e combos (v4, estatico; antes vinha do Supabase cml-emb) */
(function(){if(window.__cmlEmb)return;window.__cmlEmb=1;
var P="https://acdn-us.mitiendanube.com/stores/005/060/752/products/";
var D={"boxes":[
{"key":"premium","pid":377539173,"vid":1628797827,"name":"Caixa de madeira premium","price":60,"img":P+"caixa-de-chai-em-pinho-natural-bd4cdb271f0f78cf5e17933062491457-480-0.webp","dims":"20 × 25 × 9 cm","note":"Madeira","ok":true},
{"key":"compacta","pid":377539289,"vid":1628798234,"name":"Caixa de madeira compacta","price":45,"img":P+"caixa-de-madeira-vazia-com-vidro-ed566203f0026a774517933065833454-480-0.webp","dims":"20 × 20 × 9 cm","note":"Madeira","ok":true},
{"key":"presente","pid":377539365,"vid":1628798501,"name":"Caixa para presente","price":20,"img":P+"chatgpt-image-15_07_2026-14_58_34-3f3e3b794e0e799a9317841383406873-1024-1024-5fe595f5a3857edf4f17933056867068-480-0.webp","dims":"25 × 18 × 8 cm","note":"Papel","ok":true}],
"rules":{
"345619388":{"inc":"sua própria caixa de presente (veja nas fotos)","up":["premium"]},
"348384541":{"inc":"sua própria caixa de presente com laço (veja nas fotos)","up":["premium"]},
"350683290":{"inc":"sua própria caixa com visor (veja nas fotos)","up":["premium"]},
"377597290":{"offer":["premium","presente"]},
"377558081":{"offer":["premium","presente"]},
"377557742":{"offer":["premium","presente"]},
"377557596":{"offer":["premium","presente"]},
"377555573":{"offer":["premium","presente"]},
"311670419":{"inc":"caixa baú de madeira pinus (35 × 25 × 15 cm)"},
"343280690":{"inc":"caixa de presente (27 × 21 × 9 cm)","up":["premium"]},
"313665100":{"inc":"caixa pronta para presentear","up":["premium"]},
"344326858":{"inc":"caixa de presente (27 × 21 × 9 cm), com a lata de Chá Durex 80g","up":["premium"]}},
"def":{"inc":"embalagem para presente","up":["premium"]}},R=D.rules,BX={};D.boxes.forEach(function(b){BX[b.key]=b});
function brl(v){return "R$ "+v.toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g,".")}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var CSS=".cmle{margin:20px 0 8px;padding:18px;border-radius:10px;border:1px solid #efe4d8;background:#fffaf5;font-family:Poppins,sans-serif;color:#2b2916}.cmle h3{margin:0 0 10px;font-size:14px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#a65a14}.cmle .cmle-q{margin:16px 0 10px;font-size:15px;font-weight:700;color:#2b2916}.cmle .cmle-s{margin:0 0 10px;font-size:14px;color:#5f5747}"
+".cmle-l{display:grid;gap:10px}.cmle-o{position:relative;display:grid;grid-template-columns:22px 64px minmax(0,1fr) auto;align-items:center;column-gap:12px;width:100%;min-height:44px;margin:0;padding:12px 14px;border-radius:10px;border:1.5px solid #efe4d8;background:#fff;text-align:left;font:inherit;color:#2b2916;cursor:pointer;transition:border-color .15s,background .15s}"
+".cmle-o:hover{border-color:#dfae58}.cmle-o[aria-checked=true]{border-color:#d27e29;background:#fff6ec}.cmle-o:focus-visible{outline:2px solid #565229;outline-offset:3px}"
+".cmle-r{width:20px;height:20px;border-radius:50%;border:1.5px solid #a99886;display:grid;place-items:center}.cmle-o[aria-checked=true] .cmle-r{border-color:#d27e29}.cmle-o[aria-checked=true] .cmle-r:after{content:'';width:10px;height:10px;border-radius:50%;background:#d27e29}"
+".cmle-i{width:64px;height:64px;border-radius:10px;background:#f6efe9;display:grid;place-items:center;color:#8a7f6a;text-align:center}.cmle-i img{width:100%;height:100%;object-fit:cover;border-radius:10px;display:block}.cmle-i svg{width:26px;height:26px}"
+".cmle-t b{display:block;font-size:15px;font-weight:600;line-height:1.3}.cmle-t small{display:block;margin-top:2px;font-size:14px;line-height:1.35;color:#5f5747}.cmle-p{font-size:15px;font-weight:700;white-space:nowrap;color:#a65a14}.cmle-p.z{font-weight:500;color:#5f5747}"
+".cmle-inc{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:10px;border:1px solid #e3e5cf;background:#f7f7ee;font-size:14px;line-height:1.45}.cmle-inc svg{flex:none;margin-top:2px;color:#565229}.cmle-inc b{color:#565229}"
+".cmle-tot{display:flex;justify-content:space-between;gap:12px;margin:12px 0 0;padding:10px 4px 0;border-top:1px dashed #e8ddd0;font-size:14px;color:#5f5747}.cmle-tot b{font-size:16px;color:#2b2916}"
+"@media(max-width:480px){.cmle{padding:16px 14px}.cmle-o{grid-template-columns:20px 56px minmax(0,1fr);row-gap:2px;padding:12px}.cmle-i{width:56px;height:56px}.cmle-p{grid-column:3;font-size:14px}.cmle-o .cmle-r{grid-row:1/3}.cmle-o .cmle-i{grid-row:1/3}}";
var SV='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8h17v4h-17zM5 12v9h14v-9M12 8v13"/><path d="M12 8C10.6 5 7.5 4.6 7.5 6.4 7.5 7.6 9 8 12 8zM12 8c1.4-3 4.5-3.4 4.5-1.6 0 1.2-1.5 1.6-4.5 1.6z"/></svg>';
function num(t){var m=String(t||"").replace(/\s/g,"").match(/(\d{1,3}(\.\d{3})*|\d+),(\d{2})/);return m?parseFloat(m[0].replace(/\./g,"").replace(",",".")):0}
function go(){
 var f=document.getElementById("product_form");if(!f||f.querySelector(".cmle"))return!!f;
 var pid=(f.querySelector("input[name=add_to_cart]")||{}).value,rule=R[pid];if(!rule){var bc=[].map.call(document.querySelectorAll(".breadcrumbs a,.breadcrumb a,.breadcrumbs span,.breadcrumb span"),function(a){return a.textContent}).join(" ");if(/kits e presentes/i.test(bc)&&BX.premium&&+pid!==BX.premium.pid&&!BX[Object.keys(BX).filter(function(k){return BX[k].pid==pid})[0]])rule=D.def;else return true}
 if(!document.getElementById("cmle-css")){var st=document.createElement("style");st.id="cmle-css";st.textContent=CSS;document.head.appendChild(st)}
 var act=f.querySelector(".product-actions")||f.querySelector(".js-addtocart");if(!act)return false;
 var vg=f.querySelector(".js-product-variants");if(vg){var gs=[].slice.call(vg.querySelectorAll(".js-product-variants-group"));if(gs.length&&gs.every(function(g){return g.querySelectorAll("select option").length<=1}))vg.style.display="none"}
 var w=document.createElement("div");w.className="cmle";
 var opts=((rule.inc?rule.up:rule.offer)||[]).map(function(k){return BX[k]}).filter(function(b){return b&&b.ok});
 var base=rule.inc?'<div class="cmle-inc">'+SV+'<span><b>Já acompanha</b> '+esc(rule.inc)+'.</span></div>':'<p class="cmle-s">Os produtos seguem nas embalagens originais.</p>';
 if(!opts.length){w.innerHTML='<h3>Embalagem</h3>'+base;act.parentNode.insertBefore(w,act);return true}
 var sel="";
 function row(k,img,name,sub,price){return'<button type="button" class="cmle-o" role="radio" data-k="'+k+'" aria-checked="'+(sel===k)+'"><span class="cmle-r"></span><span class="cmle-i">'+(img?'<img src="'+img+'" alt="" width="64" height="64" loading="lazy" decoding="async">':SV)+'</span><span class="cmle-t"><b>'+esc(name)+'</b><small>'+esc(sub)+'</small></span><span class="cmle-p'+(price?"":" z")+'">'+(price?"+ "+brl(price):"Incluso")+'</span></button>'}
 function draw(){w.innerHTML='<h3>Embalagem</h3>'+base+'<p class="cmle-q">'+(rule.inc?"Gostaria de melhorar a embalagem?":"Gostaria de embalar para presente?")+'</p><div class="cmle-l" role="radiogroup" aria-label="Embalagem">'+row("","",rule.inc?"Manter a embalagem padrão":"Sem embalagem adicional",rule.inc?"Já inclusa neste kit, sem custo.":"Os produtos seguem nas embalagens originais.",0)+opts.map(function(b){return row(b.key,b.img,b.name,b.note+" · "+b.dims,b.price)}).join("")+'</div><div class="cmle-tot" aria-live="polite"></div>';tot()}
 function qty(){var q=f.querySelector("input[name=quantity]");return Math.max(1,parseInt(q&&q.value,10)||1)}
 function unit(){var p=document.querySelector("#price_display,.js-price-display");return num(p&&p.textContent)}
 function tot(){var t=w.querySelector(".cmle-tot");if(!t)return;var b=BX[sel],q=qty(),u=unit();if(!b||!u){t.style.display="none";return}t.style.display="";t.innerHTML='<span>Total com '+esc(b.name.charAt(0).toLowerCase()+b.name.slice(1))+(q>1?" ("+q+"×)":"")+'</span><b>'+brl((u+b.price)*q)+'</b>'}
 draw();act.parentNode.insertBefore(w,act);
 w.addEventListener("click",function(e){var o=e.target.closest(".cmle-o");if(!o)return;sel=o.getAttribute("data-k");draw();var n=w.querySelector('.cmle-o[data-k="'+sel+'"]');if(n)n.focus()});
 w.addEventListener("keydown",function(e){if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;var ks=[""].concat(opts.map(function(b){return b.key})),i=ks.indexOf(sel);i=(i+(e.key==="ArrowDown"?1:ks.length-1))%ks.length;sel=ks[i];draw();var n=w.querySelector('.cmle-o[data-k="'+sel+'"]');if(n)n.focus();e.preventDefault()});
 f.addEventListener("input",tot);f.addEventListener("click",function(){setTimeout(tot,60)});
 var pend=null;
 f.addEventListener("click",function(e){if(e.target.closest(".js-addtocart")&&sel)pend={pid:BX[sel].pid,q:qty(),at:Date.now(),kit:pid}},true);
 f.addEventListener("submit",function(){if(sel&&!pend)pend={pid:BX[sel].pid,q:qty(),at:Date.now(),kit:pid}},true);
 var of=window.fetch;
 window.fetch=function(u,o){var p=of.apply(this,arguments);try{var isReq=typeof Request!=="undefined"&&u instanceof Request,url=isReq?u.url:String(u),m=(isReq?u.method:(o&&o.method))||"GET";
  if(pend&&/POST/i.test(m)&&/\/comprar\/?(\?|$)/.test(url.replace(/^https?:\/\/[^/]+/,""))&&Date.now()-pend.at<20000){var job=pend;pend=null;
   p.then(function(r){return r.clone().json().catch(function(){return{}})}).then(function(j){if(j&&j.success===false)return;addBox(job)})}}catch(x){}return p};
 function addBox(job){var fd=new URLSearchParams();fd.set("add_to_cart",job.pid);fd.set("quantity",job.q);
  var h=document.createElement("form");h.method="post";h.action="/comprar/";h.style.display="none";h.className="js-product-form";h.innerHTML='<input type="hidden" name="add_to_cart" value="'+job.pid+'"><input type="hidden" name="quantity" value="'+job.q+'"><input type="submit" class="js-addtocart" value="Comprar">';document.body.appendChild(h);
  setTimeout(function(){if(window.LS&&LS.addToCartEnhanced&&window.jQueryNuvem){try{LS.addToCartEnhanced(jQueryNuvem(h),"Comprar","Adicionando…",false,false,null,null);setTimeout(function(){h.remove()},15000);return}catch(x){}}
   fd.set("add_to_cart_enhanced","1");of("/comprar/",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"XMLHttpRequest"},body:fd.toString()}).finally(function(){h.remove()})},450)}
 return true}
function run(){var n=0;(function l(){var ok=false;try{ok=go()}catch(e){ok=true}if(!ok&&++n<40)setTimeout(l,120)})()}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run();
})();
