import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

const sources = {
  correct: require('../../../assets/sounds/correct.mp3'),
  incorrect: require('../../../assets/sounds/incorrect.mp3'),
  streak5: require('../../../assets/sounds/streak-5.mp3'),
  lessonComplete: require('../../../assets/sounds/lesson-complete.mp3'),
};
export type SoundName = keyof typeof sources;

type SoundApi = {
  play: (name: SoundName) => void;
  muted: boolean;
  setMuted: (muted: boolean) => void;
  /** Plays correct/incorrect, and the streak sound on every `streakSize`-th correct answer in a row. */
  answer: (isCorrect: boolean) => void;
};

const SoundContext = createContext<SoundApi | null>(null);

export function SoundProvider({ children, streakSize = 5, initiallyMuted = false }: { children: ReactNode; streakSize?: number; initiallyMuted?: boolean }) {
  const players = useRef<Partial<Record<SoundName, AudioPlayer>>>({});
  const run = useRef(0);
  const [muted, setMuted] = useState(initiallyMuted);

  // One player per sound, created up front so the first tap has no delay; released on unmount.
  useEffect(() => {
    const created = Object.fromEntries(Object.entries(sources).map(([k, src]) => [k, createAudioPlayer(src)]));
    players.current = created;
    return () => Object.values(created).forEach((p) => p.release());
  }, []);

  const play = useCallback((name: SoundName) => {
    const p = players.current[name];
    if (muted || !p) return;
    p.seekTo(0);
    p.play();
  }, [muted]);

  const answer = useCallback((isCorrect: boolean) => {
    run.current = isCorrect ? run.current + 1 : 0;
    play(isCorrect ? (run.current % streakSize === 0 ? 'streak5' : 'correct') : 'incorrect');
  }, [play, streakSize]);

  const api = useMemo(() => ({ play, muted, setMuted, answer }), [play, muted, answer]);
  return <SoundContext.Provider value={api}>{children}</SoundContext.Provider>;
}

export function useSound(): SoundApi {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSound() must be used inside <SoundProvider>');
  return ctx;
}
