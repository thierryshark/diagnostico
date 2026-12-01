/* Chef Mais Leve: Clube Chef (v1, 11/11/2026).
   Pagina /clube-chef/ (montador de assinatura), destaque na home e ajuste nas paginas dos produtos do clube.
   Tudo dentro de shadow DOM fechado: o tema (e o ajuste automatico do Black) nao mexe no visual.
   Codigo em cml_assets slug 'cml-clube-src'; servido pela funcao cml-clube (GET). Eventos: POST na mesma funcao. */
(function(){
if(window.__cmlClube)return;window.__cmlClube=1;
var D=document,FN="https://dzmlyrkzcdqicwfmxnxd.supabase.co/functions/v1/cml-clube";
var IMG="https://acdn-us.mitiendanube.com/stores/005/060/752/products/";
function im(n,s){return IMG+n+(s===1024?"-1024-1024.webp":"-"+(s||640)+"-0.webp")}
var P={
 blend:"aa99458c07b0c03fc664783c439ea3f6-a139cfddb7d8f2170717849861066454",
 trouxa:"trouxinha-7368fc7e08c6db418117895731278503",
 laranja:"chatgpt-image-10_05_2026-01_17_27-9828d51df3d5722e8517783866624784",
 rosa:"chatgpt-image-11_05_2026-12_55_06-0663a3a923894791f617785149576049",
 infusor:"4-014d5452f88466d4e417254775213969",
 granola:"21-1c7aae1520f063e6c217883844451286",
 banana:"chatgpt-image-10_05_2026-00_59_52-d74451ef4c37602ce017783855988898",
 caixa:"caixa-de-chai-em-pinho-natural-bd4cdb271f0f78cf5e17933062491457"
};
var PLANS={
 mensal:{h:"clube-chef-assinatura-mensal-7ohxt",pid:380301333,name:"Mensal",price:149.90,unit:"/mês",tag:"Sem fidelidade",var:1,
  L:[["1 caixa a cada 30 dias"],["Caixa Chefinha completa: chá misto 40g, infusão, snack, brinde e Caderno do Ritual"],["Cobrança automática no cartão"],["Sem fidelidade: pause ou cancele quando quiser",1],["Frete grátis"]]},
 anual:{h:"clube-chef-plano-anual-12-caixas-bdywg",pid:380301469,name:"Anual",price:1558.80,per:129.90,unit:"/caixa",tag:"Melhor escolha",var:1,
  L:[["12 caixas, uma por mês"],["Caixa Chefinha completa: chá misto 40g, infusão, snack, brinde e Caderno do Ritual"],["Infusor Inox de boas-vindas",1],["Preço congelado por 12 meses",1],["R$ 240 a menos que 12 meses no mensal",1],["Frete grátis"]]},
 presente:{h:"clube-chef-presente-3-meses-a8hg9",pid:380299098,name:"Presente 3 meses",price:429.00,per:143.00,unit:"",tag:"Para presentear",var:0,
  L:[["3 caixas, uma por mês, para quem você escolher"],["Caixa Chefinha completa: chá misto 40g, infusão, snack, brinde e Caderno do Ritual"],["Cartão com a sua mensagem na 1ª caixa",1],["Quem recebe não paga nada",1],["Frete grátis"]]}
};
/* 3 passos: o cliente conta quem e, a gente escolhe os produtos. Os valores batem com as variacoes Paladar, Momento e Snack dos produtos. */
var PAL=[
 {id:"Floral e suave",t:"Floral e suave",d:"Flores, ervas delicadas, xícara leve e perfumada.",ic:"leaf"},
 {id:"Cítrico e fresco",t:"Cítrico e fresco",d:"Capim-limão, laranja, hortelã. Refrescante do primeiro gole.",ic:"sun"},
 {id:"Frutado",t:"Frutado",d:"Frutas desidratadas em casa, sabor que lembra sobremesa.",ic:"heart"},
 {id:"Intenso e especiado",t:"Intenso e especiado",d:"Canela, cravo, gengibre. Xícara encorpada e marcante.",ic:"cup"},
 {id:"Surpreenda-me",t:"Surpreenda-me",d:"Gosto de descobrir. Deixo com a curadoria da Chef.",ic:"spark"}
];
var MOM=[
 {id:"Dias corridos",t:"Dias corridos",d:"Trabalho, treino, agenda cheia. Quero foco e praticidade.",ic:"sun"},
 {id:"Desacelerar",t:"Desacelerar",d:"Quero criar pausas e terminar o dia com calma.",ic:"moon"},
 {id:"Cuidar de mim",t:"Cuidar de mim",d:"Estou criando hábitos mais leves no dia a dia.",ic:"heart"},
 {id:"Fase especial",t:"Fase especial",d:"Gestação, amamentação ou maturidade. Montamos com cuidado.",ic:"gift"},
 {id:"Surpreenda-me",t:"Prefiro não dizer",d:"Sem problema. A curadoria monta pelo seu paladar.",ic:"spark"}
];
var SNK=[
 {id:"Doce",t:"Snack doce",d:"Laranjinhas Chocoleve, frutas desidratadas ou granola choconuts.",ic:"orange"},
 {id:"Salgado",t:"Snack salgado",d:"Granola salgada, muito crocante, para o lanche da tarde.",ic:"bowl"},
 {id:"Tanto faz",t:"Tanto faz",d:"Gosto dos dois. Pode variar a cada mês.",ic:"both"}
];
var SI={"Doce":0,"Salgado":1,"Tanto faz":2};
function brl(n){return"R$ "+n.toFixed(2).replace(".",",").replace(/\B(?=(\d{3})+(?!\d))/g,".")}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var SID=(function(){var k="cmlClubeSid",v=null;try{v=sessionStorage.getItem(k);if(!v){v=Math.random().toString(36).slice(2)+Date.now().toString(36);sessionStorage.setItem(k,v)}}catch(e){v="x"+Date.now().toString(36)}return v})();
function ev(name,data){try{var b=JSON.stringify(Object.assign({ev:name,sid:SID,path:location.pathname,ref:(D.referrer||"").slice(0,200),w:innerWidth},data||{}));if(navigator.sendBeacon){navigator.sendBeacon(FN,new Blob([b],{type:"text/plain"}))}else{fetch(FN,{method:"POST",body:b,keepalive:true,headers:{"Content-Type":"text/plain"}})}}catch(e){}}
var ICON={
 moon:'<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
 leaf:'<path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15"/><path d="M5 19c3-4 6-6.5 10-8.5"/>',
 spark:'<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
 cup:'<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H17"/><path d="M8 3c0 1.5 1.5 1.5 1.5 3M12 3c0 1.5 1.5 1.5 1.5 3"/>',
 gift:'<rect x="3.5" y="8.5" width="17" height="12" rx="2"/><path d="M3.5 12.5h17M12 8.5v12M12 8.5c-1.5-3-5-4-5.5-2S9 8.5 12 8.5zM12 8.5c1.5-3 5-4 5.5-2S15 8.5 12 8.5z"/>',
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M8 7.5h8M8 11h6"/>',
 truck:'<path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3.5v2.5h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10z"/>',
 pause:'<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 17l-5.2 2.7 1-5.9-4.3-4.1 5.9-.8z"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 blend:'<path d="M5.5 18.5c-1-6.2 3-11 10.5-12.2.2 7.4-3.9 11.6-10.5 12.2z"/><path d="M5.5 18.5c2.2-3.4 5-6 8.5-8"/><path d="M14 20.5c2.6-1.2 4.6-3.8 5-7.6"/><path d="M17.5 4.5l1.5-1.5"/>',
 bag:'<path d="M12 3v4.5"/><path d="M8.5 10 12 7.5l3.5 2.5v8.5a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M12 3c2.6 0 4 1.3 4 3.6"/><rect x="14.6" y="6.6" width="2.8" height="3.4" rx=".6"/><path d="M10.5 14.5h3"/>',
 orange:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="6"/><path d="M12 6v12M6 12h12M7.8 7.8l8.4 8.4M16.2 7.8l-8.4 8.4"/>',
 bowl:'<path d="M3.5 11.5h17a8.5 8.5 0 0 1-17 0z"/><path d="M6.5 11.5c0-1.6 1.1-2.7 2.5-2.7M10.8 9.6c.5-1.7 2.1-2.5 3.6-1.9M15.6 11.5c.3-1.3 1.4-2 2.5-1.7"/><path d="M9 20.5h6"/>',
 box:'<path d="M3.5 8.5h17v10a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z"/><path d="M2.5 5.5h19v3h-19z"/><path d="M9.5 12.5h5"/>',
 both:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a4.25 4.25 0 0 1 0 8.5 4.25 4.25 0 0 0 0 8.5"/><circle cx="12" cy="7.75" r=".9"/><circle cx="12" cy="16.25" r=".9"/>'
};
function ico(n,c){return'<svg class="'+(c||"i")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+ICON[n]+'</svg>'}
var GRAIN="url(\"data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E\")";

/* marca clubechef: "chef" recortado do SVG oficial da logo + "clube" em Poppins italico */
var CHEF_D="M107,480.9C87.9,478.7 69.5,468.8 57.6,454.3C34.8,426.7 31,380.6 48.8,346.5C52.5,339.5 55.5,335.5 62.5,328.4C70.2,320.6 72.8,318.6 81,314.7C95.6,307.7 100.8,306.6 119.5,306.6C141.5,306.6 156.9,309.8 175.6,318.5L183,321.9L183,335.9C183,343.7 182.8,350 182.6,350C182.4,350 181,348 179.6,345.5C166.9,324 141.5,309 117.5,309C86.8,309 66,330.9 59.4,370C58.2,377.7 57.9,383.8 58.3,395.3C58.9,413.3 60.8,422.1 67.4,435.5C79.4,460.2 99.7,473.3 126,473.3C137,473.4 145.2,471.5 155.7,466.6C169,460.3 179.5,450.3 185.3,438.2C186.5,435.9 188,434 188.8,434C191.2,434 189.3,438.8 183.4,447.6C171.2,466 153.5,477.2 131.3,480.5C120.6,482.1 118.2,482.2 107,480.9ZM467.5,481.3C452.7,480 435.2,473.1 424.8,464.3C412.6,454 402.4,437.4 397.9,420.4C394.9,409.1 394.2,386.6 396.4,374.6C404.8,330 436.6,304.2 480.5,306.3C507.4,307.6 527.7,317.3 538.9,334.1C545,343.2 547.4,352.1 546.7,362.9C545.3,386.4 531.9,400 508.4,401.7C492.7,402.8 479.6,399.6 459,389.6C438.7,379.8 429.3,378.7 422.1,385.3L419.7,387.5L420.3,383.7C421.1,378.4 424.9,373.7 430.7,370.9C434.6,369 437.1,368.5 444,368.5C451.5,368.5 453.3,368.9 459,371.6C462.6,373.3 471.9,379.4 479.6,385.2C487.4,391 495.6,396.4 497.9,397.3C509.5,402 520.3,396.7 526,383.7C530.2,374.2 530.5,357.7 526.9,346C524.6,338.8 518.7,329 513.5,323.8C503.6,313.8 491.2,309 475,309C458.9,309 448.4,313.4 437.3,324.5C423,339.1 415.1,362.6 415,391.1C414.9,432.2 435.1,463.3 467.1,471.6C474.7,473.6 491.5,473.9 498,472.1C518.7,466.5 534.8,454.4 542.1,438.9C543.6,435.8 545.1,434 546.2,434C548.5,434 548.4,434.2 545.9,439.3C540,451 527.6,464.3 516.7,470.9C508.9,475.5 496.1,479.7 486,480.9C477.7,482 475.6,482 467.5,481.3ZM203,476.1C203,475.6 205.1,474.7 207.8,474C213.1,472.7 216.4,470.1 219,465C223.4,456.3 223.5,454.3 223.5,359.5C223.5,275.6 223.4,269 221.7,261.7C219.3,251.6 215.3,246.8 208,245C205.2,244.3 203,243.4 203,242.9C203,242.4 212,242 223.5,242L244,242L244,276C244,305.5 244.2,310 245.5,310C246.3,310 255.9,309.1 266.7,307.9C297.6,304.6 313.6,305.9 328.7,313C339.6,318.1 348.2,328.2 352.1,340.5C352.9,343.3 353.5,359.8 354.1,397C354.8,452.2 355.4,458.8 359.8,466.4C362.2,470.5 366.9,473.6 371.9,474.4C374.2,474.7 376,475.5 376,476C376,476.6 364.4,477 344,477C323.6,477 312,476.6 312,476C312,475.5 313.8,474.7 316.1,474.4C324.7,473 329,467.9 331.8,455.9C333.2,449.5 333.4,441.9 333.5,399.5C333.5,356 333.3,349.8 331.8,344.2C326.6,325.6 316.4,315.2 299,310.9C287.2,307.9 263.7,309.7 248.6,314.6L243.8,316.2L244.3,380.9C244.8,448.9 245.2,455.4 249.5,464.7C252.1,470.5 255.9,473.4 262.1,474.4C264.2,474.7 266,475.5 266,476C266,476.6 254.6,477 234.5,477C217,477 203,476.6 203,476.1ZM569,476C569,475.5 570.8,474.7 573.1,474.4C581.5,473 585.9,467.9 588.7,456.4C590.1,450.4 590.4,438 590.9,365.5C591.5,291 591.7,281 593.2,277.4C600.7,258.5 614.9,245.7 635,239.8C647.7,236.1 665.8,236.4 682.8,240.7L689,242.2L689,255.6C689,263.2 688.6,269 688.1,269C687.6,269 686.4,266.6 685.6,263.7C681.3,249 663.3,239.7 642.1,241.3C624.5,242.6 615,253.1 612.1,274.4C611.5,278.7 611,291.4 611,302.8C611,323.3 611,323.5 612.8,320.5C615.6,316 621.5,311.2 625.7,310.1C631.4,308.5 636.5,308.8 648,311.5C661.3,314.6 670.2,314.8 673,312C674.1,310.9 675.2,310 675.5,310C676.8,310 675.8,316.6 674.1,319.4C669.4,327 660.9,328.1 644,323.2C628.8,318.8 624.2,318.4 618.7,320.8C610.6,324.4 610.7,322.7 611.3,390.6C611.8,453 612.2,458.5 616.8,466.4C619.2,470.5 623.9,473.6 628.9,474.4C631.2,474.7 633,475.5 633,476C633,476.6 621.4,477 601,477C580.6,477 569,476.6 569,476Z";
function chefSvg(){return'<svg viewBox="25 232 668 250" aria-hidden="true" focusable="false"><path fill="currentColor" fill-rule="evenodd" d="'+CHEF_D+'"/></svg>'}
function mark(h){return'<span class="cm" role="img" aria-label="Clube Chef" style="--h:'+(h||28)+'px"><i>clube</i>'+chefSvg()+'</span>'}
var BASE=[
'.cm{display:inline-flex;align-items:baseline;line-height:1;vertical-align:baseline;white-space:nowrap}',
'.cm i{font:300 italic calc(var(--h)*1.3)/1 Poppins,sans-serif;color:var(--cl,#dfae58);margin-right:.05em;letter-spacing:-.01em}',
'.cm svg{display:block;height:var(--h);width:auto;color:var(--ch,currentColor)}',
'.brand{display:flex;align-items:center;flex-wrap:wrap;gap:10px 14px;margin:0 0 14px;color:#f6efe9}',
'.brand .new{margin:0}',
'.fin .brand{justify-content:center;margin:0 0 12px}',
'@media (max-width:640px){.brand .cm{--h:30px!important}.fin .brand .cm{--h:24px!important}}',
':host{all:initial;display:block;font-family:Poppins,system-ui,-apple-system,"Segoe UI",sans-serif;color:#2b2916;-webkit-font-smoothing:antialiased}',
'*,*::before,*::after{box-sizing:border-box}',
'img{display:block;max-width:100%}',
'button{font:inherit;color:inherit;cursor:pointer}',
'a{color:inherit}',
'.tex{position:relative;isolation:isolate;overflow:hidden;overflow:clip}',
'.tex::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:var(--g,.07);mix-blend-mode:multiply;background-image:'+GRAIN+';background-size:220px;z-index:0}',
'.tex>*{position:relative;z-index:1}',
'.olive{background:radial-gradient(110% 90% at 30% 20%,#5f5a2e 0%,#565229 45%,#403d1e 100%);color:#f6efe9;--g:.16}',
'.paper{background:radial-gradient(120% 90% at 30% 20%,#f6efe9 0%,#f6efe9 55%,#ede3d8 100%);--g:.07}','.sage{background:radial-gradient(120% 90% at 30% 20%,#eef0df 0%,#e8e9d6 60%,#dfe1c8 100%);--g:.08}',
'.wrap{max-width:1160px;margin:0 auto;padding:0 32px}',
'.eb{font:500 14px/1.3 Poppins,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#a65a14;margin:0 0 12px}',
'.olive .eb{color:#dfae58}',
'.h{font:700 clamp(28px,4vw,46px)/1.12 Poppins,sans-serif;letter-spacing:-.01em;margin:0 0 14px}',
'.h em{font-style:italic;font-weight:300}',
'.olive .h em{color:#f3d48b}',
'.lead{font:300 17px/1.6 Poppins,sans-serif;margin:0;max-width:60ch;color:#4a4636}',
'.olive .lead{color:rgba(246,239,233,.86)}',
'.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:14px 28px;border-radius:10px;border:0;background:#dfae58;color:#0b0a08;font:600 15.5px/1.2 Poppins,sans-serif;text-decoration:none;box-shadow:0 14px 30px -16px rgba(43,41,22,.6),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .2s,background .2s}',
'.btn:hover{background:#e6bb6c;transform:translateY(-1px)}',
'.btn .i{width:18px;height:18px}',
'.btn[disabled]{opacity:.6;cursor:wait;transform:none}',
'.lnk{display:inline-flex;align-items:center;gap:8px;font:500 15px/1.3 Poppins,sans-serif;text-decoration:none;padding:6px 0;border-bottom:1.5px solid #dfae58;background:none;border-top:0;border-left:0;border-right:0}',
'.i{width:22px;height:22px;flex:none}',
'@media(max-width:640px){.wrap{padding:0 16px}.lead{font-size:15.5px}.btn{width:100%;min-height:54px}}'
].join("");

var PAGE_CSS=[
/* hero */
'.hero{padding:72px 0 80px;border-radius:0 0 10px 10px}',
'.hero .wrap{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:56px;align-items:center}',
'.hero .cta{display:flex;flex-wrap:wrap;align-items:center;gap:14px 26px;margin:30px 0 26px}',
'.hero .lnk{color:#f6efe9}',
'.chips{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}',
'.chips li{display:flex;align-items:center;gap:7px;padding:8px 14px;border-radius:10px;background:rgba(246,239,233,.1);border:1px solid rgba(223,174,88,.35);font:400 14px/1.2 Poppins,sans-serif;color:#f6efe9}',
'.chips .i{width:16px;height:16px;color:#dfae58}',
'.heroimg{position:relative;margin:0;border-radius:10px;background:#fff;padding:12px;box-shadow:0 40px 80px -40px rgba(0,0,0,.7);max-width:520px;width:100%;justify-self:center}','.heroimg img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px}','.heroimg figcaption{position:absolute;left:24px;right:24px;bottom:24px;display:grid;gap:2px;padding:14px 18px;border-radius:10px;background:rgba(43,41,22,.78);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#f6efe9}','.heroimg figcaption b{font:600 15px/1.2 Poppins,sans-serif;color:#f3d48b}','.heroimg figcaption span{font:300 14px/1.4 Poppins,sans-serif}',
/* sections */
'.sec{padding:84px 0}',
'.sec-h{text-align:center;max-width:720px;margin:0 auto 44px}',
'.sec-h .lead{margin:0 auto}',
/* itens */
'.items{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:16px}',
'.it{background:#fff;border:1px solid #e8ddd0;border-radius:10px;padding:12px 12px 20px;text-align:center;box-shadow:0 18px 40px -30px rgba(43,41,22,.45)}',
'.it .ph{aspect-ratio:1/1;border-radius:10px;overflow:hidden;background:#f6efe9;display:grid;place-items:center;margin-bottom:14px}',
'.it .ph img{width:100%;height:100%;object-fit:cover}',
'.it .ph .i{width:52px;height:52px;color:#a65a14;stroke-width:1.2}',
'.it .ph.sg{background:radial-gradient(100% 100% at 30% 20%,#eef0df,#e8e9d6)}',
'.it .ph.gd{background:radial-gradient(100% 100% at 30% 20%,#f9ecd2,#f1dcb1)}',
'.it .ph.pc{background:radial-gradient(100% 100% at 30% 20%,#fbe9da,#f3d6bd)}',
'.it b{display:block;font:600 15.5px/1.3 Poppins,sans-serif;margin:0 0 6px}',
'.it span{display:block;font:300 14px/1.5 Poppins,sans-serif;color:#6f6656}',
'.val{margin:28px auto 0;text-align:center;font:400 14.5px/1.5 Poppins,sans-serif;color:#4a4636;max-width:640px}',
'.val strong{color:#a65a14;font-weight:600}',
/* passos */
'.steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;counter-reset:s}',
'.st{position:relative;display:grid;grid-template-columns:38px minmax(0,1fr);column-gap:14px;row-gap:3px;align-items:start;align-content:start;padding:18px 20px;border-radius:10px;background:rgba(246,239,233,.07);border:1px solid rgba(223,174,88,.28)}','.st .n{grid-row:span 2;margin:0!important;width:38px!important;height:38px!important;font-size:15px!important}','.st b{margin:2px 0 0!important;font-size:16px!important}','.st span:not(.n){font-size:14px!important;line-height:1.5!important}','.how{padding-top:40px!important;padding-bottom:40px!important}','.how .sec-h{margin-bottom:22px!important}','.how .h{font-size:clamp(22px,2.6vw,30px)!important;line-height:1.2!important}','.how .steps{gap:12px}','#montar.sec{padding-top:44px!important}','#montar .sec-h{margin-bottom:24px!important}','#montar .sec-h .h{font-size:clamp(24px,3vw,34px)!important;line-height:1.18!important}','#montar .sec-h .lead{font-size:15px!important;margin-top:10px!important}','.stp-h{display:block!important}','.stp-h .k{display:block!important;margin:0 0 8px!important}','@media(max-width:900px){.how{padding-top:28px!important;padding-bottom:28px!important}.how .steps{grid-template-columns:minmax(0,1fr)!important;gap:8px!important}.how .st{padding:12px 14px;grid-template-columns:32px minmax(0,1fr);column-gap:12px}.how .st .n{width:32px!important;height:32px!important;font-size:14px!important}.how .st b{font-size:15px!important}.how .st span:not(.n){font-size:14px!important}.how .sec-h{margin-bottom:16px!important}}',
'.st .n{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#dfae58;color:#0b0a08;font:700 16px/1 Poppins,sans-serif;margin-bottom:16px}',
'.st b{display:block;font:600 18px/1.3 Poppins,sans-serif;margin:0 0 8px;color:#f6efe9}',
'.st span{display:block;font:300 14.5px/1.55 Poppins,sans-serif;color:rgba(246,239,233,.82)}',
/* montador */
'.bld{display:grid;grid-template-columns:minmax(0,1fr) 350px;gap:28px;align-items:start}','#montar .wrap{max-width:1260px}',
'.stp{background:#fff;border:1px solid #e8ddd0;border-radius:10px;padding:26px;margin-bottom:18px;box-shadow:0 18px 40px -32px rgba(43,41,22,.45)}',
'.stp-h{display:flex;align-items:baseline;gap:12px;margin:0 0 4px}',
'.stp-h .k{font:600 14px/1 Poppins,sans-serif;letter-spacing:.14em;color:#a65a14;text-transform:uppercase}',
'.stp-h h3{font:700 20px/1.3 Poppins,sans-serif;margin:0}',
'.stp p.sub{font:300 14px/1.5 Poppins,sans-serif;color:#6f6656;margin:0 0 18px}',
'.opts{display:grid;gap:12px}',
'.o4{grid-template-columns:repeat(4,minmax(0,1fr))}',
'.o3{grid-template-columns:repeat(3,minmax(0,1fr))}','.o5{display:flex;flex-wrap:wrap}','.o5 .op{flex:1 1 190px}','.op b{overflow-wrap:normal;hyphens:none}','.note[hidden]{display:none}','.tab{display:none;width:100%;align-items:center;gap:14px;text-align:left;background:none;border:0;padding:4px 2px;color:#2b2916}','.tab[disabled]{cursor:default}','.tab .tn{display:grid;place-items:center;flex:none;width:36px;height:36px;border-radius:50%;background:#f1e6d6;color:#a65a14;font:700 14px/1 Poppins,sans-serif}','.tab .tn .i{width:16px;height:16px;stroke-width:2.2}','.tab .tt{display:grid;gap:1px;min-width:0}','.tab .tt small{font:600 14px/1.2 Poppins,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#a65a14}','.tab .tt b{font:600 16px/1.25 Poppins,sans-serif}','.tab .ta{margin-left:auto;min-width:0;font:400 14px/1.3 Poppins,sans-serif;color:#4a4636;text-align:right;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}','.tab .tc{flex:none;font:500 14px/1.2 Poppins,sans-serif;color:#2b2916;border-bottom:1.5px solid #dfae58;padding-bottom:2px}','.tab .tc:empty{display:none}','.stp[data-st="done"],.stp[data-st="locked"]{padding:14px 18px;margin-bottom:12px}','.stp[data-st="done"]>*:not(.tab),.stp[data-st="locked"]>*:not(.tab){display:none}','.stp[data-st="done"] .tab,.stp[data-st="locked"] .tab{display:flex}','.stp[data-st="done"] .tab .tn{background:#565229;color:#f6efe9}','.stp[data-st="locked"]{opacity:.62;box-shadow:none;background:#fffaf5}','.stp[data-st="done"]:hover{border-color:#dfae58}','.stp[data-st="open"]{animation:cmlIn .35s ease}','@keyframes cmlIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}','.pv span{font:500 14px/1.25 Poppins,sans-serif;color:#f6efe9;text-align:center;opacity:.9}',
'.op{position:relative;display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;text-align:left;background:#fffaf5;border:1.5px solid #e8ddd0;border-radius:10px;padding:16px;transition:border-color .2s,box-shadow .2s,transform .2s;min-width:0}',
'.op:hover{border-color:#dfae58;transform:translateY(-1px)}',
'.op[aria-pressed="true"]{border-color:#565229;background:#fff;box-shadow:0 0 0 3px rgba(223,174,88,.35)}',
'.op .ok{position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:#565229;color:#f6efe9;display:none;place-items:center}',
'.op .ok .i{width:14px;height:14px;stroke-width:2.2}',
'.op[aria-pressed="true"] .ok{display:grid}',
'.op .ic{display:grid;place-items:center;width:44px;height:44px;border-radius:10px;background:#f1e6d6;color:#a65a14;margin-bottom:12px}',
'.op b{display:block;font:600 16px/1.25 Poppins,sans-serif;margin:0 0 2px}',
'.op small{display:block;font:500 14px/1.3 Poppins,sans-serif;color:#a65a14;letter-spacing:.04em;margin-bottom:8px}',
'.op span{display:block;font:300 14px/1.5 Poppins,sans-serif;color:#6f6656}',
'.op .th{aspect-ratio:4/3;border-radius:10px;overflow:hidden;margin:0 0 12px;background:#f6efe9}',
'.op .th img{width:100%;height:100%;object-fit:cover}',
'.pcs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:stretch}',
'.pc{position:relative;display:flex;flex-direction:column;background:#fff;border:1px solid #e8ddd0;border-radius:10px;padding:26px 24px 24px;box-shadow:0 18px 40px -30px rgba(43,41,22,.45)}',
'.pc.top{border:1.5px solid #dfae58}',
'.pc .bd{position:absolute;top:-13px;left:24px;background:#dfae58;color:#0b0a08;border-radius:8px;padding:5px 12px;font:600 13px/1.2 Poppins,sans-serif;letter-spacing:.08em;text-transform:uppercase}',
'.pc .pn{font:500 14px/1.3 Poppins,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#6f6656;margin:0 0 6px}',
'.pc .pr{font:700 32px/1.1 Poppins,sans-serif;color:#2b2916;margin:0;white-space:nowrap}',
'.pc .pr i{font:400 16px/1 Poppins,sans-serif;font-style:normal;color:#6f6656;margin-left:4px}',
'.pc .ps{font:400 15px/1.4 Poppins,sans-serif;color:#a65a14;margin:6px 0 18px;white-space:nowrap}',
'.pc ul{list-style:none;margin:0 0 22px;padding:0;flex:1}',
'.pc li{display:flex;gap:10px;align-items:flex-start;padding:10px 0;border-top:1px solid #efe6db;font:300 15px/1.45 Poppins,sans-serif;color:#4a4636}',
'.pc li .i{width:18px;height:18px;color:#565229;margin-top:2px}',
'.pc li.x{font-weight:500;color:#2b2916}',
'.pc li.x .i{color:#0b0a08;background:#dfae58;border-radius:6px;padding:2px}',
'.btn.b2{background:#fffaf5;border:1px solid #d9c9b5;box-shadow:none}',
'.btn.b2:hover{background:#f6efe9}',
'@media (max-width:900px){.pcs{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;margin:0 -32px;padding:16px 32px 6px;scrollbar-width:none}.pcs::-webkit-scrollbar{display:none}.pc{flex:0 0 min(86%,360px);scroll-snap-align:center;padding:24px 20px 20px}}',
'@media (max-width:640px){.pcs{margin:0 -16px;padding:16px 16px 6px}}',
'.note{display:flex;gap:10px;align-items:flex-start;margin:14px 0 0;padding:12px 14px;border-radius:10px;background:#e8e9d6;font:300 14px/1.5 Poppins,sans-serif;color:#3f3d24}',
'.note .i{width:18px;height:18px;color:#565229;margin-top:1px}',
'.note a{font-weight:500}',
'.off{opacity:.45;pointer-events:none;filter:grayscale(.4)}',
/* resumo */
'.sum{position:sticky;top:100px;border-radius:10px;padding:22px 22px 20px;color:#f6efe9}',
'.sum .eb{margin-bottom:8px}',
'.sum h3{font:700 20px/1.25 Poppins,sans-serif;margin:0 0 14px}',
'.sum h3 em{font-style:italic;font-weight:300;color:#f3d48b}',
'.pk{margin:4px 0 16px}',
'.pkh{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 0 8px}',
'.pkh b{font:600 14px/1.3 Poppins,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#dfae58}',
'.pkh span{font:300 14px/1.3 Poppins,sans-serif;color:rgba(246,239,233,.7)}',
'.seg{display:grid;gap:8px}',
'.seg button{position:relative;display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:rgba(246,239,233,.06);border:1.5px solid rgba(246,239,233,.22);border-radius:10px;padding:12px 14px;color:#f6efe9;transition:border-color .2s,background .2s,transform .2s}',
'.seg button:hover{border-color:rgba(223,174,88,.7);background:rgba(246,239,233,.1)}',
'.seg .rd{display:grid;place-items:center;flex:none;width:22px;height:22px;border-radius:50%;border:1.5px solid rgba(246,239,233,.55)}',
'.seg .rd .i{width:13px;height:13px;stroke-width:2.6}',
'.seg .pt{display:grid;gap:2px;min-width:0;flex:1}',
'.seg .pt b{display:flex;align-items:center;flex-wrap:wrap;gap:6px;font:600 15px/1.25 Poppins,sans-serif}',
'.seg .pt small{font:300 14px/1.35 Poppins,sans-serif;color:rgba(246,239,233,.75)}',
'.seg .pt i{font:600 14px/1.4 Poppins,sans-serif;font-style:normal;letter-spacing:.06em;text-transform:uppercase;background:#dfae58;color:#0b0a08;border-radius:10px;padding:2px 8px}',
'.seg .pp{display:grid;justify-items:end;gap:1px;flex:none;text-align:right}',
'.seg .pp b{font:700 16px/1.1 Poppins,sans-serif;white-space:nowrap}',
'.seg .pp small{font:300 14px/1.2 Poppins,sans-serif;color:rgba(246,239,233,.7)}',
'.seg button[aria-checked="true"]{background:#f6efe9;border-color:#dfae58;color:#2b2916;box-shadow:0 0 0 3px rgba(223,174,88,.28)}',
'.seg button[aria-checked="true"] .rd{background:#dfae58;border-color:#dfae58;color:#0b0a08}',
'.seg button[aria-checked="true"] .pt small,.seg button[aria-checked="true"] .pp small{color:#6f6656}',
'.seg button[aria-checked="true"] .pp b{color:#a65a14}',
'.pv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 16px}',
'.pv div{aspect-ratio:4/3;border-radius:10px;overflow:hidden;background:rgba(246,239,233,.08);border:1px solid rgba(223,174,88,.35);padding:8px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px}',
'.pv .i{width:30px;height:30px;color:#dfae58;stroke-width:1.3;flex:none}',
'.sl{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:7px}',
'.sl li{display:flex;justify-content:space-between;gap:12px;font:300 14px/1.4 Poppins,sans-serif;color:rgba(246,239,233,.85);border-bottom:1px solid rgba(223,174,88,.22);padding-bottom:7px}',
'.sl li b{font-weight:500;color:#f6efe9;text-align:right}',
'.tot{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:0 0 6px}',
'.tot span{font:300 14px/1.3 Poppins,sans-serif;color:rgba(246,239,233,.8)}',
'.tot strong{font:700 30px/1 Poppins,sans-serif;color:#f6efe9}',
'.tot strong i{font:400 14px/1 Poppins,sans-serif;font-style:normal;color:rgba(246,239,233,.75);margin-left:3px}',
'.sv{font:400 14px/1.45 Poppins,sans-serif;color:#f3d48b;margin:0 0 14px;min-height:19px}',
'.sum .btn{width:100%}',
'.fine{font:300 14px/1.5 Poppins,sans-serif;color:rgba(246,239,233,.7);margin:12px 0 0;text-align:center}',
'.err{font:400 14px/1.45 Poppins,sans-serif;color:#ffd9b0;margin:10px 0 0;text-align:center}',
/* caderno */
'.cad{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:48px;align-items:center}',
'.cad-card{background:#fff;border-radius:10px;padding:12px;box-shadow:0 30px 60px -36px rgba(43,41,22,.55);transform:rotate(-1.5deg)}',
'.cad-in{border:1.5px solid #dfae58;border-radius:10px;padding:30px 28px}',
'.cad-in .eb{margin-bottom:6px}',
'.cad-in h4{font:700 24px/1.2 Poppins,sans-serif;margin:0 0 18px}',
'.cad-in h4 em{font-weight:300;font-style:italic;color:#a65a14}',
'.cad-in ol{margin:0;padding:0;list-style:none;display:grid;gap:12px}',
'.cad-in li{display:flex;gap:12px;font:300 14.5px/1.5 Poppins,sans-serif;color:#4a4636}',
'.cad-in li b{display:grid;place-items:center;flex:none;width:28px;height:28px;border-radius:50%;background:#f1e6d6;color:#a65a14;font:600 14px/1 Poppins,sans-serif}',
'.bl{list-style:none;margin:24px 0 0;padding:0;display:grid;gap:14px}',
'.bl li{display:flex;gap:14px;align-items:flex-start;font:300 15px/1.55 Poppins,sans-serif;color:#4a4636}',
'.bl li .ic{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:10px;background:#fff;border:1px solid #e8ddd0;color:#a65a14}',
'.bl li b{display:block;font-weight:600;color:#2b2916}',
/* familia */
'.fam{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:8px}',
'.fm{border-radius:10px;padding:24px 20px;background:rgba(246,239,233,.07);border:1px solid rgba(223,174,88,.28);text-align:center}',
'.fm strong{display:block;font:700 30px/1.1 Poppins,sans-serif;color:#f3d48b;margin-bottom:6px}',
'.fm span{display:block;font:300 14px/1.5 Poppins,sans-serif;color:rgba(246,239,233,.82)}',
'.fam-lk{text-align:center;margin-top:26px}',
'.fam-lk .lnk{color:#f6efe9}',
/* faq */
'.faq{max-width:820px;margin:0 auto;display:grid;gap:12px}',
'.q{background:#fff;border:1px solid #e8ddd0;border-radius:10px;overflow:hidden}',
'.q button{width:100%;display:flex;justify-content:space-between;align-items:center;gap:16px;text-align:left;background:none;border:0;padding:20px 22px;font:600 15.5px/1.4 Poppins,sans-serif;color:#2b2916}',
'.q button .pm{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;border:1.5px solid #dfae58;color:#a65a14;font:400 20px/1 Poppins,sans-serif;transition:transform .25s}',
'.q[data-open="1"] button .pm{transform:rotate(45deg)}',
'.q .a{display:none;padding:0 22px 20px;font:300 14.5px/1.6 Poppins,sans-serif;color:#4a4636}',
'.q[data-open="1"] .a{display:block}',
'.q .a p{margin:0 0 8px}',
/* final */
'.fin{border-radius:10px 10px 0 0;padding:72px 0;text-align:center}',
'.fin .h{margin-bottom:12px}',
'.fin .lead{margin:0 auto 28px}',
/* revelar ao rolar */
'.rv{opacity:0;transform:translateY(18px);transition:opacity .7s ease,transform .7s ease}',
'.rv.in{opacity:1;transform:none}',
'@media (prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}}',
/* responsivo */
'@media(max-width:1000px){.items{grid-template-columns:repeat(3,minmax(0,1fr))}.bld{grid-template-columns:minmax(0,1fr)}.sum{position:relative;top:auto}.o4{grid-template-columns:repeat(2,minmax(0,1fr))}.fam{grid-template-columns:repeat(2,minmax(0,1fr))}}',
'@media(max-width:860px){.hero .wrap{grid-template-columns:minmax(0,1fr);gap:36px}.heroimg{max-width:440px}.cad{grid-template-columns:minmax(0,1fr);gap:32px}.steps{grid-template-columns:minmax(0,1fr)}}',
'@media(max-width:640px){.hero{padding:40px 0 48px;border-radius:0 0 10px 10px}.hero .cta{flex-direction:column;align-items:stretch;gap:14px;margin:24px 0 20px}.hero .lnk{align-self:center}.sec{padding:56px 0}.sec-h{margin-bottom:28px}.items{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.it{padding:8px 8px 14px;border-radius:10px}.it b{font-size:14px}.it span{font-size:14px}.it:last-child{grid-column:1/-1}.it:last-child .ph{aspect-ratio:2.2/1}.stp{padding:18px 14px;border-radius:10px}.o3{grid-template-columns:minmax(0,1fr)}.o4{gap:10px}.o5{gap:8px}.o5 .op{flex:1 1 100%;display:grid;grid-template-columns:38px minmax(0,1fr);column-gap:12px;align-items:center;padding:12px 40px 12px 12px}.o5 .op .ic{margin:0;grid-row:span 2;width:38px;height:38px}.o5 .op b{grid-column:2}.o5 .op span:not(.ic):not(.ok){grid-column:2}.o5 .op .ok{top:50%;transform:translateY(-50%)}.stp-h{flex-direction:column;align-items:flex-start;gap:6px}.tab{gap:10px;flex-wrap:wrap}.tab .ta{flex:1 1 100%;order:3;text-align:left;margin:0 0 0 46px;white-space:normal}.tab .tc{margin-left:auto}.stp[data-st="done"],.stp[data-st="locked"]{padding:12px 14px}.op{padding:14px 12px}.op .ic{width:38px;height:38px;margin-bottom:10px}.op span{font-size:14px}.snk .op{display:grid;grid-template-columns:38px minmax(0,1fr);column-gap:12px;row-gap:2px;align-items:center;padding:12px 40px 12px 12px}.snk .op .ic{margin:0;grid-row:span 2;width:38px;height:38px}.snk .op b,.snk .op span:not(.ic):not(.ok){grid-column:2}.snk .op .ok{top:50%;transform:translateY(-50%)}.snk .op .th{margin:0;aspect-ratio:1/1}.sum{padding:22px 18px;border-radius:10px}.cad-in{padding:22px 18px}.cad-card{transform:none}.fam{gap:10px}.fm{padding:18px 12px}.fm strong{font-size:24px}.q button{padding:16px 16px;font-size:15px}.q .a{padding:0 16px 16px}.fin{padding:52px 0;border-radius:10px 10px 0 0}.heroimg{padding:8px;border-radius:10px}.heroimg img{border-radius:10px}.heroimg figcaption{left:16px;right:16px;bottom:16px;padding:12px 14px}}'
].join("");

function heroHTML(){
 return '<section class="hero tex olive" id="topo"><div class="wrap">'
 +'<div><div class="brand">'+mark(46)+'</div><p class="eb">Assinatura de chás e snacks artesanais</p>'
 +'<h1 class="h">Todo mês, um ritual <em>escolhido para você.</em></h1>'
 +'<p class="lead">Você conta o seu paladar, o seu momento e o que prefere. A gente escolhe e monta a caixa Chefinha: chá misto artesanal, infusão natural, snack feito na nossa produção, brinde surpresa e um conteúdo exclusivo.</p>'
 +'<div class="cta"><button class="btn" data-go="montar">Montar meu clube '+ico("arrow")+'</button><button class="lnk" data-go="presente">Quero dar de presente</button></div>'
 +'<ul class="chips"><li>'+ico("truck")+'Frete grátis</li><li>'+ico("pause")+'Mensal sem fidelidade</li><li>'+ico("heart")+'Feito à mão em SC</li></ul></div>'
 +'<figure class="heroimg"><img src="'+im(P.caixa,1024)+'" alt="Caixa Chefinha em madeira com o logo chefmaisleve" loading="eager"><figcaption><b>Caixa Chefinha</b><span>chá misto, infusão, snack, brinde e Caderno do Ritual</span></figcaption></figure>'
 +'</div></section>';
}
function itemsHTML(){
 var it=[
  [ico("blend"),"sg","1 chá misto artesanal","Pacote de 40g, rende até 20 xícaras."],
  [ico("bag"),"pc","1 infusão natural","Trouxinha aromática ou infusão na tangerina."],
  [ico("orange"),"gd","1 snack artesanal","Frutas desidratadas em casa, laranjinhas ou granola."],
  [ico("gift"),"pc","1 brinde surpresa","Um mimo diferente a cada caixa."],
  [ico("book"),"sg","Caderno do Ritual","Preparo, harmonização e uma receita do mês."]
 ];
 return '<section class="sec tex paper" id="caixa"><div class="wrap">'
 +'<div class="sec-h rv"><p class="eb">O que vem na caixa Chefinha</p><h2 class="h">Cinco motivos para <em>esperar o carteiro.</em></h2><p class="lead">Tudo chega na caixa de madeira Chefinha, com itens feitos em pequenos lotes, ingredientes naturais e sem aditivos. A composição muda todo mês, sempre pensada para o seu paladar e o seu momento.</p></div>'
 +'<div class="items">'+it.map(function(x){return'<div class="it rv"><div class="ph '+x[1]+'">'+x[0]+'</div><b>'+x[2]+'</b><span>'+x[3]+'</span></div>'}).join("")+'</div>'
 +'<p class="val rv">Pelos preços de tabela da loja, os itens da caixa e a caixa de madeira somam <strong>mais de R$ 200</strong>, fora o brinde e o frete. No Clube, cada caixa sai a partir de <strong>R$ 129,90</strong>.</p>'
 +'</div></section>';
}
function plansHTML(){
 var K=[["anual","Melhor preço",PLANS.anual.per,"/caixa",brl(PLANS.anual.price)+" em até 5x sem juros","Assinar o anual"],["mensal","",PLANS.mensal.price,"/mês","Sem fidelidade","Assinar o mensal"],["presente","Para presentear",PLANS.presente.per,"/caixa",brl(PLANS.presente.price)+" em até 5x sem juros","Dar de presente"]];
 return '<section class="sec tex paper" id="planos"><div class="wrap"><div class="sec-h rv"><p class="eb">Planos</p><h2 class="h">O que vem em <em>cada plano.</em></h2><p class="lead">Toda caixa traz os mesmos itens. Muda o número de caixas, o preço e os extras marcados em dourado.</p></div>'
 +'<div class="pcs">'+K.map(function(k){var p=PLANS[k[0]];return'<article class="pc rv'+(k[0]==="anual"?" top":"")+'">'+(k[1]?'<span class="bd">'+k[1]+'</span>':'')+'<p class="pn">'+(k[0]==="presente"?"Presente 3 meses":p.name)+'</p><p class="pr">'+brl(k[2])+'<i>'+k[3]+'</i></p><p class="ps">'+k[4]+'</p><ul>'+p.L.map(function(l){return'<li'+(l[1]?' class="x"':'')+'>'+ico("check")+'<span>'+l[0]+'</span></li>'}).join("")+'</ul><button type="button" class="btn'+(k[0]==="anual"?"":" b2")+'" data-plano="'+k[0]+'" data-pick>'+k[5]+'</button></article>'}).join("")+'</div></div></section>';
}
function stepsHTML(){
 var s=[["Conte sobre você","Em três passos: o seu paladar, o seu momento de vida e se prefere snack doce ou salgado."],["A gente escolhe e monta","A Cris e a nossa curadoria escolhem os itens do mês para o seu perfil. A primeira caixa sai em até 3 dias úteis."],["Abra e viva o ritual","Siga o Caderno do Ritual e descubra uma combinação nova de chá e snack todo mês, com frete grátis."]];
 return '<section class="sec tex olive how"><div class="wrap"><div class="sec-h rv"><p class="eb">Como funciona</p><h2 class="h">Simples assim, <em>todo mês.</em></h2></div>'
 +'<div class="steps">'+s.map(function(x,i){return'<div class="st rv"><span class="n">'+(i+1)+'</span><b>'+x[0]+'</b><span>'+x[1]+'</span></div>'}).join("")+'</div></div></section>';
}
function builderHTML(){
 return '<section class="sec tex paper" id="montar"><div class="wrap">'
 +'<div class="sec-h rv"><p class="eb">Monte o seu clube</p><h2 class="h">Conte sobre você. <em>A gente cuida do resto.</em></h2><p class="lead">A graça do Clube é receber a nossa indicação. Você só diz como é, a curadoria escolhe cada item da sua caixa.</p></div>'
 +'<div class="bld"><div>'
 +'<div class="stp" id="s-pal"><button type="button" class="tab" data-step="pal"></button><div class="stp-h"><span class="k">Passo 1 de 3</span><h3>Qual é o seu paladar?</h3></div><p class="sub">O sabor que mais combina com a sua xícara.</p><div class="opts o5" data-g="pal"></div></div>'
 +'<div class="stp" id="s-mom"><button type="button" class="tab" data-step="mom"></button><div class="stp-h"><span class="k">Passo 2 de 3</span><h3>Qual é o seu momento?</h3></div><p class="sub">Assim escolhemos o estilo do chá e da infusão.</p><div class="opts o5" data-g="mom"></div></div>'
 +'<div class="stp snk" id="s-snk"><button type="button" class="tab" data-step="snk"></button><div class="stp-h"><span class="k">Passo 3 de 3</span><h3>E o snack?</h3></div><p class="sub">Feito na nossa produção, sem conservantes.</p><div class="opts o3" data-g="snk"></div><p class="note" id="n-fase" hidden>'+ico("heart")+'<span>Para gestação, amamentação ou maturidade, usamos os chás mistos pensados para cada fase. Depois da compra, <a href="https://wa.me/554791571974" target="_blank" rel="noopener">conte no WhatsApp</a> qual é a sua fase.</span></p><p class="note">'+ico("heart")+'<span>Tem alguma restrição alimentar? <a href="https://wa.me/554791571974" target="_blank" rel="noopener">Avise a gente no WhatsApp</a> antes da primeira caixa.</span></p></div>'
 +'</div><aside class="sum tex olive" id="resumo" aria-live="polite"></aside></div>'
 +'</div></section>';
}
function cadHTML(){
 return '<section class="sec tex sage" id="caderno"><div class="wrap cad">'
 +'<div class="cad-card rv"><div class="cad-in"><p class="eb">Bônus de conhecimento</p><h4>Caderno do Ritual <em>do mês</em></h4><ol>'
 +'<li><b>1</b><span>Como preparar cada item: temperatura da água, tempo e rendimento.</span></li>'
 +'<li><b>2</b><span>A harmonização do mês: qual snack combina com qual chá, e em que momento do dia.</span></li>'
 +'<li><b>3</b><span>Uma receita simples usando os itens da caixa.</span></li>'
 +'<li><b>4</b><span>A história de um ingrediente, contada pela Cris, direto da nossa produção.</span></li></ol></div></div>'
 +'<div class="rv"><p class="eb">Mais do que uma caixa</p><h2 class="h">Assinante aprende, prova <em>e chega primeiro.</em></h2><p class="lead">O Clube é o jeito mais gostoso de criar o hábito da pausa. E quem assina tem vantagens que não aparecem na loja.</p>'
 +'<ul class="bl"><li><span class="ic">'+ico("spark")+'</span><span><b>Lançamentos em primeira mão</b>Chás mistos novos e edições da estação chegam antes para quem é do Clube.</span></li>'
 +'<li><span class="ic">'+ico("gift")+'</span><span><b>Brinde surpresa todo mês</b>Um mimo diferente em cada caixa, que você não encontra à venda.</span></li>'
 +'<li><span class="ic">'+ico("cup")+'</span><span><b>Ritual do seu jeito</b>Mudou de fase ou de gosto? Troque o paladar, o momento ou o snack quando quiser.</span></li></ul></div>'
 +'</div></section>';
}
function famHTML(){
 return '<section class="sec tex olive"><div class="wrap"><div class="sec-h rv"><p class="eb">Quem monta a sua caixa</p><h2 class="h">Uma produção de família, <em>em Santa Catarina.</em></h2><p class="lead">A Chef nasceu com a Cris, técnica em Nutrição e Dietética, e cresceu com o filho, Thierry. As frutas são desidratadas em casa, a partir da fruta fresca, e cada caixa é montada à mão.</p></div>'
 +'<div class="fam"><div class="fm rv"><strong>5,0</strong><span>nota das avaliações no Google</span></div><div class="fm rv"><strong>+2.700</strong><span>pedidos entregues fora do site</span></div><div class="fm rv"><strong>6</strong><span>países por onde nossos produtos já viajaram</span></div><div class="fm rv"><strong>13h</strong><span>de desidratação lenta, em média, na Laranja Chocoleve</span></div></div>'
 +'<div class="fam-lk rv"><a class="lnk" href="https://search.google.com/local/reviews?placeid=ChIJ5x1cbZDR2JQRx7Ggp9fGpIE" target="_blank" rel="noopener">Ver as avaliações no Google</a></div></div></section>';
}
var FAQ=[
 ["Quando sou cobrado no plano mensal?","A primeira cobrança acontece no dia da assinatura e a primeira caixa sai em até 3 dias úteis. Depois, a cobrança é automática no cartão de crédito a cada 30 dias, e cada cobrança gera o envio da caixa seguinte."],
 ["Posso pausar ou cancelar?","No plano mensal não existe fidelidade nem multa: você pausa ou cancela quando quiser, pela sua conta na loja ou pelo nosso WhatsApp. O cancelamento vale para as próximas cobranças."],
 ["Como funciona o plano anual?","Você paga as 12 caixas de uma vez, em até 5x sem juros no cartão, e garante o menor preço por caixa, o Infusor Inox de boas-vindas e o preço congelado por 12 meses. As caixas saem uma por mês."],
 ["E se eu precisar interromper o plano anual?","Fale com a gente pelo WhatsApp. Devolvemos o valor proporcional das caixas que ainda não foram enviadas."],
 ["Eu escolho os produtos da caixa?","Não, e essa é a graça. Você conta o seu paladar, o seu momento e se prefere snack doce ou salgado, e a nossa curadoria escolhe os itens de cada mês. Mudou de fase ou de gosto? Avise no WhatsApp até 5 dias antes da próxima caixa."],
 ["O frete é grátis para todo o Brasil?","Sim, em todos os planos o frete da caixa é por nossa conta, para qualquer endereço do Brasil."],
 ["Como funciona o presente de 3 meses?","Você paga tudo agora e coloca o endereço de quem vai receber na entrega. Escreva a sua mensagem no campo de observações do pedido: ela vai num cartão na primeira caixa. Quem recebe não paga nada."],
 ["Tenho restrição alimentar. Posso assinar?","Antes de assinar, chame a gente no WhatsApp e conte a sua restrição. Todos os nossos produtos trazem a lista completa de ingredientes, e montamos a caixa com o que for seguro para você."]
];
function faqHTML(){
 return '<section class="sec tex paper" id="duvidas"><div class="wrap"><div class="sec-h rv"><p class="eb">Dúvidas frequentes</p><h2 class="h">Tudo sobre o <em>Clube Chef.</em></h2></div>'
 +'<div class="faq">'+FAQ.map(function(q,i){return'<div class="q rv" data-open="'+(i===0?1:0)+'"><button type="button" aria-expanded="'+(i===0)+'">'+esc(q[0])+'<span class="pm" aria-hidden="true">+</span></button><div class="a"><p>'+esc(q[1])+'</p></div></div>'}).join("")+'</div></div></section>';
}
function finHTML(){
 return '<section class="fin tex olive"><div class="wrap"><p class="eb brand">'+mark(30)+'</p><h2 class="h">Seu primeiro ritual sai <em>em até 3 dias úteis.</em></h2><p class="lead">Conte seu paladar, seu momento e o snack que prefere. O resto é com a gente.</p><button class="btn" data-go="montar">Montar meu clube '+ico("arrow")+'</button></div></section>';
}

/* ---------- estado do montador ---------- */
var S={plano:"anual",pal:null,mom:null,snk:null,open:"pal",busy:false,err:""};
var STEPS=[["pal","Paladar",PAL],["mom","Momento",MOM],["snk","Snack",SNK]];
var SR=null;
function optHTML(g,x,sel){return'<button type="button" class="op" data-'+g+'="'+esc(x.id)+'" aria-pressed="'+(sel===x.id)+'"><span class="ok">'+ico("check")+'</span>'+(x.img?'<div class="th"><img src="'+im(x.img,480)+'" alt="" loading="lazy"></div><div>':'<span class="ic">'+ico(x.ic)+'</span>')+'<b>'+esc(x.t)+'</b><span>'+esc(x.d)+'</span>'+(x.img?'</div>':'')+'</button>'}
function renderOpts(){
 var r=SR;
 r.querySelector('[data-g="pal"]').innerHTML=PAL.map(function(x){return optHTML("pal",x,S.pal)}).join("");
 r.querySelector('[data-g="mom"]').innerHTML=MOM.map(function(x){return optHTML("mom",x,S.mom)}).join("");
 r.querySelector('[data-g="snk"]').innerHTML=SNK.map(function(x){return optHTML("snk",x,S.snk)}).join("");
 var nf=r.getElementById("n-fase");if(nf)nf.hidden=S.mom!=="Fase especial";
 STEPS.forEach(function(st,i){var k=st[0],box=r.getElementById("s-"+k),v=S[k],prevOk=i===0||!!S[STEPS[i-1][0]];
  var state=S.open===k?"open":v?"done":"locked";box.setAttribute("data-st",state);
  var tab=box.querySelector(".tab");tab.disabled=state==="locked"&&!prevOk;
  tab.innerHTML='<span class="tn">'+(v?ico("check"):(i+1))+'</span><span class="tt"><small>Passo '+(i+1)+' de 3</small><b>'+st[1]+'</b></span><span class="ta">'+(v?esc(label(st[2],v)):"")+'</span><span class="tc">'+(v?"Alterar":state==="locked"&&!prevOk?"":"Responder")+'</span>';
 });
 renderSum();
}
function ready(){return S.plano==="presente"||(S.pal&&S.mom&&S.snk)}
function label(list,id){for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i].t;return"a definir"}
function renderSum(){
 var p=PLANS[S.plano],gift=S.plano==="presente";
 var snIc=S.snk?SNK[SI[S.snk]].ic:"orange";
 var SUBS={mensal:"Sem fidelidade · cobrança a cada 30 dias",anual:"12 caixas · pagamento único em até 5x",presente:"3 caixas para quem você escolher"};
 var seg='<div class="pk"><div class="seg" role="radiogroup" aria-label="Escolha seu plano">'+["mensal","anual","presente"].map(function(k){var q=PLANS[k],on=S.plano===k;return'<button type="button" role="radio" data-plano="'+k+'" aria-checked="'+on+'"><span class="rd">'+(on?ico("check"):"")+'</span><span class="pt"><b>'+(k==="presente"?"Presente 3 meses":k==="anual"?"Anual":"Mensal")+(k==="anual"?'<i>melhor preço</i>':'')+'</b><small>'+SUBS[k]+'</small></span><span class="pp"><b>'+(k==="anual"?brl(q.per):k==="mensal"?brl(q.price):brl(q.price))+'</b><small>'+(k==="presente"?"total":k==="anual"?"por caixa":"por mês")+'</small></span></button>'}).join("")+'</div></div>';
 var h='<p class="eb">Sua caixa Chefinha</p><h3>Escolha seu <em>plano</em></h3>'
 +seg
 +'<ul class="sl">'
 +(gift?'<li>Curadoria<b>Escolhida pela Chef</b></li><li>Cartão<b>Com a sua mensagem</b></li>':'<li>Paladar<b>'+esc(S.pal?label(PAL,S.pal):"a definir")+'</b></li><li>Momento<b>'+esc(S.mom?label(MOM,S.mom):"a definir")+'</b></li><li>Snack<b>'+esc(S.snk?label(SNK,S.snk):"a definir")+'</b></li>')
 +'<li>Frete<b>Grátis</b></li>'+(S.plano==="anual"?'<li>Boas-vindas<b>Infusor Inox</b></li>':"")+'</ul>'
 +'<div class="tot"><span>'+(S.plano==="mensal"?"Por mês":S.plano==="anual"?"12 caixas":"3 caixas")+'</span><strong>'+brl(p.price)+'</strong></div>'
 +'<p class="sv">'+(S.plano==="anual"?"Equivale a "+brl(p.per)+" por caixa, ou 5x de "+brl(p.price/5)+" sem juros":S.plano==="presente"?"Ou 5x de "+brl(p.price/5)+" sem juros":"Sem fidelidade. Cancele quando quiser.")+'</p>'
 +'<button type="button" class="btn" data-buy '+(S.busy?"disabled":"")+'>'+(S.busy?"Preparando a sua caixa…":!ready()?"Responda os 3 passos":S.plano==="mensal"?"Assinar agora":S.plano==="anual"?"Garantir meu plano anual":"Dar de presente")+'</button>'
 +(S.err?'<p class="err">'+esc(S.err)+'</p>':"")
 +'<p class="fine">Pagamento seguro pela Nuvem Pago. '+(S.plano==="mensal"?"Cobrança automática a cada 30 dias no cartão de crédito.":"Pagamento único.")+'</p>';
 SR.getElementById("resumo").innerHTML=h;
}
function scrollTo(id){var el=SR.getElementById(id);if(el){var y=el.getBoundingClientRect().top+scrollY-90;scrollTo0(y)}}
function scrollTo0(y){try{window.scrollTo({top:y,behavior:"smooth"})}catch(e){window.scrollTo(0,y)}}
var FORM={};function pre(k){k=k||S.plano;if(!FORM[k])FORM[k]=fetch("/produtos/"+PLANS[k].h+"/",{credentials:"same-origin"}).then(function(r){if(!r.ok)throw new Error("p");return r.text()}).catch(function(e){FORM[k]=null;throw e});return FORM[k]}
function nextMissing(){return !S.pal?"s-pal":!S.mom?"s-mom":!S.snk?"s-snk":null}
function nextOpen(){return !S.pal?"pal":!S.mom?"mom":!S.snk?"snk":null}
function advance(){S.open=nextOpen();renderOpts();setTimeout(function(){if(S.open)scrollTo("s-"+S.open);else{var rs=SR.getElementById("resumo");if(rs&&rs.getBoundingClientRect().top>innerHeight*.5)scrollTo("resumo");else scrollTo("s-pal")}},120)}
function buy(){
 if(S.busy)return;
 if(!ready()){var miss=nextMissing();S.open=nextOpen();renderOpts();scrollTo(miss);var b=SR.getElementById(miss);b.animate&&b.animate([{boxShadow:"0 0 0 0 rgba(223,174,88,0)"},{boxShadow:"0 0 0 6px rgba(223,174,88,.55)"},{boxShadow:"0 0 0 0 rgba(223,174,88,0)"}],{duration:900});return}
 var p=PLANS[S.plano];S.busy=true;S.err="";renderSum();
 var info={plano:S.plano,ritual:S.pal,snack:S.snk,q:S.mom};
 ev("buy_click",info);
 var fallback="/produtos/"+p.h+"/";
 pre(S.plano).then(function(html){
  var doc=new DOMParser().parseFromString(html,"text/html");
  var f=doc.querySelector("form.js-product-form")||doc.querySelector('form[action*="comprar"]');
  if(!f)throw new Error("form");
  var q=new URLSearchParams();
  [].forEach.call(f.querySelectorAll("input[name],select[name]"),function(i){if(!i.name)return;if((i.type==="checkbox"||i.type==="radio")&&!i.checked)return;q.set(i.name,i.value)});
  q.set("add_to_cart",String(p.pid));q.set("quantity","1");q.set("add_to_cart_enhanced","1");
  if(p.var){q.set("variation[0]",S.pal);q.set("variation[1]",S.mom);q.set("variation[2]",S.snk)}
  return fetch("/comprar/",{method:"POST",credentials:"same-origin",headers:{"Content-Type":"application/x-www-form-urlencoded","X-Requested-With":"XMLHttpRequest"},body:q.toString()});
 }).then(function(r){return r.text().then(function(t){var j={};try{j=JSON.parse(t)}catch(e){}if(j&&j.error_code==="subscription_item_already_in_cart")return{already:1};if(!r.ok||(j&&j.success===false))throw new Error("add");return j})}).then(function(j){
  ev("add_ok",info);
  location.href="/comprar/";
 }).catch(function(){
  ev("add_err",info);
  S.busy=false;S.err="Não conseguimos colocar na sacola agora. Vamos abrir a página do plano para você finalizar.";renderSum();
  setTimeout(function(){location.href=fallback},1600);
 });
}
function bind(){
 SR.addEventListener("click",function(e){
  var t=e.target.closest?e.target.closest("[data-step],[data-plano],[data-pal],[data-mom],[data-snk],[data-buy],[data-go],.q button"):null;if(!t)return;
  if(t.hasAttribute("data-plano")){S.plano=t.getAttribute("data-plano");S.err="";renderOpts();try{pre().catch(function(){})}catch(x){};ev("pick_plano",{plano:S.plano});if(t.hasAttribute("data-pick"))scrollTo(S.plano==="presente"?"resumo":"montar");return}
  if(t.hasAttribute("data-step")){if(t.disabled)return;S.open=S.open===t.getAttribute("data-step")?nextOpen():t.getAttribute("data-step");renderOpts();if(S.open)setTimeout(function(){scrollTo("s-"+S.open)},80);return}
  if(t.hasAttribute("data-pal")){S.pal=t.getAttribute("data-pal");try{pre().catch(function(){})}catch(x){};ev("pick_ritual",{ritual:S.pal});advance();return}
  if(t.hasAttribute("data-mom")){S.mom=t.getAttribute("data-mom");ev("pick_ritual",{q:S.mom});advance();return}
  if(t.hasAttribute("data-snk")){S.snk=t.getAttribute("data-snk");ev("pick_snack",{snack:S.snk});advance();return}
  if(t.hasAttribute("data-buy")){buy();return}
  if(t.hasAttribute("data-go")){var g=t.getAttribute("data-go");if(g==="presente"){S.plano="presente";renderOpts();scrollTo("resumo")}else scrollTo("montar");ev("cta",{alvo:g});return}
  if(t.matches(".q button")){var q=t.parentNode,o=q.getAttribute("data-open")==="1";q.setAttribute("data-open",o?"0":"1");t.setAttribute("aria-expanded",String(!o));if(!o)ev("faq",{q:t.textContent.slice(0,60)})}
 });
}
function reveal(){
 var els=[].slice.call(SR.querySelectorAll(".rv"));
 if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
 var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}})},{rootMargin:"0px 0px -8% 0px"});
 els.forEach(function(e){io.observe(e)});
}
/* troca a logo do cabecalho pela marca clubechef na pagina do Clube */
function headerLogo(){
 var imgs=D.querySelectorAll("img.logo-img");if(!imgs.length)return false;
 [].forEach.call(imgs,function(img){if(img.getAttribute("data-cml"))return;
 var w=img.getBoundingClientRect().width||185,box=img.parentNode;
 var bg="";var e=img;while(e&&e!==D.documentElement){var c=getComputedStyle(e).backgroundColor;if(c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c)){bg=c;break}e=e.parentElement}
 var m=/(\d+),\s*(\d+),\s*(\d+)/.exec(bg||"rgb(11,11,10)"),lum=m?(.2126*m[1]+.7152*m[2]+.0722*m[3]):0,dark=lum<140;
 var h=Math.max(20,Math.min(32,Math.round(w*.15)));
 var sp=D.createElement("span");sp.className="cml-clube-hlogo";sp.setAttribute("role","img");sp.setAttribute("aria-label","Clube Chef");
 sp.style.cssText="display:inline-flex;align-items:baseline;line-height:1;white-space:nowrap;vertical-align:middle;color:"+(dark?"#f6efe9":"#2b2916");
 sp.innerHTML='<i style="font:300 italic '+Math.round(h*1.3)+'px/1 Poppins,sans-serif;color:'+(dark?"#dfae58":"#a65a14")+';margin-right:.05em;letter-spacing:-.01em">clube</i>'+chefSvg().replace('<svg ','<svg style="display:block;height:'+h+'px;width:auto" ');
 img.style.display="none";img.setAttribute("data-cml","1");box.insertBefore(sp,img);
 });
 return true;
}
function mountPage(){
 var main=D.getElementById("MainContent")||D.querySelector("main");
 var first=D.getElementById("ns-section-heading")||D.getElementById("ns-section-page_content");
 if(!main||!first)return false;
 if(D.getElementById("cml-clube"))return true;
 var st=D.createElement("style");st.id="cml-clube-hide";
 st.textContent="#ns-section-heading,#ns-section-page_content,[id^=ns-section-divider],[id^=ns-section-faq]{display:none!important}#cml-clube{display:block;margin:0 0 0;width:100%}";
 (D.head||D.documentElement).appendChild(st);
 var host=D.createElement("div");host.id="cml-clube";
 first.parentNode.insertBefore(host,first);
 SR=host.attachShadow({mode:"closed"});
 SR.innerHTML='<style>'+BASE+PAGE_CSS+'</style>'+heroHTML()+itemsHTML()+plansHTML()+stepsHTML()+builderHTML()+cadHTML()+famHTML()+faqHTML()+finHTML();
 var pre=(location.hash||"").replace("#","");
 if(pre==="presente")S.plano="presente";else if(pre==="mensal")S.plano="mensal";
 renderOpts();bind();reveal();
 (function hl(n){if(!headerLogo()&&n<30)setTimeout(function(){hl(n+1)},200)})(0);
 if(pre==="presente")setTimeout(function(){scrollTo("resumo")},500);else if(pre==="mensal"||pre==="montar")setTimeout(function(){scrollTo("montar")},400);
 ev("view",{});
 var seen={};var obs=("IntersectionObserver" in window)?new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting&&!seen[x.target.id]){seen[x.target.id]=1;ev("see_"+x.target.id,{})}})},{threshold:.35}):null;
 if(obs)["montar","resumo","duvidas"].forEach(function(id){var e=SR.getElementById(id);if(e)obs.observe(e)});
 return true;
}

/* ---------- destaque na home ---------- */
var HOME_CSS=[
'.hm{margin:40px auto;max-width:1382px;padding:0 16px}',
'.card{border-radius:10px;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:48px;align-items:center;padding:52px 56px}',
'.card .lead{margin:0 0 24px;font-size:16px}',
'.new{display:inline-block;background:#dfae58;color:#0b0a08;border-radius:10px;padding:5px 12px;font:600 14px/1.2 Poppins,sans-serif;letter-spacing:.12em;text-transform:uppercase;margin:0 10px 0 0;vertical-align:middle}',
'.how{list-style:none;margin:0 0 22px;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}',
'.how li{padding:14px 14px 16px;border-radius:10px;background:rgba(246,239,233,.07);border:1px solid rgba(223,174,88,.28)}',
'.how li b{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#dfae58;color:#0b0a08;font:700 14px/1 Poppins,sans-serif;margin:0 0 10px}',
'.how li strong{display:block;font:600 14px/1.3 Poppins,sans-serif;color:#f6efe9;margin:0 0 3px}',
'.how li span{display:block;font:300 14px/1.45 Poppins,sans-serif;color:rgba(246,239,233,.78)}',
'.inc{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 26px;padding:0;list-style:none}',
'.inc li{display:flex;align-items:center;gap:7px;padding:7px 13px;border-radius:10px;border:1px solid rgba(223,174,88,.35);font:400 14px/1.2 Poppins,sans-serif;color:#f6efe9}',
'.inc .i{width:15px;height:15px;color:#dfae58}',
'.foot{display:flex;flex-wrap:wrap;align-items:center;gap:18px 28px}',
'.pr{display:grid;gap:2px}',
'.pr span{font:300 14px/1.3 Poppins,sans-serif;color:rgba(246,239,233,.78)}',
'.pr strong{font:700 30px/1 Poppins,sans-serif;color:#f6efe9}',
'.pr strong i{font:400 14px/1 Poppins,sans-serif;font-style:normal;color:rgba(246,239,233,.75);margin-left:3px}',
'.acts{display:flex;flex-wrap:wrap;gap:14px 22px;align-items:center}',
'.acts .lnk{color:#f6efe9}',
'.pic{position:relative;margin:0;border-radius:10px;background:#fff;padding:10px;box-shadow:0 34px 70px -34px rgba(0,0,0,.7)}',
'.pic img{width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px}',
'.pic figcaption{position:absolute;left:22px;right:22px;bottom:22px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 16px;border-radius:10px;background:rgba(43,41,22,.8);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#f6efe9}',
'.pic figcaption b{display:block;font:600 14px/1.2 Poppins,sans-serif;color:#f3d48b}',
'.pic figcaption span{display:block;font:300 14px/1.35 Poppins,sans-serif}',
'.pic figcaption em{flex:none;font:600 14px/1.2 Poppins,sans-serif;font-style:normal;background:#dfae58;color:#0b0a08;border-radius:10px;padding:6px 10px;letter-spacing:.04em}',
'@media(max-width:960px){.card{grid-template-columns:minmax(0,1fr);padding:36px 26px;gap:30px}.pic{order:-1;max-width:460px;width:100%;justify-self:center}}',
'.how.hm-c{gap:8px}.how.hm-c li{display:flex;align-items:center;gap:12px;padding:11px 14px}.how.hm-c li b{margin:0;flex:none}.how.hm-c li strong{margin:0}.foot.hm-f{justify-content:flex-start}',
'@media(max-width:640px){.hm{padding:0 12px;margin:24px auto}.card{border-radius:10px;padding:20px 16px 26px;gap:24px}.how{grid-template-columns:minmax(0,1fr);gap:8px}.how li{display:grid;grid-template-columns:28px minmax(0,1fr);column-gap:12px;align-items:start;padding:12px 14px}.how li b{margin:0;grid-row:span 2}.foot{flex-direction:column;align-items:stretch;gap:18px}.acts{flex-direction:column;align-items:stretch}.acts .lnk{align-self:center}.pr{text-align:center}.pic{padding:8px;border-radius:10px}.pic img{border-radius:10px}.pic figcaption{left:14px;right:14px;bottom:14px;padding:10px 12px}.pic{max-width:none}.pic img{aspect-ratio:5/2;max-height:124px}.pic figcaption{padding:7px 12px;bottom:10px}.pic figcaption span{display:none}.how.hm-c{gap:6px}.how.hm-c li{padding:6px 12px}.how.hm-c li b{width:24px;height:24px;line-height:24px;font-size:14px}.card{gap:12px;padding:14px 16px 20px}.card .h{font-size:26px;line-height:1.15}.card .lead{font-size:15px;line-height:1.45;margin:0 0 2px}.foot.hm-f{gap:10px}}'
].join("");
function mountHome(){
 if(D.getElementById("cml-clube-home"))return true;
 var faq=D.querySelector("[id^=ns-section-faq]");var anchor=faq||D.querySelector("[id^=ns-section-instagram-feed]");
 if(!anchor||!anchor.parentNode)return false;
 var host=D.createElement("section");host.id="cml-clube-home";host.setAttribute("aria-label","Clube Chef");
 anchor.parentNode.insertBefore(host,anchor);
 var r=host.attachShadow({mode:"closed"});
 r.innerHTML='<style>'+BASE+HOME_CSS+'</style><div class="hm"><div class="card tex olive">'
 +'<div><div class="brand"><span class="new">Novo</span>'+mark(34)+'</div><p class="eb">Assinatura de chás e snacks</p>'
 +'<h2 class="h">Seu ritual de chá, <em>escolhido para você.</em></h2>'
 +'<p class="lead">Todo mês, uma caixa Chefinha montada pela nossa curadoria para o seu paladar e o seu momento.</p>'
 +'<ol class="how hm-c"><li><b>1</b><strong>Conte sobre você</strong></li><li><b>2</b><strong>A gente monta a caixa</strong></li><li><b>3</b><strong>Chega todo mês, com frete grátis</strong></li></ol>'
 +'<div class="foot hm-f"><div class="acts"><a class="btn" href="/clube-chef/" data-h="conhecer">Conhecer o Clube '+ico("arrow")+'</a><a class="lnk" href="/clube-chef/#presente" data-h="presente">Dar de presente</a></div></div></div>'
 +'<figure class="pic"><img src="'+im(P.caixa,1024)+'" alt="Caixa Chefinha em madeira com o logo chefmaisleve" loading="lazy"><figcaption><div><b>Caixa Chefinha</b><span>chegando todo mês na sua casa</span></div><em>Frete grátis</em></figcaption></figure>'
 +'</div></div>';
 r.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-h]");if(a)ev("home_click",{alvo:a.getAttribute("data-h")})});
 if("IntersectionObserver" in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){ev("home_view",{});o.disconnect()}},{threshold:.4});o.observe(host)}
 return true;
}

/* ---------- paginas dos produtos do clube ---------- */
function tuneProduct(){
 if(D.getElementById("cml-clube-prod"))return;
 var s=D.createElement("style");s.id="cml-clube-prod";
 s.textContent=".js-subscription-price-container-private .product-subscription-prices s,.js-subscription-price-container-private [class*=discount],.js-subscription-price-container-private .label{display:none!important}";
 (D.head||D.documentElement).appendChild(s);
 var n=0;(function fix(){var c=D.querySelector(".js-subscription-price-container-private");if(c){[].forEach.call(c.querySelectorAll("*"),function(e){if(e.children.length===0&&/^\s*0%\s*OFF/i.test(e.textContent))e.style.display="none";if(e.children.length===0&&/^\s*R\$/.test(e.textContent)&&e.previousElementSibling&&e.previousElementSibling.textContent===e.textContent)e.style.display="none"});[].forEach.call(c.querySelectorAll("*"),function(e){if(e.children.length===0)e.textContent=e.textContent.replace(/\s*0%\s*OFF com assinatura/i," por mês, com assinatura")});return}if(++n<40)setTimeout(fix,250)})();
}

/* ---------- minha conta: bloco do Clube ---------- */
var ACC_CSS=[
'.ac{border-radius:10px;padding:30px 32px;margin:0 0 28px}',
'.ac .top{display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:12px 20px;margin:0 0 20px}',
'.ac .eb{margin:0 0 8px}',
'.ac .h{font:700 26px/1.2 Poppins,sans-serif;margin:0;color:#f6efe9}',
'.ac .h em{font-weight:300}',
'.chip{display:inline-flex;align-items:center;gap:7px;padding:7px 14px;border-radius:10px;font:600 14px/1.2 Poppins,sans-serif;letter-spacing:.04em;white-space:nowrap}',
'.chip .i{width:14px;height:14px}',
'.chip.on{background:#dfae58;color:#0b0a08}',
'.chip.wt{background:rgba(246,239,233,.12);color:#f6efe9;border:1px solid rgba(223,174,88,.4)}',
'.chip.off{background:rgba(246,239,233,.08);color:rgba(246,239,233,.7)}',
'.st3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 22px}',
'.st3>div{padding:16px 16px 18px;border-radius:10px;background:rgba(246,239,233,.07);border:1px solid rgba(223,174,88,.28);min-width:0}',
'.st3 .i{width:22px;height:22px;color:#dfae58;margin:0 0 10px;display:block}',
'.st3 small{display:block;font:500 14px/1.3 Poppins,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#dfae58;margin:0 0 4px}',
'.st3 b{display:block;font:600 16px/1.3 Poppins,sans-serif;color:#f6efe9;overflow-wrap:anywhere}',
'.st3 span{display:block;font:300 14px/1.45 Poppins,sans-serif;color:rgba(246,239,233,.78);margin-top:3px;overflow-wrap:anywhere}',
'.ol{margin:0 0 20px}',
'.ol h4{font:500 14px/1.3 Poppins,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#dfae58;margin:0 0 10px}',
'.or{display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:10px;background:rgba(11,10,8,.18);border:1px solid rgba(246,239,233,.1);margin:0 0 8px}',
'.or .ib{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:10px;background:rgba(223,174,88,.16)}',
'.or .ib .i{width:22px;height:22px;color:#dfae58}',
'.or .tx{min-width:0;flex:1}',
'.or .tx b{display:block;font:600 14.5px/1.3 Poppins,sans-serif;color:#f6efe9}',
'.or .tx span{display:block;font:300 14px/1.4 Poppins,sans-serif;color:rgba(246,239,233,.75);overflow-wrap:anywhere}',
'.or .rt{display:flex;align-items:center;gap:14px;flex:none}',
'.or a{font:500 14px/1.2 Poppins,sans-serif;color:#f6efe9;text-decoration:none;border-bottom:1.5px solid #dfae58;padding-bottom:2px;white-space:nowrap}',
'.hp{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;font:300 14px/1.5 Poppins,sans-serif;color:rgba(246,239,233,.82)}',
'.hp .lnk{color:#f6efe9;font-size:14px}',
'.inv{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:24px;align-items:center}',
'.inv .lead{margin:10px 0 18px;font:300 14.5px/1.55 Poppins,sans-serif}',
'.inv .acts{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center}',
'.inv .acts .lnk{color:#f6efe9}',
'.ic5{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
'.ic5 div{aspect-ratio:1/1;border-radius:10px;background:rgba(246,239,233,.07);border:1px solid rgba(223,174,88,.3);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:6px;text-align:center}',
'.ic5 .i{width:28px;height:28px;color:#dfae58}',
'.ic5 span{font:400 14px/1.25 Poppins,sans-serif;color:#f6efe9}',
'.ld{display:flex;align-items:center;gap:10px;font:300 14px/1.4 Poppins,sans-serif;color:rgba(246,239,233,.8)}',
'.ld i{width:16px;height:16px;border-radius:50%;border:2px solid rgba(223,174,88,.35);border-top-color:#dfae58;animation:sp .8s linear infinite}',
'@keyframes sp{to{transform:rotate(360deg)}}',
'@media (max-width:760px){.ac{padding:22px 16px;border-radius:10px}.ac .h{font-size:21px}.st3{grid-template-columns:minmax(0,1fr);gap:8px}.st3>div{display:grid;grid-template-columns:auto minmax(0,1fr);column-gap:12px;padding:14px}.st3 .i{grid-row:span 3;margin:2px 0 0}.inv{grid-template-columns:minmax(0,1fr)}.or{flex-wrap:wrap;padding:12px}.or .rt{width:100%;justify-content:space-between;padding-left:56px}}'
].join("");
function dt(s){var m=/(\d{2})\/(\d{2})\/(\d{4})/.exec(s||"");return m?new Date(+m[3],+m[2]-1,+m[1]):null}
function fdt(d){return d?("0"+d.getDate()).slice(-2)+"/"+("0"+(d.getMonth()+1)).slice(-2)+"/"+d.getFullYear():""}
function addD(d,n){var x=new Date(d.getTime());x.setDate(x.getDate()+n);return x}
function parseOrder(html,href){
 var doc=new DOMParser().parseFromString(html,"text/html");
 [].forEach.call(doc.querySelectorAll("script,style,noscript,header,footer,nav,.js-cart-drawer,[class*=cart]"),function(e){e.remove()});
 var t=(doc.body?doc.body.textContent:"").replace(/[ \t ]+/g," ").replace(/\s*\n\s*/g,"\n");
 var line=/Clube Chef[^\n]*/i.exec(t);if(!line)return null;
 var g=function(re){var m=re.exec(t);return m?m[1].trim():""};
 var item=line[0].replace(/\s*x\s*\d+\s*$/i,"").trim();
 var plano=/anual/i.test(item)?"anual":/presente/i.test(item)?"presente":"mensal";
 var pf=/\(([^)]+)\)/.exec(item);
 var trk=null;[].forEach.call(doc.querySelectorAll("a[href]"),function(a){if(!trk&&/rastre|tracking|acompanhar/i.test(a.textContent+" "+a.getAttribute("href"))&&!/\/account/.test(a.getAttribute("href")))trk=a.href});
 return{href:href,num:g(/Pedido #\s*(\d+)/),data:g(/Data:\s*([\d\/]+)/),status:g(/Status:\s*([^\n]+)/),pag:g(/Pagamento:\s*([^\n]+)/),envio:g(/Envio:\s*([^\n]+)/),plano:plano,perfil:pf?pf[1]:"",trk:trk};
}
function oState(o){
 var st=(o.status+" "+o.pag+" "+o.envio).toLowerCase();
 if(/cancelad/.test(o.status.toLowerCase())||/abandonad|recusad|estornad/.test(o.pag.toLowerCase()))return["off","Cancelado"];
 if(/pendente|aguardando|em aberto/.test(o.pag.toLowerCase()))return["wt","Aguardando pagamento"];
 if(/entregue/.test(st))return["on","Entregue"];
 if(/enviad|despachad|a caminho|em trânsito|em transito/.test(st))return["on","Enviado"];
 if(/prepara|embala|não enviad|nao enviad/.test(st))return["wt","Em preparação"];
 return["wt",o.envio||o.status||"Recebido"];
}
var PN={mensal:"Assinatura Mensal",anual:"Plano Anual",presente:"Presente 3 meses"};
function accHTML(list){
 var ok=list.filter(function(o){return oState(o)[0]!=="off"});
 if(!list.length){
  return '<div class="ac tex olive"><div class="inv"><div><div class="brand">'+mark(26)+'</div><p class="eb">Assinatura de chás e snacks</p><h3 class="h">Você ainda não faz parte <em>do Clube.</em></h3>'
  +'<p class="lead">Todo mês, uma caixa de madeira Chefinha com chá misto, infusão natural, snack artesanal, brinde surpresa e o Caderno do Ritual, escolhidos para o seu paladar e o seu momento. A partir de R$ 129,90 por caixa, com frete grátis.</p>'
  +'<div class="acts"><a class="btn" href="/clube-chef/" data-h="conta_montar">Montar meu clube '+ico("arrow")+'</a><a class="lnk" href="/clube-chef/#presente" data-h="conta_presente">Dar de presente</a></div></div>'
  +'<div class="ic5"><div>'+ico("box")+'<span>Caixa de madeira</span></div><div>'+ico("blend")+'<span>Chá e infusão</span></div><div>'+ico("orange")+'<span>Snack</span></div><div>'+ico("gift")+'<span>Brinde</span></div><div>'+ico("book")+'<span>Caderno do Ritual</span></div><div>'+ico("truck")+'<span>Frete grátis</span></div></div></div></div>';
 }
 var cur=ok[0]||list[0],d0=dt(cur.data),act=!!ok.length,chip,nx;
 var p=cur.plano;
 if(!act){chip='<span class="chip off">Inativo</span>';nx=["Situação","Sem assinatura ativa","Quer voltar? É só montar de novo."]}
 else if(oState(cur)[1]==="Aguardando pagamento"){chip='<span class="chip wt">'+ico("pause")+'Aguardando pagamento</span>';nx=["Próximo passo","Confirmação do pagamento","A caixa sai em até 3 dias úteis depois da aprovação."]}
 else if(p==="anual"){var f=addD(d0,365),vig=f>new Date();chip=vig?'<span class="chip on">'+ico("check")+'Ativo</span>':'<span class="chip off">Encerrado</span>';nx=["Vigência",vig?"Até "+fdt(f):"Encerrado em "+fdt(f),"12 caixas, uma por mês, com preço congelado."]}
 else if(p==="presente"){chip='<span class="chip on">'+ico("gift")+'Presente</span>';nx=["Entregas","3 caixas","A última sai por volta de "+fdt(addD(d0,60))+"."]}
 else{var n=addD(d0,30);while(n<new Date())n=addD(n,30);chip='<span class="chip on">'+ico("check")+'Ativo</span>';nx=["Próxima caixa","Por volta de "+fdt(n),"A cobrança se renova a cada 30 dias no cartão."]}
 var perfil=cur.perfil?cur.perfil.split(/\s*,\s*/).join(" · "):"Montado pela curadoria";
 var rows=list.slice(0,6).map(function(o){var s=oState(o);return'<div class="or"><span class="ib">'+ico(o.plano==="presente"?"gift":"box")+'</span><div class="tx"><b>Pedido #'+esc(o.num)+' · '+esc(o.data)+'</b><span>'+esc(PN[o.plano])+(o.perfil?' · '+esc(o.perfil.split(/\s*,\s*/).join(" · ")):"")+'</span></div><div class="rt"><span class="chip '+s[0]+'">'+esc(s[1])+'</span>'+(o.trk&&s[1]==="Enviado"?'<a href="'+esc(o.trk)+'" target="_blank" rel="noopener">Rastrear</a>':'<a href="'+esc(o.href)+'">Ver pedido</a>')+'</div></div>'}).join("");
 return '<div class="ac tex olive"><div class="top"><div><div class="brand">'+mark(26)+'</div><p class="eb">Sua assinatura</p><h3 class="h">'+esc(PN[p])+', <em>do seu jeito.</em></h3></div>'+chip+'</div>'
 +'<div class="st3"><div>'+ico("box")+'<small>Plano</small><b>'+esc(PN[p])+'</b><span>'+(p==="anual"?"Pagamento único, 12 caixas":p==="presente"?"3 caixas para quem você escolheu":"Sem fidelidade, pause quando quiser")+'</span></div>'
 +'<div>'+ico("blend")+'<small>Seu perfil</small><b>'+esc(perfil)+'</b><span>Paladar · momento · snack</span></div>'
 +'<div>'+ico("truck")+'<small>'+esc(nx[0])+'</small><b>'+esc(nx[1])+'</b><span>'+esc(nx[2])+'</span></div></div>'
 +'<div class="ol"><h4>Pedidos do Clube</h4>'+rows+'</div>'
 +'<div class="hp"><span>Quer pausar, mudar o perfil ou o endereço de entrega?</span><a class="lnk" href="https://wa.me/554791571974?text='+encodeURIComponent("Olá! Sou assinante do Clube Chef e quero ajustar minha assinatura.")+'" target="_blank" rel="noopener" data-h="conta_whats">Falar no WhatsApp '+ico("arrow")+'</a></div></div>';
}
function loadClubOrders(cb){
 var links=[],seen={};
 [].forEach.call(D.querySelectorAll('a[href*="/account/orders/"]'),function(a){var h=a.getAttribute("href").replace(/^https?:\/\/[^\/]+/,"");if(/\/account\/orders\/\d+/.test(h)&&!seen[h]){seen[h]=1;links.push(h)}});
 links=links.slice(0,15);
 var key="cmlClubeAcc",sig=links.join("|");
 try{var c=JSON.parse(sessionStorage.getItem(key)||"null");if(c&&c.sig===sig&&Date.now()-c.t<6e5)return cb(c.list)}catch(e){}
 if(!links.length)return cb([]);
 var out=new Array(links.length),i=0,done=0,N=Math.min(4,links.length);
 function next(){if(i>=links.length)return;var k=i++;fetch(links[k],{credentials:"include"}).then(function(r){return r.text()}).then(function(h){out[k]=parseOrder(h,links[k])}).catch(function(){}).then(function(){done++;if(done===links.length){var l=out.filter(Boolean);try{sessionStorage.setItem(key,JSON.stringify({sig:sig,t:Date.now(),list:l}))}catch(e){}cb(l)}else next()})}
 for(var j=0;j<N;j++)next();
}
function mountAccount(){
 var host=D.getElementById("cml-clube-conta");
 var top=D.querySelector(".cmc-dyn .cmc-top"),grid=D.querySelector(".account-orders-grid");
 var anchor=top?top.nextSibling:null,parent=top?top.parentNode:null;
 if(!parent){if(!grid)return false;var g=grid;parent=g.parentNode;anchor=g}
 if(host&&host.isConnected&&(!top||host.parentNode===parent))return !!top
 if(!host){host=D.createElement("section");host.id="cml-clube-conta";host.setAttribute("aria-label","Clube Chef");host.style.cssText="display:block;margin:0 0 8px";
  var r=host.attachShadow({mode:"closed"});host.__r=r;
  r.innerHTML='<style>'+BASE+ACC_CSS+'</style><div class="ac tex olive"><div class="ld"><i></i>Buscando seus pedidos do Clube Chef…</div></div>';
  r.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("[data-h]");if(a)ev("see_conta_click",{alvo:a.getAttribute("data-h")})});
  loadClubOrders(function(list){r.innerHTML='<style>'+BASE+ACC_CSS+'</style>'+accHTML(list);ev("see_conta",{membro:list.length?1:0})});
 }
 parent.insertBefore(host,anchor);
 return true;
}

function go(){
 var p=location.pathname;
 try{
  if(/^\/clube-chef\/?$/.test(p)){if(!mountPage()){var n=0,t=setInterval(function(){if(mountPage()||++n>40)clearInterval(t)},150)}return}
  if(/^\/produtos\/clube-chef-/.test(p)){tuneProduct();return}
  if(/^\/account\/?$/.test(p)){var q=0,w=setInterval(function(){mountAccount();if(++q>40)clearInterval(w)},500);mountAccount();return}
  if(D.body&&D.body.classList.contains("template-home")){if(!mountHome()){var m=0,u=setInterval(function(){if(mountHome()||++m>40)clearInterval(u)},250)}}
 }catch(e){try{console.warn("cml-clube",e)}catch(x){}}
}
if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",go);else go();
})();
