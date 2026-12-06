import { memo } from 'react';
import { useSound } from '../sound/SoundProvider';
import { IconButton } from './IconButton';

/** Mute / unmute the answer sounds. Reads and writes the SoundProvider state. */
export const SoundToggle = memo(function SoundToggle() {
  const { muted, setMuted } = useSound();
  return <IconButton icon={muted ? 'volumeOff' : 'volume'} label={muted ? 'روشن کردن صدا' : 'بی‌صدا کردن'} onPress={() => setMuted(!muted)} />;
});
