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
