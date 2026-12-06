"""Synthesises Funglish's original UI sounds (no samples, no third-party audio).
Run: python3 design-system/scripts/make-sounds.py   (needs numpy; ffmpeg optional for .mp3)"""
import numpy as np, wave, subprocess, shutil, pathlib

SR = 44100
OUT = pathlib.Path(__file__).resolve().parents[2] / 'assets' / 'sounds'
OUT.mkdir(parents=True, exist_ok=True)

def note(freq, dur, harmonics=((1, 1.0), (2, 0.35), (3, 0.12), (4.2, 0.05)), attack=0.004, decay=6.0):
    t = np.arange(int(SR * dur)) / SR
    tone = sum(a * np.sin(2 * np.pi * freq * h * t) for h, a in harmonics)
    env = np.minimum(t / attack, 1) * np.exp(-decay * t)
    return tone * env

def place(track, sig, at):
    i = int(at * SR); track[i:i + len(sig)] += sig[: len(track) - i]

def render(name, length, events, gain=0.8):
    track = np.zeros(int(SR * length))
    for at, sig in events: place(track, sig, at)
    fade = int(SR * 0.02); track[-fade:] *= np.linspace(1, 0, fade)
    track = track / np.max(np.abs(track)) * gain
    pcm = (track * 32767).astype('<i2')
    path = OUT / f'{name}.wav'
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    if shutil.which('ffmpeg'):
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(path), '-b:a', '128k', str(path.with_suffix('.mp3'))], check=True)
    print('wrote', path.name)

bell = ((1, 1.0), (2, 0.5), (3, 0.18), (5.4, 0.06))
soft = ((1, 1.0), (2, 0.15), (3, 0.08))
hz = lambda n: 440 * 2 ** ((n - 69) / 12)   # MIDI note -> Hz

# Correct: Funglish's own "pop-chime": a short upward water-drop glide, then a soft
# marimba-like major-third dyad (A5 + C#6). Woody timbre and a pitch glide, so it
# does not resemble any other app's two-note bell.
def glide(f0, f1, dur, decay=22.0):
    t = np.arange(int(SR * dur)) / SR
    f = f0 * (f1 / f0) ** (t / dur)
    phase = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(phase) * np.minimum(t / 0.002, 1) * np.exp(-decay * t)

marimba = ((1, 1.0), (4, 0.28), (9.2, 0.06))
render('correct', 0.62, [(0.00, glide(hz(69), hz(81), 0.09) * 0.55),
                         (0.07, note(hz(81), 0.5, marimba, attack=0.002, decay=11)),
                         (0.07, note(hz(85), 0.5, marimba, attack=0.002, decay=11) * 0.8),
                         (0.16, note(hz(93), 0.35, marimba, attack=0.002, decay=14) * 0.35)])

# Incorrect: soft, low, falling minor second-ish pair — clearly "no" without being harsh
render('incorrect', 0.55, [(0.00, note(hz(55), 0.3, soft, attack=0.01, decay=10)),
                           (0.13, note(hz(52), 0.4, soft, attack=0.01, decay=8))], gain=0.7)

# Lesson complete: rising arpeggio C5 E5 G5 C6, then a sustained major chord
arp = [(i * 0.11, note(hz(n), 0.5, bell, decay=6)) for i, n in enumerate([72, 76, 79, 84])]
chord = [(0.48, note(hz(n), 1.3, bell, attack=0.01, decay=2.5) * 0.6) for n in (72, 76, 79, 84, 88)]
render('lesson-complete', 1.9, arp + chord)

# Five in a row (streak): fast sparkly pentatonic run up two octaves
run = [76, 79, 81, 84, 86, 88, 91, 93, 96]
render('streak-5', 1.1, [(i * 0.055, note(hz(n), 0.4, bell, decay=8) * (0.6 + 0.05 * i)) for i, n in enumerate(run)]
                        + [(0.5, note(hz(100), 0.6, bell, decay=5) * 0.5)])
