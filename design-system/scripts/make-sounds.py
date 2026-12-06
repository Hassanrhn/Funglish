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

# Correct: quick bright rising major sixth (G5 -> E6), bell timbre
render('correct', 0.7, [(0.00, note(hz(79), 0.45, bell, decay=9)),
                        (0.09, note(hz(88), 0.6, bell, decay=7))])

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
