# pos-processamento do pacote: troca arquivos do Supabase pelos mesmos arquivos hospedados na Nuvemshop (30/11/2026)
import sys
p='dist/pack.js'; s=open(p).read(); n0=s
M='https://acdn-us.mitiendanube.com/stores/005/060/752/media/'
R=[
 ('"DfA8ngoRIJ0","DexfLJjFBKK","DevBWA9vMSy","DesgLzMhno8","DesSCPrxVqa","DehEYI2kRl3"',
  '"9977468e-chat-e23e3c729313","09f9d5a5-chat-7fefeb130f9e","51f66d1f-chat-f280ecf3944f","6147826f-chat-74ff2c9dc785","748d4c70-chat-ffa769887a87","72c2b256-chat-53ddbf7c9a73"'),
 ("https://dzmlyrkzcdqicwfmxnxd.supabase.co/storage/v1/render/image/public/recortes/insta/'+e+'.jpg?width=300&amp;height=400&amp;resize=cover&amp;quality=70", M+"'+e+'/avif/320.avif"),
 ("https://dzmlyrkzcdqicwfmxnxd.supabase.co/storage/v1/object/public/recortes/insta/'+e+'.jpg", M+"'+e+'/avif/600.avif"),
 ("https://dzmlyrkzcdqicwfmxnxd.supabase.co/storage/v1/render/image/public/cml-fotos/chocoleve-cafe-da-manha.jpg?width=640", M+"679f214d-chat-bfc28502130d/avif/640.avif"),
 ("https://dzmlyrkzcdqicwfmxnxd.supabase.co/storage/v1/object/public/cml-fotos/chocoleve-cafe-da-manha.jpg", M+"679f214d-chat-bfc28502130d/source.jpg"),
]
for a,b in R:
    c=s.count(a)
    if c!=1: sys.exit('pos.py: esperava 1 ocorrencia, achei %d: %s'%(c,a[:70]))
    s=s.replace(a,b)
open(p,'w').write(s); print('pos.py ok', len(n0), len(s))
