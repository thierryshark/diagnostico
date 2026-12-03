/* Chef Mais Leve: cartões e acessibilidade (v62)
   - chá misto de 40 g mostra "Rende até 20 xícaras"
   - botões de fechar das janelas sem nome ganham "Fechar" para leitor de tela */
try{!function(){if(window.__cmlCards)return;window.__cmlCards=1;var D=document;
function cards(){[].forEach.call(D.querySelectorAll(".js-item-product:not([data-cxr])"),function(c){var n=c.querySelector(".js-item-name");if(!n)return;c.setAttribute("data-cxr","1");var t2=n.textContent;var g=c.querySelector(".cx6-ov");if(g&&/misto/i.test(g.textContent)&&/\b40 ?g\b/i.test(t2)&&!c.querySelector(".cx-rd")){var p=D.createElement("span");p.className="cx-rd";p.textContent="Até 20 xícaras";n.parentNode.insertBefore(p,n.nextSibling);try{var R=D.createRange();R.selectNodeContents(n);var L=[].filter.call(R.getClientRects(),function(r){return r.width>2}),tp={};L.forEach(function(r){tp[Math.round(r.top)]=1});Object.keys(tp).length<2&&p.classList.add("up")}catch(e){}}})}
function closes(){[].forEach.call(D.querySelectorAll(".js-modal-close-private:not([aria-label]),.js-modal-close:not([aria-label])"),function(b){if(!b.textContent.trim())b.setAttribute("aria-label","Fechar")})}
var PD=null,PF=0;function mais(){if(!D.body||!D.body.classList.contains("template-category"))return;if(!PD){if(!PF){PF=1;fetch("https://cdn.jsdelivr.net/gh/thierryshark/diagnostico@main/chefmaisleve-midia/dados/pedidos.json?v="+Math.floor(Date.now()/36e5)).then(function(r){return r.json()}).then(function(j){PD=j&&j.all||{};sch()}).catch(function(){PD={}})}return}if(D.querySelector(".cx-mp"))return;var best=null,bn=29;[].forEach.call(D.querySelectorAll(".js-product-table .js-item-product"),function(c){var n=+PD[c.getAttribute("data-product-id")]||0;n>bn&&(bn=n,best=c)});if(!best)return;var im=best.querySelector("[class*=image-container]");if(!im)return;var s=D.createElement("span");s.className="cx-mp";s.textContent="Mais pedido";im.appendChild(s)}
function btn(){[].forEach.call(D.querySelectorAll("#product_form .js-addtocart"),function(b){b.value==="Adicionar ao carrinho"&&(b.value="Comprar")})}
function run(){cards();closes();mais();btn()}
var q=0;function sch(){q||(q=1,requestAnimationFrame(function(){q=0;run()}))}
"loading"===D.readyState?D.addEventListener("DOMContentLoaded",run):run();
new MutationObserver(sch).observe(D.documentElement,{childList:!0,subtree:!0});
}()}catch(e){}
