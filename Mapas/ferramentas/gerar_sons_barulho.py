import numpy as np, wave, os, sys

SR = 44100
OUT = sys.argv[1]
rng = np.random.default_rng(14)


def t(d):
    return np.arange(int(SR * d)) / SR


def env(n, a=0.002, decay=20.0):
    x = np.arange(n) / SR
    e = np.exp(-x * decay)
    na = max(1, int(SR * a))
    e[:na] *= np.linspace(0, 1, na)
    return e


def passa_baixa(x, corte):
    f = np.fft.rfft(x)
    fr = np.fft.rfftfreq(len(x), 1 / SR)
    f[fr > corte] = 0
    return np.fft.irfft(f, len(x))


def faixa(x, lo, hi):
    f = np.fft.rfft(x)
    fr = np.fft.rfftfreq(len(x), 1 / SR)
    f[(fr < lo) | (fr > hi)] = 0
    return np.fft.irfft(f, len(x))


def save(name, x, vol):
    x = x / (np.max(np.abs(x)) + 1e-9) * vol
    fade = int(SR * 0.004)
    x[-fade:] *= np.linspace(1, 0, fade)
    with wave.open(os.path.join(OUT, name), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
    print(name, '%.2fs' % (len(x) / SR))


# passo andando: batida abafada no piso de madeira
n = int(SR * 0.09)
baque = np.sin(2 * np.pi * 95 * t(0.09)) * env(n, 0.002, 45)
atrito = passa_baixa(rng.standard_normal(n), 900) * env(n, 0.001, 70) * 0.5
save('passo.wav', baque + atrito, 0.6)

# passo correndo: batida mais forte + estalo do sapato no piso
n = int(SR * 0.13)
baque = np.sin(2 * np.pi * 80 * t(0.13)) * env(n, 0.001, 30)
estalo = faixa(rng.standard_normal(n), 1200, 5000) * env(n, 0.0005, 90) * 0.7
rangido = np.sin(2 * np.pi * (420 + 160 * t(0.13)) * t(0.13)) * env(n, 0.01, 40) * 0.15
save('passo_corrida.wav', baque + estalo + rangido, 0.9)

# vigia ouviu: "hm?" (duas notas subindo, voz grave)
def voz(f0, f1, d, vib=5):
    tt = t(d)
    f = np.linspace(f0, f1, len(tt)) + 4 * np.sin(2 * np.pi * vib * tt)
    fase = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(fase) + 0.5 * np.sin(2 * fase) + 0.25 * np.sin(3 * fase)
    a = np.minimum(1, tt / 0.03) * np.minimum(1, (d - tt) / 0.06)
    return passa_baixa(s * a, 1800)


hm = np.concatenate([voz(140, 135, 0.18), np.zeros(int(SR * 0.04)), voz(135, 215, 0.28)])
save('vigia_ouviu.wav', hm, 0.7)

# apito do vigia (trinado agudo, duas sopradas)
def apito(d):
    tt = t(d)
    trinado = 1 + 0.5 * (np.sign(np.sin(2 * np.pi * 26 * tt)) + 1) / 2
    f = 2650 + 180 * trinado
    fase = 2 * np.pi * np.cumsum(f) / SR
    sopro = faixa(rng.standard_normal(len(tt)), 2000, 6000) * 0.25
    a = np.minimum(1, tt / 0.02) * np.minimum(1, (d - tt) / 0.05)
    return (np.sin(fase) + sopro) * a


save('apito.wav', np.concatenate([apito(0.22), np.zeros(int(SR * 0.06)), apito(0.55)]), 0.55)
