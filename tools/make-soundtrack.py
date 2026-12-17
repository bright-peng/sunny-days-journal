"""Rebuild the original loop 《晴日慢信》 (NumPy and ffmpeg)."""
from pathlib import Path
import subprocess, tempfile, wave
import numpy as np

RATE = 44100
BEAT = 60 / 92
bars = [
    (48, (60,64,67,71), (76,None,79,81,79,None,76,74)),
    (45, (57,60,64,67), (72,None,76,79,81,None,84,None)),
    (41, (57,60,65,69), (81,79,77,None,76,None,72,74)),
    (43, (55,59,62,69), (74,None,79,77,74,None,71,None)),
    (40, (55,60,64,67), (72,None,74,76,79,76,None,74)),
    (45, (57,60,64,71), (76,None,72,71,69,None,None,72)),
    (38, (53,57,60,65), (74,77,None,81,77,None,76,74)),
    (43, (55,59,62,67), (71,None,74,77,79,None,None,78)),
    (48, (60,64,67,72), (79,None,84,83,81,None,79,76)),
    (43, (55,59,62,67), (74,None,79,81,79,None,74,None)),
    (45, (57,60,64,67), (76,None,81,84,86,None,84,81)),
    (40, (55,59,64,67), (79,None,76,74,71,None,74,None)),
    (41, (57,60,65,69), (72,76,77,None,81,None,79,77)),
    (38, (53,57,60,65), (76,None,74,72,69,None,72,74)),
    (43, (55,59,62,65), (74,None,77,79,77,74,None,71)),
    (48, (55,60,64,74), (72,None,76,None,74,None,72,None)),
]
n = int(round(len(bars) * 4 * BEAT * RATE))
mix = np.zeros((n,2))
def note(pitch, start, length, gain, pan, bell=False):
    t = np.arange(int(length * RATE)) / RATE
    f = 440 * 2 ** ((pitch - 69) / 12)
    x = 2*np.pi*f*t
    if bell:
        body = np.sin(x)*np.exp(-2.8*t) + .14*np.sin(2.01*x)*np.exp(-7*t)
    else:
        body = (.85*np.sin(x)*np.exp(-1.9*t) +
                .28*np.sin(2.003*x)*np.exp(-3.2*t) +
                .12*np.sin(3.012*x)*np.exp(-6*t) +
                .07*np.sin(4.025*x)*np.exp(-10*t))
    sig = gain * body * (1-np.exp(-t*170)) * np.minimum(1,(length-t)*9)
    i = (int(round(start * RATE)) + np.arange(len(t))) % n
    mix[i,0] += sig * np.sqrt(1-pan)
    mix[i,1] += sig * np.sqrt(pan)

for bi,(bass,chord,mel) in enumerate(bars):
    t = bi*4*BEAT
    note(bass,t,2.2,.18,.32)
    for p, beat, gain in [(0,.5,.095),(1,1,.07),(2,1.5,.085),
                           (1,2.5,.075),(3,3,.072),(2,3.5,.06)]:
        note(chord[p],t+beat*BEAT,1.1,gain,.30+p*.12)
    for j,pitch in enumerate(mel):
        if pitch is not None:
            note(pitch,t+j*BEAT/2+.014,1.45,.19 if j % 2 == 0 else .14,.62)
            if bi in {1,5,8,10,12} and j in {2,4,6}:
                note(pitch+12,t+j*BEAT/2+.030,1.0,.026,.74,True)
original=mix.copy()
for lag, gain in [(0.038,.12),(.079,.10),(.123,.075),(.198,.06),(.291,.035),(.365,.025)]:
    mix+=np.roll(original[:,::-1],int(RATE*lag),axis=0)*gain
mix*=.57/np.max(np.abs(mix))
out=Path(__file__).resolve().parents[1]/"assets"/"spring.mp3"
with tempfile.TemporaryDirectory() as d:
    wav = Path(d)/"mix.wav"
    with wave.open(str(wav),"wb") as w:
        w.setparams((2,2,RATE,n,"NONE","not compressed"))
        w.writeframes(np.int16(mix*32767).tobytes())
    subprocess.run(["ffmpeg","-v","error","-y","-i",str(wav),"-codec:a","libmp3lame","-b:a","48k",
                    "-metadata","title=晴日慢信","-metadata","album=晴日手记",str(out)],check=True)
