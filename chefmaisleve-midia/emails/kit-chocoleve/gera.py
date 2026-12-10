import html
F="font-family:'Poppins','Helvetica Neue',Helvetica,Arial,sans-serif;"
IMG="https://acdn-us.mitiendanube.com/stores/005/060/752/products/"
LOGO="https://cdn.cashing.com.br/49266/message_templates/email/dc277598-2d9f-4fd9-b672-b32e5356301e"
CAPA=IMG+"kit-chocoleve-capa-bf99b6ee7a8d28f57b17969066175063-1024-1024.webp"
MANU=IMG+"chocoleve-manuseio-d56ca25a995a8469c817969066205733-1024-1024.jpg"
P={"laranja":IMG+"1-011d00008ed041fbc917862325208266-1024-1024.webp","maca":IMG+"maca-1-6291480cebf0b13f5517958666756343-1024-1024.webp","banana":IMG+"banana-1-ea20909feb82f3351617958666799651-1024-1024.webp","abacaxi":IMG+"abacaxi-meialua-1-a749281380a6df6fec17958267532201-1024-1024.webp"}
BOR="#5c1823";GOLD="#dfae58";INK="#2f2d29";MUT="#5b5650";LINE="#e6dccf";CARD="#fbf7f1"
def U(path,c): return "https://chefmaisleve.com.br"+path+"?utm_source=email&utm_medium=cashing&utm_campaign="+c
HEAD='''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><meta name="x-apple-disable-message-reformatting"/><meta name="color-scheme" content="light only"/><title>%s</title><style>body{margin:0;padding:0;background:#f6efe9;}img{border:0;}@media only screen and (max-width:620px){.hx{font-size:38px!important;line-height:41px!important;}.h2x{font-size:30px!important;line-height:34px!important;}.st td{font-size:11px!important;padding:10px 4px!important;}.pz{font-size:13px!important;}}</style></head><body style="margin:0;padding:0;background:#f6efe9;"><div style="display:none;max-height:0;overflow:hidden;opacity:0;font-size:1px;color:#f6efe9;">%s'''+" &#8204;"*40+'''</div><table role="presentation" cellpadding="0" cellspacing="0" width="100%%" bgcolor="#f6efe9" style="background:#f6efe9;"><tr><td align="center"><table role="presentation" cellpadding="0" cellspacing="0" width="100%%" style="width:100%%;max-width:600px;">'''
def strip(t): return f'<tr><td bgcolor="{GOLD}" align="center" style="background:{GOLD};padding:10px 12px;{F}font-size:12.5px;font-weight:700;letter-spacing:.5px;color:#4a141d;">{t}</td></tr>'
def logo(c): return f'<tr><td align="center" style="padding:24px 20px 18px 20px;"><a href="{U("/",c)}" target="_blank"><img src="{LOGO}" alt="chefmaisleve" width="170" style="display:block;width:170px;height:auto;"/></a></td></tr>'
def hero(src,alt,link): return f'<tr><td style="padding:0;"><a href="{link}" target="_blank"><img src="{src}" alt="{alt}" width="600" style="display:block;width:100%;max-width:600px;height:auto;"/></a></td></tr>'
def btn(label,link,bg=GOLD,fg="#4a141d"): return f'<table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr><td bgcolor="{bg}" style="background:{bg};border-radius:6px;"><a href="{link}" target="_blank" style="display:block;padding:17px 20px;{F}font-size:15px;font-weight:700;letter-spacing:0.5px;color:{fg};text-decoration:none;"><span style="float:right;">&rarr;</span>{label}</a></td></tr></table>'
def bloco(eyebrow,t1,t2,texto,extra=""):
    return f'''<tr><td bgcolor="{BOR}" style="background:{BOR};background-image:radial-gradient(120% 110% at 20% 10%,#6b1e2a 0%,{BOR} 55%,#4a141d 100%);padding:30px 24px 32px 24px;"><div style="{F}font-size:11.5px;letter-spacing:3px;text-transform:uppercase;font-weight:600;color:{GOLD};">{eyebrow}</div><div class="hx" style="{F}font-size:44px;line-height:46px;font-weight:700;color:#f6efe9;letter-spacing:-1.5px;margin-top:12px;">{t1}<br/><span style="font-weight:300;font-style:italic;color:{GOLD};">{t2}</span></div><div style="{F}font-size:15.5px;line-height:25px;color:#ead9cf;margin-top:20px;">{texto}</div>{extra}</td></tr>'''
def sabores(): 
    tds=''.join(f'<td align="center" style="{F}font-size:12.5px;font-weight:600;color:#f6efe9;padding:12px 6px;{"" if i==0 else "border-left:1px solid rgba(223,174,88,.45);"}">{n}</td>' for i,n in enumerate(["Laranja","Maçã","Banana","Abacaxi"]))
    return f'<table role="presentation" class="st" cellpadding="0" cellspacing="0" width="100%" style="border-top:1px solid rgba(223,174,88,.45);border-bottom:1px solid rgba(223,174,88,.45);margin-top:22px;"><tr>{tds}</tr></table>'
def titulo(eyebrow,t1,t2,pad="30px 24px 0 24px"): return f'<tr><td style="padding:{pad};"><div style="{F}font-size:11.5px;letter-spacing:3px;text-transform:uppercase;font-weight:600;color:{BOR};">{eyebrow}</div><div class="h2x" style="{F}font-size:34px;line-height:38px;font-weight:700;color:{INK};letter-spacing:-1px;margin-top:10px;">{t1}<br/><span style="font-weight:300;font-style:italic;color:{BOR};">{t2}</span></div></td></tr>'
def card(img,alt,nome,desc,preco_html,link,btxt="quero &rarr;"):
    return f'''<td width="48.5%" valign="top" bgcolor="{CARD}" style="background:{CARD};border:1px solid {LINE};border-radius:14px;padding:10px;"><a href="{link}" target="_blank"><img src="{img}" alt="{alt}" width="260" style="display:block;width:100%;max-width:260px;height:auto;border-radius:8px;"/></a><div style="{F}font-size:15px;line-height:19px;font-weight:700;color:{INK};margin-top:10px;">{nome}</div><div style="{F}font-size:12.5px;line-height:17px;color:{MUT};margin-top:2px;">{desc}</div>{preco_html}<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:10px;"><tr><td bgcolor="{INK}" style="background:{INK};border-radius:6px;"><a href="{link}" target="_blank" style="display:block;padding:9px 16px;{F}font-size:13px;font-weight:600;color:#f6efe9;text-decoration:none;">{btxt}</a></td></tr></table></td>'''
def par(a,b): return f'<tr><td style="padding:12px 16px 0 16px;"><table role="presentation" cellpadding="0" cellspacing="0" width="100%"><tr>{a}<td width="3%" style="font-size:1px;">&nbsp;</td>{b}</tr></table></td></tr>'
def preco(p,sub=None,de=None):
    s=f'<div style="{F}font-size:12.5px;color:#8a8178;margin-top:8px;white-space:nowrap;">'+(f'de <span style="text-decoration:line-through">{de}</span> ' if de else '')+f'por <b style="color:{INK};font-size:17px;">{p}</b></div>'
    if sub: s+=f'<div style="{F}font-size:12px;color:{BOR};margin-top:2px;white-space:nowrap;">{sub}</div>'
    return s
def passos(itens):
    rows=''.join(f'<tr><td width="58" valign="top" style="padding:16px 0;border-top:1px solid {LINE};"><div style="width:44px;height:44px;line-height:44px;border:1px solid {BOR};border-radius:6px;text-align:center;{F}font-size:16px;font-weight:700;color:{BOR};">{k}</div></td><td valign="top" style="padding:16px 0;border-top:1px solid {LINE};"><div style="{F}font-size:17px;line-height:22px;font-weight:700;color:{INK};">{t}</div><div style="{F}font-size:14px;line-height:21px;color:{MUT};margin-top:3px;">{d}</div></td></tr>' for k,t,d in itens)
    return f'<tr><td style="padding:4px 24px 0 24px;"><table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:10px;">{rows}</table></td></tr>'
def prazos(c,destaque=None):
    linhas=[("Sul, Sudeste e DF","até 13/12"),("Estado de São Paulo","até 17/12")]
    rows=''.join(f'<tr><td class="pz" style="padding:10px 0;{F}font-size:14px;color:#f6efe9;border-top:1px solid rgba(223,174,88,.35);">{a}</td><td class="pz" align="right" style="padding:10px 0;{F}font-size:14px;font-weight:700;color:{GOLD};border-top:1px solid rgba(223,174,88,.35);white-space:nowrap;">{b}</td></tr>' for a,b in linhas)
    return f'''<tr><td style="height:22px;line-height:22px;font-size:1px;">&nbsp;</td></tr><tr><td bgcolor="{BOR}" style="background:{BOR};padding:26px 24px 28px 24px;"><div style="{F}font-size:11.5px;letter-spacing:3px;text-transform:uppercase;font-weight:600;color:{GOLD};">Para chegar no Natal</div><div style="{F}font-size:24px;line-height:30px;font-weight:700;color:#f6efe9;margin:8px 0 10px 0;">Peça até estas datas</div><table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:6px;">{rows}</table><div style="height:20px;line-height:20px;">&nbsp;</div>{btn("Garantir o meu kit",U("/produtos/kit-chocoleve/",c))}</td></tr>'''
def rodape(c,nota):
    return f'''<tr><td align="center" style="padding:22px 22px 0 22px;{F}font-size:12.5px;line-height:20px;color:#8a8178;">{nota}</td></tr><tr><td style="padding:28px 20px 0 20px;"><div style="height:1px;line-height:1px;font-size:1px;background:{LINE};">&nbsp;</div></td></tr><tr><td align="center" style="padding:26px 20px 0 20px;"><a href="{U("/",c)}" target="_blank"><img src="{LOGO}" alt="chefmaisleve" width="96" style="display:block;width:96px;height:auto;"/></a></td></tr><tr><td align="center" style="padding:8px 20px 0 20px;{F}font-size:12.5px;font-weight:600;"><a href="{U("/",c)}" target="_blank" style="color:{INK};text-decoration:none;">chefmaisleve.com.br</a></td></tr><tr><td align="center" style="padding:14px 20px 0 20px;{F}font-size:14px;line-height:22px;font-style:italic;font-weight:300;color:{INK};">Feito à mão, com carinho, para você.</td></tr><tr><td align="center" style="padding:10px 20px 40px 20px;{F}font-size:11.5px;line-height:19px;color:#8a8178;">Da produção da Chef Cris, em Penha, SC<br/><a href="https://www.instagram.com/chefmaisleve/" target="_blank" style="color:#8a8178;text-decoration:none;">@chefmaisleve</a> &middot; <a href="https://wa.me/5547991571974" target="_blank" style="color:#8a8178;text-decoration:none;">WhatsApp (47) 99157-1974</a> &middot; <a href="#unsubscribe#" target="_blank" style="color:#8a8178;text-decoration:underline;">cancelar inscrição</a></td></tr></table></td></tr></table></body></html>'''
NOTA="Kit Chocoleve: 4 pacotes, um de cada sabor (laranja, maçã, banana e abacaxi), com chocolate 70%. Pacotes de 5 fatias por R$ 156 ou de 10 fatias por R$ 180. Pagando no Pix, 5% de desconto aparece sozinho no pagamento."
def tam_cards(c, pix=False):
    k20=U("/produtos/kit-chocoleve/",c); k40=U("/produtos/kit-chocoleve-40-fatias/",c)
    if pix:
        a=card(CAPA,"Kit Chocoleve 20 fatias","Kit 20 fatias","4 pacotes de 5 fatias",preco("R$ 148,20","no Pix (era R$ 156)"),k20)
        b=card(CAPA,"Kit Chocoleve 40 fatias","Kit 40 fatias","4 pacotes de 10 fatias",preco("R$ 171,00","no Pix (era R$ 180)"),k40)
    else:
        a=card(CAPA,"Kit Chocoleve 20 fatias","Kit 20 fatias","4 pacotes de 5 fatias, um de cada sabor",preco("R$ 156","R$ 148,20 no Pix"),k20)
        b=card(CAPA,"Kit Chocoleve 40 fatias","Kit 40 fatias","4 pacotes de 10 fatias, um de cada sabor",preco("R$ 180","R$ 171,00 no Pix"),k40)
    return par(a,b)
def sabor_cards(c):
    L=lambda h:U("/produtos/"+h+"/",c)
    a=card(P["laranja"],"Laranja Chocoleve","Laranja","Fatia inteira com chocolate 70% em toda a borda. Cítrica e crocante.","",L("laranja-choco-leve"),"ver &rarr;")
    b=card(P["maca"],"Maçã Chocoleve","Maçã","Rodelas com metade no chocolate 70%. Doce suave com o amargo do cacau.","",L("maca-chocoleve"),"ver &rarr;")
    d=card(P["banana"],"Banana Chocoleve","Banana","Fatias com metade no chocolate 70%. O doce mais marcante dos quatro.","",L("banana-chocoleve"),"ver &rarr;")
    e=card(P["abacaxi"],"Abacaxi Chocoleve","Abacaxi","Meia-lua com metade no chocolate 70%. Tropical e levemente ácido.","",L("abacaxi-chocoleve"),"ver &rarr;")
    return par(a,b)+par(d,e)

# E1 lançamento 10/12
c1="dez10-kit-chocoleve"
e1=HEAD%("Novo: os 4 Chocoleve num kit só","Laranja, maçã, banana e abacaxi com chocolate 70%, em pacotes de 5 ou de 10 fatias.")
e1+=strip("LANÇAMENTO: KIT CHOCOLEVE")+logo(c1)+hero(CAPA,"Kit Chocoleve com laranja, maçã, banana e abacaxi no chocolate 70%",U("/produtos/kit-chocoleve/",c1))
e1+=bloco("Lançamento","Os quatro Chocoleve,","num kit só.","Laranja, maçã, banana e abacaxi, cada fruta desidratada na nossa produção e depois banhada no chocolate 70%. Agora vêm juntas, um pacote de cada sabor, para provar todas ou presentear.",sabores()+'<div style="height:22px;line-height:22px;">&nbsp;</div>'+btn("Conhecer o kit",U("/produtos/kit-chocoleve/",c1)))
e1+=titulo("Dois tamanhos","Escolha o seu kit,","de 20 ou 40 fatias.")
e1+=tam_cards(c1)
e1+=f'<tr><td style="padding:16px 24px 0 24px;{F}font-size:14px;line-height:21px;color:{MUT};">Os dois tamanhos estão na mesma página: é só escolher entre pacotes de 5 ou de 10 fatias antes de comprar.</td></tr>'
e1+=prazos(c1)+rodape(c1,NOTA)

# E2 detalhado 11/12
c2="dez11-kit-chocoleve"
e2=HEAD%("O que vem dentro do Kit Chocoleve","Quatro frutas, um chocolate 70%: veja o que vem no kit e como cada uma é feita.")
e2+=strip("SUL, SUDESTE E DF: PEÇA ATÉ DOMINGO, 13/12")+logo(c2)+hero(MANU,"Laranja sendo banhada no chocolate 70% na produção da Chef",U("/produtos/kit-chocoleve/",c2))
e2+=bloco("Kit Chocoleve","O que vem","dentro do kit.","São 4 pacotes, um de cada sabor. No kit de 20 fatias, cada pacote tem 5. No de 40, cada pacote tem 10. Todas as frutas passam pelo mesmo cuidado na nossa produção.",sabores())
e2+=titulo("Os quatro sabores","Um jeito diferente","em cada fruta.")
e2+=sabor_cards(c2)
e2+=titulo("Como é feito","Da fruta ao chocolate,","sem pressa.")
e2+=passos([("01","A fruta é fatiada","Laranja, maçã, banana e abacaxi chegam inteiros e são cortados aqui."),("02","Desidrata até ficar crocante","Primeiro a fruta seca, sem conservantes, até ganhar a crocância."),("03","Vai para o chocolate 70%","Só depois ela recebe o chocolate, à mão, e é embalada para você.")])
e2+=titulo("Dois tamanhos","20 ou 40 fatias,","na mesma página.","26px 24px 0 24px")+tam_cards(c2)
e2+=prazos(c2)+rodape(c2,NOTA)

# E3 Pix 13/12
c3="dez13-kit-chocoleve-pix"
e3=HEAD%("No Pix, o Kit Chocoleve sai por R$ 148,20","Pagando no Pix, os 5% de desconto aparecem sozinhos. Hoje é o último dia para Sul, Sudeste e DF.")
e3+=strip("HOJE É O ÚLTIMO DIA PARA SUL, SUDESTE E DF RECEBEREM ATÉ O NATAL")+logo(c3)+hero(CAPA,"Kit Chocoleve com laranja, maçã, banana e abacaxi no chocolate 70%",U("/produtos/kit-chocoleve/",c3))
pixtab=f'''<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="margin-top:22px;"><tr><td class="pz" style="padding:12px 0;{F}font-size:15px;color:#f6efe9;border-top:1px solid rgba(223,174,88,.45);">Kit 20 fatias</td><td class="pz" align="right" style="padding:12px 0;{F}font-size:13px;color:#ead9cf;border-top:1px solid rgba(223,174,88,.45);white-space:nowrap;"><span style="text-decoration:line-through;">R$ 156</span>&nbsp;&nbsp;<b style="font-size:18px;color:{GOLD};">R$ 148,20</b></td></tr><tr><td class="pz" style="padding:12px 0;{F}font-size:15px;color:#f6efe9;border-top:1px solid rgba(223,174,88,.45);border-bottom:1px solid rgba(223,174,88,.45);">Kit 40 fatias</td><td class="pz" align="right" style="padding:12px 0;{F}font-size:13px;color:#ead9cf;border-top:1px solid rgba(223,174,88,.45);border-bottom:1px solid rgba(223,174,88,.45);white-space:nowrap;"><span style="text-decoration:line-through;">R$ 180</span>&nbsp;&nbsp;<b style="font-size:18px;color:{GOLD};">R$ 171,00</b></td></tr></table><div style="height:22px;line-height:22px;">&nbsp;</div>'''+btn("Comprar com Pix",U("/produtos/kit-chocoleve/",c3))
e3+=bloco("5% de desconto no Pix","No Pix, o kit","sai por R$ 148,20.","Escolha Pix na hora de pagar e os 5% saem sozinhos, sem cupom. Vale para os dois tamanhos do Kit Chocoleve.",pixtab)
e3+=titulo("Os dois tamanhos","Preço no Pix,","já calculado.")+tam_cards(c3,pix=True)
e3+=passos([("01","Escolha o tamanho","Na página do kit, toque em 20 ou 40 fatias."),("02","Finalize a compra","Preencha o endereço e confira o frete."),("03","Pague com Pix","O desconto de 5% aparece sozinho no valor final.")])
e3+=prazos(c3)+rodape(c3,NOTA)
for n,h in (("e1.html",e1),("e2.html",e2),("e3.html",e3)): open(n,"w").write(h)
print(len(e1),len(e2),len(e3))
