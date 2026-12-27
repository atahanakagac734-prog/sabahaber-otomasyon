import sys,json,subprocess,re,os
R='animasyon/2b/avatar';sys.path.insert(0,R)
import uret as U
D=''+os.path.dirname(os.path.abspath(__file__))+'/';O='/mnt/project-files/deneme/2026-12-27-kaan-3d/'
import os;os.makedirs(O,exist_ok=True)
v=json.load(open(D+'video.json'));k=json.load(open('/tmp/k3/ses/kon.json'));p={a:tuple(b) for a,b in json.load(open('/tmp/k3/ses/parca.json')).items()};z={c['ad']:c for c in k['cumle']}
def an(q):
    a,i,o=re.match(r'(\w+):(\d+)([+-][\d.]+)?$',q).groups();return max(0,z[a]['k'][int(i)]['b']+float(o or 0))
print(U.bulten_ritim.ses_yap('/tmp/k3/ses.wav',k['sure'],v['tohum'],[(an(o[0]),*o[1:]) for o in v['sesler']],v['muzik'],(),p))
subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','30','-i','/tmp/k3/tam/f%04d.jpg','-i','/tmp/k3/ses.wav','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-preset','medium','-crf','19','-maxrate','14M','-bufsize','20M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-af','loudnorm=I=-14:TP=-1.5','-ar','48000','-c:a','aac','-b:a','192k','-t',str(k['sure']),'-movflags','+faststart',O+'kaan-3d.mp4'],check=True)
