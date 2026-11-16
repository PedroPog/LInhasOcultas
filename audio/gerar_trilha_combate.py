# Trilha de combate de Linhas Ocultas - Re menor, 140 BPM, loop continuo de 24 compassos (~41 s).
# Camadas: baixo em semicolcheias, bateria estilo taiko, cordas em staccato, metais na melodia (parte B),
# drone grave com clusters dissonantes, tique-taque de relogio (o tempo do museu) e sino metalico.
import numpy as np, wave, sys

SR = 44100
BPM = 140
BEAT = 60 / BPM
BAR = 4 * BEAT
NBARS = 24
TOTAL = NBARS * BAR
N = int(TOTAL * SR)
rng = np.random.default_rng(7)
mix = np.zeros((N, 2))

def midi(n): return 440.0 * 2 ** ((n - 69) / 12)
def env_adsr(n, a, d, s, r, sus_len):
    A, D, R = int(a * SR), int(d * SR), int(r * SR); S = max(0, sus_len - A - D)
    e = np.concatenate([np.linspace(0, 1, A, False), np.linspace(1, s, D, False), np.full(S, s), np.linspace(s, 0, R)])
    return e[:n] if len(e) >= n else np.pad(e, (0, n - len(e)))
def saw(f, t): return 2 * ((f * t) % 1) - 1
def square(f, t, pw=0.5): return np.where((f * t) % 1 < pw, 1.0, -1.0)
def lowpass(x, cut):
    a = np.exp(-2 * np.pi * cut / SR); y = np.empty_like(x); acc = 0.0
    for i in range(len(x)): acc = (1 - a) * x[i] + a * acc; y[i] = acc
    return y
def lp_fast(x, cut):  # filtro de 1 polo vetorizado (duas passadas via fft para nao ficar lento)
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / np.sqrt(1 + (f / cut) ** 4), len(x))
def hp_fast(x, cut):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X * (f / cut) ** 2 / np.sqrt(1 + (f / cut) ** 4), len(x))
def add(sig, t0, gain=1.0, pan=0.0):
    i = int(t0 * SR) % N
    L, R = gain * np.cos((pan + 1) * np.pi / 4), gain * np.sin((pan + 1) * np.pi / 4)
    n = len(sig)
    for start in range(0, n, N):           # da a volta no fim (loop sem emenda)
        seg = sig[start:start + N]; j = (i + start) % N
        k = min(len(seg), N - j)
        mix[j:j + k, 0] += seg[:k] * L; mix[j:j + k, 1] += seg[:k] * R
        if k < len(seg):
            mix[:len(seg) - k, 0] += seg[k:] * L; mix[:len(seg) - k, 1] += seg[k:] * R

# ---------------------------------------------------------------- harmonia
D, E, F, G, A_, Bb, C, Cs = 62, 64, 65, 67, 69, 70, 72, 73   # Re4...
ACORDES = {'Dm': [50, 57, 62, 65], 'Bb': [46, 58, 62, 65], 'C': [48, 55, 60, 64], 'Gm': [43, 58, 62, 67],
           'A': [45, 57, 61, 64], 'A7b9': [45, 57, 61, 67, 70]}
PROG = ['Dm', 'Dm', 'Bb', 'C', 'Dm', 'Dm', 'Gm', 'A',          # A  (1-8)
        'Dm', 'Dm', 'Bb', 'C', 'Dm', 'Bb', 'Gm', 'A7b9',       # A' (9-16)
        'Gm', 'A', 'Dm', 'Bb', 'Gm', 'A', 'Bb', 'A7b9']        # B  (17-24): metais
RAIZ = {'Dm': 38, 'Bb': 34, 'C': 36, 'Gm': 31, 'A': 33, 'A7b9': 33}

# ---------------------------------------------------------------- baixo em semicolcheias
s16 = BEAT / 4
for b, ac in enumerate(PROG):
    r = RAIZ[ac]
    padrao = [0, 0, 12, 0, 0, 0, 12, 0, 0, 0, 12, 0, 7, 0, 12, 10] if b % 4 != 3 else [0, 0, 12, 0, 0, 12, 0, 12, 7, 7, 12, 7, 10, 10, 12, 13]
    for k, iv in enumerate(padrao):
        n = int(s16 * 0.9 * SR); t = np.arange(n) / SR
        f = midi(r + iv)
        x = 0.6 * saw(f, t) + 0.5 * square(f / 2, t, 0.4)
        x = lp_fast(x * env_adsr(n, 0.003, 0.05, 0.55, 0.03, n - int(0.03 * SR)), 520 + 380 * (k % 4 == 0))
        add(x, b * BAR + k * s16, 0.17 * (1.15 if k % 4 == 0 else 0.9))

# ---------------------------------------------------------------- bateria (taiko, caixa, chimbal, viradas)
def kick():
    n = int(0.45 * SR); t = np.arange(n) / SR
    f = 46 + 110 * np.exp(-t * 30)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7) + 0.25 * rng.normal(0, 1, n) * np.exp(-t * 90)
def taiko(pitch=1.0):
    n = int(0.7 * SR); t = np.arange(n) / SR
    f = (90 + 60 * np.exp(-t * 18)) * pitch
    corpo = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6)
    pele = lp_fast(rng.normal(0, 1, n), 900) * np.exp(-t * 22) * 2.5
    return np.tanh(1.6 * (corpo + pele))
def caixa():
    n = int(0.3 * SR); t = np.arange(n) / SR
    return 0.55 * np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25) + hp_fast(rng.normal(0, 1, n), 1800) * np.exp(-t * 16) * 0.8
def chimbal(aberto=False):
    n = int((0.25 if aberto else 0.05) * SR); t = np.arange(n) / SR
    return hp_fast(rng.normal(0, 1, n), 7000) * np.exp(-t * (14 if aberto else 80))
K, TK, TKa, SN, HH, HHo = kick(), taiko(), taiko(0.75), caixa(), chimbal(), chimbal(True)
for b in range(NBARS):
    t0 = b * BAR
    B = b >= 16
    for pos in ([0, 1.5, 2.5] if not B else [0, 0.75, 1.5, 2, 2.5, 3.25]): add(K, t0 + pos * BEAT, 0.42)
    for pos in (1, 3): add(SN, t0 + pos * BEAT, 0.40, 0.05); add(TK, t0 + pos * BEAT, 0.22, -0.2)
    hats = np.arange(0, 4, 0.5 if not B else 0.25)
    for h in hats: add(HH, t0 + h * BEAT, 0.05 if (h * 2) % 2 else 0.07, 0.35)
    add(HHo, t0 + 3.5 * BEAT, 0.05, 0.35)
    if b % 4 == 3:   # virada de taiko no fim de cada frase
        for k, pos in enumerate([2, 2.5, 2.75, 3, 3.25, 3.5, 3.75]):
            add(TK if k % 2 else TKa, t0 + pos * BEAT, 0.26 + 0.03 * k, -0.5 + k * 0.15)
    if b % 8 == 0:   # prato no inicio de cada secao
        n = int(1.8 * SR); t = np.arange(n) / SR
        add(hp_fast(rng.normal(0, 1, n), 5000) * np.exp(-t * 2.2), t0, 0.09, 0.2)

# ---------------------------------------------------------------- cordas em staccato (colcheias)
for b, ac in enumerate(PROG):
    notas = [n + 12 for n in ACORDES[ac][1:]]
    for k in range(8):
        if k in (3, 7) and b % 2 == 0: continue
        n = int(BEAT * 0.32 * SR); t = np.arange(n) / SR
        x = sum(saw(midi(m) * (1 + 0.003 * j), t) for j, m in enumerate(notas))
        x = lp_fast(x * env_adsr(n, 0.004, 0.08, 0.3, 0.05, n - int(0.05 * SR)), 2600)
        acento = 1.3 if k in (0, 3, 6) else 0.85
        add(x, b * BAR + k * BEAT / 2, 0.16 * acento, -0.45 if k % 2 else 0.45)

# ---------------------------------------------------------------- drone grave + clusters dissonantes
for sec in range(0, NBARS, 4):
    n = int(4 * BAR * SR); t = np.arange(n) / SR
    x = (saw(midi(26), t) + saw(midi(26) * 1.004, t) + 0.6 * saw(midi(33), t)) * (0.7 + 0.3 * np.sin(2 * np.pi * 5.5 * t))
    x = lp_fast(x, 300) * env_adsr(n, 0.4, 0.5, 0.8, 0.6, n - int(0.6 * SR))
    add(x, sec * BAR, 0.035)
for b in (7, 15, 23):  # cluster crescendo no fim das secoes
    n = int(BAR * SR); t = np.arange(n) / SR
    x = sum(saw(midi(m), t) for m in (73, 74, 75, 77)) * (t / t[-1]) ** 2
    add(lp_fast(x, 1800), b * BAR, 0.10, 0.0)

# ---------------------------------------------------------------- metais: melodia na parte B (compassos 17-24) e motivo nas partes A
def metal(nota, dur, gain, t0, pan=0.0):
    n = int(dur * SR); t = np.arange(n) / SR
    vib = 1 + 0.004 * np.sin(2 * np.pi * 5.2 * t) * np.clip(t * 3, 0, 1)
    f = midi(nota) * vib
    ph = np.cumsum(f) / SR
    x = 0.7 * (2 * (ph % 1) - 1) + 0.4 * np.where((ph * 2) % 1 < 0.5, 1, -1)
    x = lp_fast(x * env_adsr(n, 0.04, 0.15, 0.75, 0.12, n - int(0.12 * SR)), 1900)
    add(np.tanh(1.4 * x), t0, gain, pan)
MOTIVO = [(62, 1.5), (65, 0.5), (64, 1), (61, 1)]                 # Re Fa Mi Do#: pergunta tensa
for b in (0, 4, 8, 12):
    t0 = b * BAR + 2 * BEAT
    for nota, dur in MOTIVO:
        metal(nota - 12, dur * BEAT * 0.95, 0.30, t0, -0.25); t0 += dur * BEAT
MELODIA = [(74, 1), (74, .5), (75, .5), (74, 1), (72, 1),  (73, 2), (69, 2),          # Gm | A
           (77, 1.5), (76, .5), (74, 1), (73, 1),  (74, 2), (70, 2),                  # Dm | Bb
           (79, 1), (77, .5), (75, .5), (74, 1), (72, 1),  (73, 1.5), (76, .5), (79, 2),  # Gm | A
           (77, 1), (75, 1), (74, 1), (72, 1),  (73, 3), (69, 1)]                     # Bb | A7b9
t0 = 16 * BAR
for nota, dur in MELODIA:
    metal(nota - 12, dur * BEAT * 0.97, 0.42, t0, 0.15); metal(nota - 24, dur * BEAT * 0.97, 0.16, t0, -0.15)
    t0 += dur * BEAT

# ---------------------------------------------------------------- relogio do museu e sino
def tique(alto):
    n = int(0.03 * SR); t = np.arange(n) / SR
    return hp_fast(rng.normal(0, 1, n), 3000) * np.exp(-t * 300) + 0.4 * np.sin(2 * np.pi * (2400 if alto else 1800) * t) * np.exp(-t * 200)
TQ, TC = tique(True), tique(False)
for b in range(NBARS):
    for k in range(4): add(TQ if k % 2 == 0 else TC, b * BAR + (k + 0.5) * BEAT, 0.16, 0.6)
def sino():
    n = int(3 * SR); t = np.arange(n) / SR
    mod = np.sin(2 * np.pi * 440 * 1.41 * t) * 3 * np.exp(-t * 2)
    return np.sin(2 * np.pi * 440 * t + mod) * np.exp(-t * 1.4)
SI = sino()
for b in (0, 8, 16): add(SI, b * BAR, 0.22, -0.4)

# ---------------------------------------------------------------- reverb (convolucao com ruido decaindo) e master
ir_n = int(1.6 * SR); ti = np.arange(ir_n) / SR
for ch in range(2):
    ir = rng.normal(0, 1, ir_n) * np.exp(-ti * 3.2); ir[0] = 0; ir /= np.sqrt((ir ** 2).sum())
    wet = np.fft.irfft(np.fft.rfft(mix[:, ch], 2 * N) * np.fft.rfft(ir, 2 * N), 2 * N)
    wet = wet[:N] + wet[N:2 * N]                     # cauda volta para o inicio: loop sem emenda
    mix[:, ch] += 0.28 * lp_fast(wet, 5000)
mix = np.tanh(1.25 * mix / np.max(np.abs(mix)) * 1.1)
mix = mix / np.max(np.abs(mix)) * 0.89
out = sys.argv[1]
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype('<i2').tobytes())
print('ok', out, f'{TOTAL:.1f}s')
