"""Mono 48 kHz effects. No spatial panning that discloses object position."""
import numpy as np, wave
S=48000
def sound(k,f,r):
    t=np.arange(int(S*(3.76 if k in ('reverse','pass') else 1.7)))/S
    noise=r.standard_normal(t.size)
    tau=np.pi*2
    def tone(freq,decay,phase=0):
        return np.sin(tau*freq*t+phase)*np.exp(-t/decay)
    if k in ['pass','reverse']:
        x=t-1.88
        h=f*(1+(.18 if k=='reverse' else -.18)*np.tanh(3*x))
        a=tau*np.cumsum(h)/S
        z=(np.sin(a)+.19*np.sin(2*a)+.1*np.sin(3*a))/(1+1.6*x*x)
    elif k=='grains':
        z=np.diff(noise,prepend=0)*np.clip(r.standard_normal(t.size),-.9,.9)*np.exp(-((t-.103)/.062)**2)*.46
    elif k=='coins':
        z=0*t
        for m in range(7):
            u=t-r.uniform(0,.15)
            z+=np.where(u>=0,np.exp(-np.maximum(u,0)/.033)*(.8*np.sin(tau*r.uniform(1550,3600)*u)+.26*noise),0)
    elif k in ('bell','brass'):
        z=tone(f,.37)+.39*tone(2.71*f,.24)+.25*tone(3.93*f,.13)+.18*tone(.51*f,.41)+.15*noise*np.exp(-t*130)
    elif k=='piano':
        z=sum(tone(f*m*(1+.00009*m*m),.46/m**.55)/m**1.23 for m in range(1,10))
        z=(z+.15*tone(f*1.003,.52)+.066*noise*np.exp(-t*95))*np.exp(-np.maximum(0,t-.45)*20)
    elif k in ('drum','step'):
        z=tone(f,.113,5*(1-np.exp(-t*69)))+.27*noise*np.exp(-t*79)
        if k=='step':z+=.35*tone(710,.041)+.23*tone(2310,.035)
    else:z=tone(f,.053)+.47*tone(f*1.51,.026)+.3*noise*np.exp(-t*87)
    z*=np.minimum(1,t*900)*np.minimum(1,(t[-1]-t)*22)
    return z/max(abs(z))*(1.7 if k in ('grains','coins') else 1)
def render_sound(c,path):
    r=np.random.default_rng(407)
    a=np.zeros(round(S*c['duration']))
    for time,k,f,v in c['cues']:
        wavelet=sound(k,f,r)
        for delay,gain in [(0,1),(.029,.086),(.046,.064),(.068,.044)]:
            i=round((time+delay)*S);end=min(len(a),i+len(wavelet))
            a[i:end]+=gain*v*wavelet[:end-i]
    a*=.82/max(.75,max(abs(a)))
    with wave.open(str(path),'wb') as w:
        w.setparams((1,2,S,0,'NONE',''))
        w.writeframes((a*32767).astype('<i2').tobytes())
