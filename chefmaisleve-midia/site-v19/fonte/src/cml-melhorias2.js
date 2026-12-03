/* cml-melhorias2 (02/12/2026): bloco 5. Avaliacoes escritas em caixa alta aparecem em letras normais (so a exibicao; o texto do cliente nao muda) */
(function(){var D=document;if(!/template-product/.test(D.body?D.body.className:"")&&!/^\/produtos\//.test(location.pathname))return;
function fr(t){var s=t.toLowerCase();return s.replace(/(^|[.!?…]\s+|^[“"'(]\s*)([a-zà-ú])/g,function(m,a,b){return a+b.toUpperCase()})}
function run(){[].forEach.call(D.querySelectorAll(".qs blockquote p, [class*=mi-flex-col] p.mi-font-medium"),function(p){if(p.__cmlCx)return;var t=p.textContent;var L=t.replace(/[^A-Za-zÀ-ú]/g,"");if(L.length<20||t!==t.toUpperCase())return;p.__cmlCx=1;if(p.children.length)return;p.textContent=fr(t)})}
var n=0;function tick(){try{run()}catch(e){}if(++n<10)setTimeout(tick,800)}
"loading"===D.readyState?D.addEventListener("DOMContentLoaded",tick):tick()})();
