# Trocas aplicadas direto nos arquivos publicados (site.css e pack.js), porque a fonte em src/ ficou atras do pacote publicado.
# Cada troca exige exatamente 1 ocorrencia; rodar de novo depois de remontar o pacote. (01/12/2026)
import sys
K='https://acdn-us.mitiendanube.com/stores/005/060/752/products/'
JS=[
 # ranking "Os mais pedidos": a foto ambientada vinha sempre em 640 px; agora o navegador escolhe 320, 480 ou 640 pelo tamanho do cartao
 ('<span class="ri"><img\'+(n?\' class="cml-amb"\':"")+\' src="\'+o(c)+\'"',
  '<span class="ri"><img\'+(n?\' class="cml-amb"\':"")+\' src="\'+o(c)+\'"\'+(n?\' srcset="'+K+'\'+n+\'-320-0.webp 320w,'+K+'\'+n+\'-480-0.webp 480w,'+K+'\'+n+\'-640-0.webp 640w" sizes="\'+(t?"(max-width:767px) 240px,330px":"(max-width:767px) 280px,400px")+\'"\':"")+\''),
 # carrossel de categorias da home: mesmo caso
 ('<span class="ph"><img src="\'+(0===(t=e[3]).indexOf("http")?t:v+t+"-640-0.webp")+\'"',
  '<span class="ph"><img src="\'+(0===(t=e[3]).indexOf("http")?t:v+t+"-640-0.webp")+\'"\'+(0===t.indexOf("http")?"":\' srcset="\'+v+t+"-320-0.webp 320w,"+v+t+"-480-0.webp 480w,"+v+t+\'-640-0.webp 640w" sizes="(max-width:767px) 70vw,300px"\')+\''),
]
p='pack.js'; s=open(p).read()
for a,b in JS:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist: esperava 1, achei %d: %s'%(c,a[:80]))
    s=s.replace(a,b)
open(p,'w').write(s); print('trocas-dist ok')

# Enderecos novos das categorias (01/12/2026). Snacks e Kits ficaram em /snacks-granolas/ e /kits-presentes/ (o navegador de quem visitou guardou /kits/ e /snacks/ apontando para eles);
# mudaram so as subcategorias: as chaves e os links do codigo passam para os enderecos novos (sem alias: o endereco antigo so existe como redirecionamento 301)
JS2=[('"/para-fas-de-chas/":[','"/fas-de-cha/":['),('"/kitexclusivos/":[','"/exclusivos/":['),('"/raspadores/":[','"/raspador-de-lingua/":[')]
s=open('pack.js').read()
for a,b in JS2:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist JS2: esperava 1, achei %d: %s'%(c,a))
    s=s.replace(a,b)
LINKS=[('/snacks-granolas/snacks-saudaveis/chips-saudaveis/','/snacks-granolas/frutas-e-doces/frutas-desidratadas/'),('/snacks-granolas/snacks-saudaveis/','/snacks-granolas/frutas-e-doces/'),('/chas/chas-infusoes-naturais/','/chas/cha-na-fruta/'),('/chas/todos-os-chas/','/chas/fases-da-mulher/'),('/chas/bem-estar1/','/chas/bem-estar/'),('"Kits de presente","/kits/"','"Kits de presente","/kits-presentes/"')]
for a,b in LINKS:
    n=s.count(a); s=s.replace(a,b); print('link',a,n)
open('pack.js','w').write(s)
CSS=[('li.cxm-chas-infusoes-naturais:not(#cmlmm)','li.cxm-cha-na-fruta:not(#cmlmm)'),('li.cxm-bem-estar1:not(#cmlmm)','li.cxm-bem-estar:not(#cmlmm)'),('li.cxm-todos-os-chas:not(#cmlmm)','li.cxm-fases-da-mulher:not(#cmlmm)')]
s=open('site.css').read()
for a,b in CSS:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist CSS: esperava 1, achei %d: %s'%(c,a))
    s=s.replace(a,b)
open('site.css','w').write(s); print('enderecos ok')

# troca da foto ambientada (grade de produtos e ranking): em vez de apagar o srcset e fixar 640 px, oferece 320/480/640
JS3=[('n.onload=function(){t.removeAttribute("srcset"),t.src=a,t.classList.add("cml-amb")},n.onerror=function(){var a=c+e+"-1024-1024.webp"',
      'n.onload=function(){t.setAttribute("srcset",c+e+"-320-0.webp 320w,"+c+e+"-480-0.webp 480w,"+a+" 640w"),t.getAttribute("sizes")||t.setAttribute("sizes","(max-width:767px) 50vw,25vw"),t.src=a,t.classList.add("cml-amb")},n.onerror=function(){var a=c+e+"-1024-1024.webp"')]
s=open('pack.js').read()
for a,b in JS3:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist JS3: esperava 1, achei %d'%c)
    s=s.replace(a,b)
open('pack.js','w').write(s); print('amb ok')

# Ranking da home (01/12/2026): ordem dos ultimos 90 dias e numero total de pedidos; o sobretitulo deixa de dizer "do mes" quando o arquivo traz "total"
JS4=[('l.setAttribute("aria-label",s?"Os favoritos da casa":"Os mais pedidos do mês")','l.setAttribute("aria-label",s?"Os favoritos da casa":r.total?"Os mais pedidos":"Os mais pedidos do mês")'),
     ('(s?"Da nossa produção":"Ranking do mês")','(s?"Da nossa produção":r.total?"Ranking da casa":"Ranking do mês")')]
s=open('pack.js').read()
for a,b in JS4:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist JS4: esperava 1, achei %d: %s'%(c,a[:60]))
    s=s.replace(a,b)
open('pack.js','w').write(s); print('ranking ok')

# rank.json: o jsDelivr manda o navegador guardar o arquivo por 7 dias, entao o visitante via preco velho; agora o endereco muda a cada hora
s=open('pack.js').read()
a='/dados/rank.json"'; c=s.count(a)
if c<1: sys.exit('trocas-dist rank: nenhuma ocorrencia')
s=s.replace(a,'/dados/rank.json?v="+Math.floor(Date.now()/36e5)')
open('pack.js','w').write(s); print('rank cache ok', c)

# ranking: volta a linha "N pedidos" (agora total desde o inicio), que estava escondida
s=open('site.css').read(); a='.c2-rk .rc .ct{display:none}'; c=s.count(a)
if c!=1: sys.exit('trocas-dist ct: achei %d'%c)
open('site.css','w').write(s.replace(a,'')); print('ct ok')

# Cabecalho (01/12/2026): o "Seu espaco" virou o 8o item do menu e caiu na regra antiga que escondia os itens 5, 7 e 8 por posicao.
# Agora: Chas, Snacks, Kits, Acessorios, Clube Chef (com selo Novo) e Seu espaco. Encontre seu cha e Monte seu presente ficam dentro do Seu espaco.
CSS5=[('html body .head-main .js-nav-desktop-list>li:nth-child(4):nth-last-child(5){margin-right:110px!important}html body .head-main .js-nav-desktop-list>li:nth-child(5),html body .head-main .js-nav-desktop-list>li:nth-child(7),html body .head-main .js-nav-desktop-list>li:nth-child(8){display:none}html body .head-main .js-nav-desktop-list>li:nth-child(6){order:-1}',''),
 ('.js-head-main .js-nav-desktop-list>li:is(.cml-nv-cef,.cml-nv-gift,.cml-nv-club),.js-head-main .js-nav-desktop-list>li:has(>a[href*=encontre-seu-cha]),.js-head-main .js-nav-desktop-list>li:has(>a[href*=presentes-de-natal]),.js-head-main .js-nav-desktop-list>li:has(>a[href*=clube-chef]){display:none!important}',
  '.js-head-main .js-nav-desktop-list>li:is(.cml-nv-cef,.cml-nv-gift),.js-head-main .js-nav-desktop-list>li:has(>a[href*=encontre-seu-cha]),.js-head-main .js-nav-desktop-list>li:has(>a[href*=presentes-de-natal]){display:none!important}'),
 ('.js-head-main .js-nav-desktop-list .cml-nv-new{display:none!important}',
  '.js-head-main .js-nav-desktop-list .cml-nv-new{display:inline-block;margin-left:8px;padding:4px 7px;border-radius:6px;background:#dfae58;color:#0b0a08!important;font:600 12px/1 Poppins,sans-serif;font-style:normal;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;vertical-align:1px}')]
s=open('site.css').read()
for a,b in CSS5:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist menu CSS: achei %d: %s'%(c,a[:70]))
    s=s.replace(a,b)
open('site.css','w').write(s)
JS5=[('var s=[["Descubra",[["Monte seu presente","/presentes-de-natal/"],["Clube Chef","/clube-chef/"]]],["Sua conta",[["Rastrear pedido","/account/"],["Como funciona o cashback","/politica-de-cashback/"]]],["Conteúdo",[["Blog","/blog/"]]]];',
      'var R=window.LS&&LS.customer?"/account/":"/account/register/",s=[["Descubra",[["Encontre seu chá","/encontre-seu-cha/"],["Monte seu presente","/presentes-de-natal/"]]],["Sua conta",[["Rastrear pedido",R],["Meu cashback","#meu-cashback"],["Como funciona o cashback","/politica-de-cashback/"]]],["Conteúdo",[["Blog","/blog/"]]]];e.addEventListener("click",function(t){var n=t.target.closest&&t.target.closest(\'a[href="#meu-cashback"]\');if(n){t.preventDefault();var c=e.querySelector(\'[aria-label="Meu cashback"]\');c?c.click():location.href=R}});')]
s=open('pack.js').read()
for a,b in JS5:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist menu JS: achei %d'%c)
    s=s.replace(a,b)
open('pack.js','w').write(s); print('menu ok')

# Clube Chef (01/12/2026): pagina com a secao Planos; o pacote passa a carregar o clube.js novo
s=open('pack.js').read(); a='diagnostico@3c5edfd8185acd2c718a9fee577bfe01c1e3fbd1/chefmaisleve-midia/clube/clube.js'; c=s.count(a)
if c!=1: sys.exit('trocas-dist clube: achei %d'%c)
open('pack.js','w').write(s.replace(a,'diagnostico@44c2449eb9e587f049fa912eb8df44d40d74c86d/chefmaisleve-midia/clube/clube.js')); print('clube ok')

# Pagina de produto sem arrastar (01/12/2026): o pacote acrescenta sobretitulo, linha de avaliacoes, cashback, pontos da galeria e reorganiza o frete
# depois que a pagina ja apareceu, e tudo descia e subia. Agora a coluna de informacoes aparece pronta (some ate o pacote terminar, no maximo ~1 s;
# se o pacote falhar, aparece sozinha em 3 s), a galeria ja reserva o espaco dos pontos e o espaco do app de cashback abaixo do titulo nunca aparece.
CSS6=("@keyframes cmlpp{to{opacity:1}}"
 "html.cml-blk:not(.cml-pp) body.template-product #single-product .js-product-info{opacity:0;animation:cmlpp .2s 3s forwards}"
 "html.cml-pp body.template-product #single-product .js-product-info{transition:opacity .2s}"
 "#single-product .product-content>[data-slot=product_after_title_pdp]{display:none!important}"
 "@media(max-width:767px){#single-product .product-images-slider:has(.js-product-slide+.js-product-slide):not(:has(.cml-dots)){padding-bottom:31px}}")
s=open('site.css').read()
if 'cmlpp' in s: sys.exit('trocas-dist pp: ja aplicado')
open('site.css','w').write(s+CSS6)
JS6='\ntry{!function(){var d=document,H=d.documentElement;function go(){var sp=d.getElementById("single-product");if(!sp||!d.body||!/template-product/.test(d.body.className))return H.classList.add("cml-pp");var t0=Date.now(),tm,done=0,mo;function fin(){if(!done){done=1;mo&&mo.disconnect();H.classList.add("cml-pp")}}function chk(){clearTimeout(tm);if(Date.now()-t0>1000)return fin();tm=setTimeout(function(){sp.querySelector(".c3-cb")?fin():chk()},150)}mo=new MutationObserver(chk);mo.observe(sp,{childList:!0,subtree:!0});chk()}"loading"===d.readyState?d.addEventListener("DOMContentLoaded",go):go()}()}catch(e){document.documentElement.classList.add("cml-pp")}\n'
s=open('pack.js').read()
open('pack.js','w').write(s.rstrip('\n')+JS6); print('pp ok')

# Checagem de leveza (01/12/2026)
# 1) Cards: o pacote criava 4 pecas por card que ficavam sempre escondidas (c2-ey, c2-cb, cx4-ov, cx4-sub; substituidas pelo cx6-ov e pela linha de cashback do preco).
#    Deixam de ser criadas e o CSS delas sai.
JS7=[('s=t.querySelector(".c2-ey");s||((s=e.createElement("p")).className="c2-ey",n.parentNode.insertBefore(s,n));var o=r.bs&&r.bs.textContent.trim()||l(n.textContent);s.textContent!==o&&(s.textContent=o),s.hidden!==!o&&(s.hidden=!o),t.classList','s=null;t.classList'),
     ('a.money){var f=t.querySelector(".c2-cb");','0){var f=t.querySelector(".c2-cb");'),
     ('a&&r(e.querySelector(".js-item-name"),a)','0')]
s=open('pack.js').read()
for a,b in JS7:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist JS7: achei %d: %s'%(c,a[:60]))
    s=s.replace(a,b)
open('pack.js','w').write(s)
CSS7=[('html.cml-blk body .js-item-product .c2-ey{order:-2;margin:4px 0!important;font:500 14px/1.2 Poppins,sans-serif!important;letter-spacing:.18em!important;text-transform:uppercase!important;color:#a65a14!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',''),
 ('html body .c2-ey,html body .c3-ey,','html body .c3-ey,'),
 ('html.cml-blk body .js-item-product .c2-ey.c2-ey,html body [data-slot] button.c7-cn','html body [data-slot] button.c7-cn'),
 ('html body .js-item-product .c2-ey:not(#u1):not(#u2):not(#u3):not(#u4):not(#u5),html body .js-item-product .c2-cb:not(#u1):not(#u2):not(#u3):not(#u4):not(#u5){display:none!important}',''),
 ('html body #related-products-notification :is(.c2-ey,.c2-cb,.cml-esp-row,.cml-avq)','html body #related-products-notification :is(.cml-esp-row,.cml-avq)'),
 ('html.cml-blk body .js-item-product .c2-cb{display:block;margin:5px 0 0;font:300 14px/1.3 Poppins,sans-serif;color:#a65a14d9!important}',''),
 ('html.cml-blk body .js-item-product .c2-cb b{font-weight:500;color:#a65a14!important}',''),
 ('.js-item-product .cx4-sub,.js-item-product .cx4-ov{display:none!important}',''),
 ('.cx4-ov{display:block;margin:0 0 2px;font:600 14px/1.2 Poppins,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#a65a14}',''),
 ('.product-item-link>.cx4-ov{order:-3}',''),
 ('.product-item-link>.cx4-sub{order:-1;margin:0 0 4px}','')]
s=open('site.css').read()
for a,b in CSS7:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist CSS7: achei %d: %s'%(c,a[:70]))
    s=s.replace(a,b)
# 2) Sem saltos: cards ja nascem com o espaco do sobretitulo, da nota e do preco; espacos vazios do app de cashback nos cards nunca aparecem;
#    pontos do carrossel da home com altura fixa; na pagina do Clube o rodape so aparece depois da pagina montada.
s+=(".js-item-product .product-item-link>.js-nubesdk-slot,.js-item-product [data-slot=product_after_title],.js-item-product [data-slot=product_after_price]{display:none!important}"
 ".js-item-product .product-item-link:not(:has(>.cx6-ov)){padding-top:22px}"
 ".js-item-product .product-item-link:not(:has(>.c2-rt))>.product-item-price-container{margin-top:22px}"
 "@media(max-width:767px){html body .js-item-product .product-item-price-container{min-height:36px!important}}"
 "#ns-section-slideshow .js-swiper-slideshow-pagination-bullets{min-height:24px}"
 "html:has(link[rel=canonical][href*=\"/clube-chef\"]):not(:has(#cml-clube)) #ns-section-footer{display:none!important}")
open('site.css','w').write(s); print('leveza ok')

# Reservas sem :has (o conversor de :has atualiza as classes com ate 120 ms de atraso e a reserva saia depois da peca entrar, gerando salto duplo).
# Agora a reserva vale ate o pacote marcar o elemento: card (.cx6-on), galeria (.cml-dots-on). A linha da nota ja nasce vazia junto com o sobretitulo.
CSS8=[(".js-item-product .product-item-link:not(:has(>.cx6-ov)){padding-top:22px}",""),
 (".js-item-product .product-item-link:not(:has(>.c2-rt))>.product-item-price-container{margin-top:22px}",""),
 ("@media(max-width:767px){#single-product .product-images-slider:has(.js-product-slide+.js-product-slide):not(:has(.cml-dots)){padding-bottom:31px}}","")]
s=open('site.css').read()
for a,b in CSS8:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist CSS8: achei %d: %s'%(c,a[:60]))
    s=s.replace(a,b)
s+=(".js-item-product .product-item-link::before{content:\"\";display:block;height:22px;order:-4;flex:none}.js-item-product .product-item-link.cx6-on::before{display:none}"
    "@media(max-width:767px){#single-product .product-images-slider:not(.cml-dots-on){padding-bottom:31px}}")
open('site.css','w').write(s)
JS8=[('var e=t.querySelectorAll(".js-product-slide").length;if(!(e<2)){var r=t.parentNode.querySelector(".cml-dots");',
      'var e=t.querySelectorAll(".js-product-slide").length;t.parentNode.classList.add("cml-dots-on");if(!(e<2)){var r=t.parentNode.querySelector(".cml-dots");'),
     ('r||((r=e.createElement("span")).className="cx6-ov",t.parentNode.insertBefore(r,t)),r.textContent!==a[0]&&(r.textContent=a[0])',
      'r||((r=e.createElement("span")).className="cx6-ov",t.parentNode.insertBefore(r,t)),r.textContent!==a[0]&&(r.textContent=a[0]),t.parentNode.classList.add("cx6-on"),t.parentNode.querySelector(":scope>.c2-rt")||function(){var q=e.createElement("span");q.className="c2-rt",q.innerHTML="&nbsp;";var k=t.parentNode.querySelector(":scope>.product-item-price-container");t.parentNode.insertBefore(q,k||t.nextSibling)}()')]
s=open('pack.js').read()
for a,b in JS8:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist JS8: achei %d: %s'%(c,a[:60]))
    s=s.replace(a,b)
open('pack.js','w').write(s); print('reservas ok')

# Caixa do preco nos cards: havia 6 regras disputando a altura (48, 54, 0 e 36); ficam so a reserva de 36 px no celular. Reserva da linha da nota junto com o sobretitulo.
CSS9=[('column-gap:8px;height:48px;margin-bottom:8px}','column-gap:8px;margin-bottom:8px}'),
 ('.js-item-product .product-item-price-container{height:auto!important;min-height:48px;row-gap:2px}','.js-item-product .product-item-price-container{height:auto!important;row-gap:2px}'),
 ('.js-item-product .product-item-price-container{min-height:54px!important}',''),
 ('gap:2px 7px!important;margin:7px 0 0!important;min-height:0!important}','gap:2px 7px!important;margin:7px 0 0!important}'),
 ('@media(max-width:767px){html body .js-item-product .product-item-price-container{min-height:36px!important}}','@media(max-width:767px){html.cml-blk body .js-item-product .product-item-price-container:not(#z0){min-height:36px!important}}'),
 ('.js-item-product .product-item-link.cx6-on::before{display:none}','.js-item-product .product-item-link::after{content:"";display:block;height:22px;flex:none}.js-item-product .product-item-link.cx6-on::before,.js-item-product .product-item-link.cx6-on::after{display:none}')]
s=open('site.css').read()
for a,b in CSS9:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist CSS9: achei %d: %s'%(c,a[:60]))
    s=s.replace(a,b)
open('site.css','w').write(s); print('preco ok')

# Contraste (PageSpeed): nota do ranking da home em ambar um pouco mais escuro, para passar de 4,5:1 sobre o papel.
s=open('site.css').read(); s+="html body .c2-rk .rc .cml-avr{color:#8f4d10!important}"; open('site.css','w').write(s); print('contraste ok')

# Fontes: o tema puxava Poppins 400 e 700 do Google (por @import, tarde) e o resto vinha daqui; a troca tardia mexia o texto (salto de 0,05 a 0,12 no computador).
# Agora 400 e 700 tambem saem daqui (declaradas por ultimo, valem sobre as do Google) e o cabecalho pre-carrega 300, 500 e 700.
R='unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD}'
s=open('site.css').read()
if 'fontes/poppins-700.woff2' in s: sys.exit('trocas-dist fontes: ja tem 700')
s+=''.join('@font-face{font-family:Poppins;font-style:normal;font-weight:%d;font-display:swap;src:url(fontes/poppins-%d.woff2) format("woff2");%s'%(w,w,R) for w in (400,700))
open('site.css','w').write(s); print('fontes ok')

# PageSpeed (acessibilidade e SEO): taupe (#a99886) nao e cor de texto pela identidade e nao passa no contraste; texto pequeno passa a #6f6656.
# Linha de cashback em ambar solido mais escuro. Botao "Comprar agora" da barra flutuante ganha endereco (#product_form) para ser rastreavel, sem pular a pagina.
CSS10=[('.desktop-dropdown .nav-list-link-heading{font-size:14px!important;font-weight:600!important;letter-spacing:.14em;color:#a99886!important;','.desktop-dropdown .nav-list-link-heading{font-size:14px!important;font-weight:600!important;letter-spacing:.14em;color:#6f6656!important;'),
 ('.cpvp .js-item-product .product-item-price-compare{color:#a99886!important}','.cpvp .js-item-product .product-item-price-compare{color:#6f6656!important}'),
 ('.js-product-variants .form-label{font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:#a99886}','.js-product-variants .form-label{font-size:14px;letter-spacing:.08em;text-transform:uppercase;color:#6f6656}'),
 ('#cml-qb .pz s{font-size:14px;color:#a99886}','#cml-qb .pz s{font-size:14px;color:#6f6656}'),
 ('#cml-qb .sm small{font-size:14px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#a99886}','#cml-qb .sm small{font-size:14px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#6f6656}'),
 ('body.template-blog-post .post-date{text-align:center;color:#a99886;','body.template-blog-post .post-date{text-align:center;color:#6f6656;'),
 ('.c3-cb{display:block;margin:8px 0 0;font:300 14px/1.3 Poppins,sans-serif;color:#a65a14e6}','.c3-cb{display:block;margin:8px 0 0;font:300 14px/1.3 Poppins,sans-serif;color:#8f4d10}')]
s=open('site.css').read()
for a,b in CSS10:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist CSS10: achei %d: %s'%(c,a[:60]))
    s=s.replace(a,b)
open('site.css','w').write(s)
JS10=[('.c3-cb{display:block;margin:8px 0 0;font:300 14px/1.3 Poppins,sans-serif;color:rgba(166,90,20,.9)}','.c3-cb{display:block;margin:8px 0 0;font:300 14px/1.3 Poppins,sans-serif;color:#8f4d10}'),
 ('t.innerHTML=\'<img alt="" src="\'+a+\'"><a>Comprar agora</a>\',t.querySelector("a").onclick=i','t.innerHTML=\'<img alt="" src="\'+a+\'"><a href="#product_form">Comprar agora</a>\',t.querySelector("a").onclick=function(e){e&&e.preventDefault&&e.preventDefault();return i.apply(this,arguments)}')]
s=open('pack.js').read()
for a,b in JS10:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist JS10: achei %d: %s'%(c,a[:60]))
    s=s.replace(a,b)
open('pack.js','w').write(s); print('contraste2 ok')

# Coluna do produto: escondida com visibility (e nao so opacity) enquanto o pacote monta; com opacity os movimentos ainda contavam como salto no PageSpeed.
CSS11=[("@keyframes cmlpp{to{opacity:1}}","@keyframes cmlpp{to{opacity:1;visibility:visible}}"),
 ("html.cml-blk:not(.cml-pp) body.template-product #single-product .js-product-info{opacity:0;animation:cmlpp .2s 3s forwards}","html.cml-blk:not(.cml-pp) body.template-product #single-product .js-product-info{opacity:0;visibility:hidden;animation:cmlpp .2s 3s forwards}")]
s=open('site.css').read()
for a,b in CSS11:
    c=s.count(a)
    if c!=1: sys.exit('trocas-dist CSS11: achei %d: %s'%(c,a[:60]))
    s=s.replace(a,b)
open('site.css','w').write(s); print('visibility ok')

# Acessibilidade: barra de compra flutuante com nomes nos botoes de quantidade e no campo.
a='<div class="q"><button type="button" data-d="-1">&minus;</button><input readonly value="1"><button type="button" data-d="1">+</button></div>'
b='<div class="q"><button type="button" data-d="-1" aria-label="Diminuir quantidade">&minus;</button><input readonly value="1" aria-label="Quantidade"><button type="button" data-d="1" aria-label="Aumentar quantidade">+</button></div>'
s=open('pack.js').read(); c=s.count(a)
if c!=1: sys.exit('trocas-dist bar: achei %d'%c)
open('pack.js','w').write(s.replace(a,b)); print('bar ok')

# Fontes com endereco fixo num commit ja conferido (todas respondem 200 no jsDelivr). Antes cada versao nova pedia as fontes de novo,
# e o jsDelivr as vezes devolvia 403 ("Package size exceeded") para um arquivo de commit novo. Fonte nao muda: endereco fixo tambem aproveita o cache de quem ja visitou.
F='https://cdn.jsdelivr.net/gh/thierryshark/diagnostico@7f14e17cde01c936e57b6d17523b245197ef72ed/chefmaisleve-midia/site-v19/fontes/'
s=open('site.css').read(); c=s.count('url(fontes/')
if c<5: sys.exit('trocas-dist fontes fixas: achei %d'%c)
open('site.css','w').write(s.replace('url(fontes/','url('+F)); print('fontes fixas ok',c)
