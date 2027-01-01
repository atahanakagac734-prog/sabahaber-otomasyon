# python3 birles.py <ses klasörü> <kare klasörü> <çıktı klasörü>  (depo kökünden)
import sys,json,subprocess,re,os
sys.path.insert(0,'animasyon/2b/avatar')
import uret as U
D=os.path.dirname(os.path.abspath(__file__))+'/';S,F,O=sys.argv[1:4];os.makedirs(O,exist_ok=True)
v=json.load(open(D+'video.json'));k=json.load(open(S+'/kon.json'));p={a:tuple(b) for a,b in json.load(open(S+'/parca.json')).items()};z={c['ad']:c for c in k['cumle']}
def an(q):
    a,i,o=re.match(r'(\w+):(\d+)([+-][\d.]+)?$',q).groups();return max(0,z[a]['k'][int(i)]['b']+float(o or 0))
m=U.bulten_ritim.ses_yap(S+'/son.wav',k['sure'],v['tohum'],[(an(o[0]),*o[1:]) for o in v['sesler']],v['muzik'],(),p);print(m)
U.bulten_ritim.muzik_kutuphane.atif_yaz(m,O)
if F!='-':subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i',F+'/f%04d.jpg','-i',S+'/son.wav','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','medium','-crf','18','-maxrate','16M','-bufsize','24M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','afade=t=out:st='+str(k['sure']-.6)+':d=0.6:curve=hsin,loudnorm=I=-14:TP=-2,aresample=192000,alimiter=limit=0.7:level=false:attack=2:release=60,aresample=48000','-ar','48000','-c:a','aac','-b:a','192k','-t',str(k['sure']),'-movflags','+faststart',O+'/video.mp4'],check=True)
