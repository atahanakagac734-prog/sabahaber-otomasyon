import sys,json,os
R='animasyon/2b/avatar';sys.path.insert(0,R)
import uret as U
s,hz=U.s,U.hz
v=json.load(open(sys.argv[1]));kl=sys.argv[2];os.makedirs(kl,exist_ok=True)
par=[(p['ad'],U.coz(p['metin'])) for p in v['seslendirme']];ara={p['ad']:p.get('ara',.24) for p in v['seslendirme']}
RJ=kl+'/r.json'   # dikkat: sesler yerinde hızlandırılır, yeniden çalıştırmadan önce klasörü sil
r=json.load(open(RJ)) if os.path.exists(RJ) else s.parcalari_uret({a:s.okunus(' '.join(w for _,o,_ in t for w in o)) for a,t in par},kl+'/ses',None,{a:U.YONERGE for a,_ in par[1:]})
assert r
json.dump(r,open(RJ,'w'))
t=.1;kon={};cum=[]
for ad,tok in par:
    y=r[ad][0];d=s.hizlandir(y,v.get('hiz_kanca',s.HIZ_TABAN) if ad=='s1' else v.get('hiz',s.HIZ_GOVDE))
    kel,_,_=hz.hizala(y,[w for _,o,_ in tok for w in o]);i=0;ks=[]
    for e,o,sf in tok:
        ks.append({'m':e,'b':round(t+kel[i][0],3),'s':round(t+kel[i+len(o)-1][1],3),'p':sf});i+=len(o)
    kon[ad]=(t,y,d);cum.append({'ad':ad,'b':round(t,3),'s':round(t+d,3),'k':ks});t+=d+ara[ad]
sure=round((t-ara[par[-1][0]]+v['son_bosluk'])*30)/30
json.dump({'cumle':cum,'sure':sure},open(kl+'/kon.json','w'),ensure_ascii=False);json.dump(kon,open(kl+'/parca.json','w'))
for c in cum:print(c['ad'],c['b'],c['s'],[(k['m'],k['b']) for k in c['k']])
print(sure)
