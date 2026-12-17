"""Generate original stage and evening loops for Sunny Days Journal (NumPy + FFmpeg)."""
from pathlib import Path
import subprocess, tempfile, wave
import numpy as np

RATE=44100
ROOT=Path(__file__).resolve().parents[1]/'assets'
adult=[
 (50,[57,62,66,69],[66,None,69,71,69,None,66,64]),
 (45,[57,61,64,69],[64,None,66,69,71,None,73,None]),
 (47,[59,62,66,69],[74,73,71,None,66,None,69,66]),
 (43,[55,59,62,66],[67,None,69,71,67,None,66,None]),
 (42,[54,57,62,66],[66,69,None,74,73,None,69,66]),
 (40,[55,59,64,67],[67,None,71,74,76,None,74,None]),
 (43,[55,59,62,69],[74,71,69,None,67,69,None,66]),
 (45,[55,57,61,64],[64,None,67,66,64,None,61,None]),
 (50,[57,62,66,69],[69,None,74,76,74,None,73,69]),
 (45,[57,61,64,73],[69,None,73,76,78,None,76,None]),
 (47,[59,62,66,69],[74,73,71,None,74,None,69,66]),
 (43,[55,59,62,66],[67,None,71,69,66,None,64,None]),
 (40,[55,59,64,67],[64,67,71,None,74,None,71,67]),
 (43,[55,59,62,69],[66,None,67,69,71,None,69,None]),
 (45,[57,61,64,67],[73,None,74,73,69,67,None,64]),
 (50,[54,57,62,66],[66,None,69,None,64,None,62,None]),
]
retired=[
 (48,[55,60,64,67],[76,None,74,None,72,None]),
 (47,[55,59,62,67],[71,None,74,None,79,None]),
 (45,[57,60,64,67],[76,None,72,76,79,None]),
 (40,[55,59,64,67],[79,76,None,71,72,None]),
 (41,[53,57,60,64],[72,None,77,None,76,None]),
 (48,[55,60,64,67],[74,None,76,None,72,69]),
 (38,[53,57,60,65],[69,None,72,74,77,None]),
 (43,[55,59,62,67],[74,None,67,None,71,None]),
 (48,[55,60,64,67],[76,None,79,81,84,None]),
 (40,[55,59,64,67],[83,None,79,None,76,None]),
 (45,[57,60,64,69],[76,79,81,None,79,None]),
 (41,[53,57,60,64],[77,None,76,None,72,None]),
 (38,[53,57,60,65],[74,77,None,76,72,None]),
 (43,[55,59,62,67],[71,None,74,77,79,None]),
 (48,[55,60,64,69],[76,79,None,76,74,None]),
 (48,[55,60,64,67],[72,None,None,67,72,None]),
]

def build(bars, beats, bpm, bright, name, file):
 beat=60/bpm
 n=round(len(bars)*beats*beat*RATE)
 mix=np.zeros((n,2),dtype=np.float64)
 def strike(midi,start,length,amp,pan,voice):
  t=np.arange(round(length*RATE))/RATE
  f=440*2**((midi-69)/12)
  s=2*np.pi*f*t
  if voice=='bell':
   body=np.sin(s)*np.exp(-2.5*t)+.22*np.sin(2.004*s)*np.exp(-6*t)+.08*np.sin(4.06*s)*np.exp(-12*t)
  elif voice=='pluck':
   body=np.sin(s)*np.exp(-3.0*t)+.20*np.sin(2.003*s)*np.exp(-5*t)+.12*np.sin(3.006*s)*np.exp(-5.2*t)
  else:
   body=.85*np.sin(s)*np.exp(-1.55*t)+.25*np.sin(2.002*s)*np.exp(-3.5*t)+.114*np.sin(3.006*s)*np.exp(-6.2*t)
  g=amp*body*(1-np.exp(-t*210))*np.minimum(1,np.maximum(0,(length-t)*8))
  at=(np.arange(len(t))+round(start*RATE))%n
  mix[at,0]+=g*np.sqrt(1-pan);mix[at,1]+=g*np.sqrt(pan)
 for i,(bass,chord,melody) in enumerate(bars):
  t=i*beats*beat
  strike(bass,t,2.4,.19,.27,'soft')
  for j,part in enumerate((.48,1.1,1.52,2.08,2.58,3.36) if bright else (.52,1.05,1.56,2.08,2.56)):
   strike(chord[[0,1,2,1,3,2][j]],t+part*beat,1.65,.075 if j%2==0 else .055,.39+(j%3)*.105,'pluck' if bright else 'soft')
  for j,nn in enumerate(melody):
   if nn is None:continue
   st=t+j*beat/2+.012
   strike(nn,st,1.55 if bright else 2.1,.185 if j%2==0 else .147,.62,'soft')
   if (i+j)%5==2: strike(nn+12,st+.015,1.02,.025,.7,'bell')
 orig=mix.copy()
 for lag,gain in [( .062,.13),(.113,.12),(.159,.095),(.243,.074),(.325,.050),(.443,.031)]:
  mix+=np.roll(orig[:,::-1],int(RATE*lag),axis=0)*gain
 mix*=.54/np.max(np.abs(mix))
 with tempfile.TemporaryDirectory() as tmp:
  wav=Path(tmp)/'mix.wav'
  with wave.open(str(wav),'wb') as w:
   w.setparams((2,2,RATE,n,'NONE','not compressed'))
   w.writeframes(np.int16(mix*32767).tobytes())
  subprocess.run(['ffmpeg','-hide_banner','-v','error','-y','-i',str(wav),'-codec:a','libmp3lame','-b:a','48k','-metadata',f'title={name}','-metadata','album=晴日手记',str(ROOT/file)],check=True)

evening=[
 (45,[57,60,64,69],[72,None,76,None,74,None]),
 (41,[53,57,60,65],[72,None,69,72,77,None]),
 (48,[55,60,64,67],[76,79,None,81,79,None]),
 (43,[55,59,62,67],[74,None,72,None,71,None]),
 (45,[57,60,64,69],[72,76,None,79,81,None]),
 (40,[55,59,64,67],[79,None,76,74,71,None]),
 (41,[53,57,60,65],[72,77,None,76,72,None]),
 (43,[55,59,62,67],[74,None,79,77,74,None]),
 (45,[57,60,64,69],[76,None,81,83,84,None]),
 (41,[53,57,60,65],[81,None,77,None,76,None]),
 (48,[55,60,64,67],[79,76,74,None,72,None]),
 (43,[55,59,62,67],[71,None,74,77,79,None]),
 (38,[53,57,60,65],[77,None,74,72,69,None]),
 (40,[55,59,64,67],[71,None,76,None,74,None]),
 (41,[53,57,60,65],[72,76,None,72,69,None]),
 (45,[57,60,64,69],[72,None,76,None,69,None]),
]

if __name__=='__main__':
    build(adult,4,76,True,'给明天留一盏灯','adult-theme.mp3')
    build(retired,3,58,False,'河岸，晚一点见','retired-theme.mp3')
    build(evening,3,62,False,'等风铃响过','evening-theme.mp3')
