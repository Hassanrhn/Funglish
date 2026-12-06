// Feedback sounds for the question flow. Original Funglish sounds in assets/sounds/
// (regenerate with design-system/scripts/make-sounds.py).
//
//   import { sounds } from './sounds.js';
//   sounds.play('correct');           // right answer
//   sounds.play('incorrect');         // wrong answer
//   sounds.play('streak-5');          // 5 correct answers in a row
//   sounds.play('lesson-complete');   // lesson finished
//   sounds.setMuted(true);            // respect the user's sound setting
//
// Native apps: use the same files (.wav or .mp3) from assets/sounds with the platform player
// (AVAudioPlayer on iOS, SoundPool on Android) and the same event → sound mapping.

const NAMES = ['correct', 'incorrect', 'streak-5', 'lesson-complete'];

export function createSoundPlayer(baseUrl = new URL('../../assets/sounds/', import.meta.url)) {
  const cache = new Map();
  // Storage can be blocked (sandboxed viewers, private mode); sound settings then last for the session only
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* not persisted */ } } };
  let muted = store.get('funglish:muted') === '1';

  const get = (name) => {
    if (!NAMES.includes(name)) throw new Error(`Unknown sound "${name}"`);
    if (!cache.has(name)) {
      const audio = new Audio(new URL(`${name}.mp3`, baseUrl));
      audio.preload = 'auto';
      cache.set(name, audio);
    }
    return cache.get(name);
  };

  return {
    names: NAMES,
    preload() { NAMES.forEach(get); },
    play(name) {
      if (muted) return Promise.resolve();
      const audio = get(name);
      audio.currentTime = 0;
      return audio.play().catch(() => {}); // browsers block audio until the first tap; ignore
    },
    setMuted(value) { muted = value; store.set('funglish:muted', value ? '1' : '0'); },
    get muted() { return muted; },
  };
}

export const sounds = createSoundPlayer();

/** Tracks a run of correct answers and picks the right sound for each answer. */
export function createAnswerFeedback(player = sounds, streakSize = 5) {
  let run = 0;
  return {
    answer(isCorrect) {
      run = isCorrect ? run + 1 : 0;
      if (!isCorrect) return player.play('incorrect');
      if (run % streakSize === 0) return player.play('streak-5');
      return player.play('correct');
    },
    complete() { run = 0; return player.play('lesson-complete'); },
    get run() { return run; },
  };
}
