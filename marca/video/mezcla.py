# python mezcla.py <carpeta de efectos> <canción>: efectos en su cuadro, canción con un golpe en el clic (6,95 s), y mezcla final.
import subprocess as s,sys,numpy as np,os
fx,song=sys.argv[1:3]; SR=48000; D=24; H=os.path.expanduser('~/.claude/skills/')
def load(f,ch=2,sr=SR): return np.frombuffer(s.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(sr),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,ch).copy()
def save(f,x): s.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',f],input=x.astype(np.float32).tobytes(),check=True)
o=np.zeros((SR*D,2),np.float32)
def put(f,t,db,cut=None):
    x=load(fx+'/'+f); p=int(np.abs(x).sum(1).argmax()); x=x/np.abs(x).max()*10**(db/20)
    if cut: x=x[:int(cut*SR)]; k=int(.08*SR); x[-k:]*=np.linspace(1,0,k)[:,None]
    a=int(t*SR)-p; b=max(0,-a); a=max(0,a); x=x[b:b+SR*D-a]; o[a:a+len(x)]+=x
for t in (6.95,14.75,17.75): put('click-crisp.wav',t,-9)
for t,db in ((9.3,-10),(16.5,-10),(19.75,-9),(23.65,-14)): put('whoosh-deep.wav',t,db)
c=load('salida/campanas.wav'); o[:len(c)]+=c[:len(o)]*.9; save('salida/efectos.wav',np.clip(o,-1,1))
m=load(song); e=np.sqrt((m[:SR*60].mean(1).reshape(-1,480)**2).mean(1)); on=np.maximum(0,np.diff(e,prepend=0))
best=max(range(int(12/.01),int(40/.01)),key=lambda i:on[i:i+2].max()); d=best*.01-6.95; print('canción desde',round(d,2),'s')
x=m[int(d*SR):int((d+D)*SR)]; k=int(1.3*SR); x[-k:]*=np.linspace(1,0,k)[:,None]**1.5; x[:4800]*=np.linspace(0,1,4800)[:,None]; save('salida/musica.wav',x)
def run(*a):
    r=s.run(['node',*a],capture_output=True,text=True,encoding='utf8'); print((r.stdout+r.stderr).strip()[-700:]); r.check_returncode()
run(H+'audio/voz/voz.mjs','montar','guion-en.json','voz-en')
run(H+'videos/edicion/mezclar.mjs','salida/final.wav','--dura',str(D),'--voz','voz-en/voz.wav','--musica','salida/musica.wav','--efectos','salida/efectos.wav','--nivel-musica=-23','--nivel-efectos=-24')
s.run(['ffmpeg','-v','error','-y','-i','salida/mudo.mp4','-i','salida/final.wav','-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-metadata:s:a:0','language=eng','-t',str(D),'-movflags','+faststart','../../docs/film-en.mp4'],check=True)
