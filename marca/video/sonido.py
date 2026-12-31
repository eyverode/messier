# The stars' own sound: one soft bell per star, on the frame it is numbered. python sonido.py -> salida/campanas.wav
import numpy as np, wave, math
SR=48000; D=24; o=np.zeros((SR*D+SR*2,2)); rng=np.random.default_rng(3)
noise=lambda i,k:(lambda x:x-math.floor(x))(math.sin(i*91.17+k*217.3)*24634.6)
def bell(t,f,lv,pan,l=.9):
    n=int(l*SR); x=np.arange(n)/SR; w=(np.sin(2*np.pi*f*x)*np.exp(-x*7)+.35*np.sin(2*np.pi*f*2.76*x)*np.exp(-x*14)+.12*np.sin(2*np.pi*f*5.4*x)*np.exp(-x*28))*np.minimum(1,x/.002)
    a=int(t*SR); o[a:a+n,0]+=w*lv*math.cos(pan*math.pi/2); o[a:a+n,1]+=w*lv*math.sin(pan*math.pi/2)
P=[0,2,4,7,9]; hz=lambda k,b=523.25:b*2**((12*(k//5)+P[k%5])/12)
order=sorted(range(45),key=lambda i:noise(i,11))
for k,i in enumerate(order): bell(.25+2.1*(k/45)**.8,hz(int(noise(i,2)*8),392),.045,.15+.7*i/45,.35)   # a tab opens
for i in range(45): bell(7.0+i*.037,hz(i%5+i//5),.10+.05*(i%5==0),.12+.76*i/45)                      # and gets its number
for i in range(3): bell(14.85+i*.13,hz(4+i*2,392),.22,.45+.15*i)
for j,k in enumerate((0,2,4,7)): bell(17.8+j*.06,hz(k,261.6),.24,.6,1.4)
for i in range(5): bell(19.95+i*.09,hz(i*2,392),.2,.4+.1*i,1.4)
bell(21.2,hz(5,392),.25,.5,1.8)
# a small bright room
ir=rng.normal(size=(int(.9*SR),2))*np.exp(-np.arange(int(.9*SR))/SR*6)[:,None]; n=len(o)+len(ir)
wet=np.stack([np.fft.irfft(np.fft.rfft(o[:,c],n)*np.fft.rfft(ir[:,c],n),n) for c in (0,1)],1)[:len(o)]
x=o+.22*wet/np.abs(wet).max()*np.abs(o).max(); x=x[:SR*D]; x*=.7/np.abs(x).max()
w=wave.open('salida/campanas.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
