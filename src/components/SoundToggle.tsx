import { useSyncExternalStore } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { colors } from '../styles/colors';
import { playSound, soundStore } from '../lib/clickSound';
import { useLanguage } from '../contexts/LanguageContext';

/** Speaker button next to the light/dark toggle: turns the click sounds on or off. */
const SoundToggle = ({ isDarkMode }: { isDarkMode: boolean }) => {
  const muted = useSyncExternalStore(soundStore.subscribe, soundStore.isMuted, soundStore.isMuted);
  const { lang } = useLanguage();
  const label = muted
    ? (lang === 'id' ? 'Nyalakan suara klik' : 'Turn click sounds on')
    : (lang === 'id' ? 'Matikan suara klik' : 'Turn click sounds off');

  const toggle = () => {
    const next = !muted;
    soundStore.setMuted(next);
    if (!next) playSound('chime');
  };

  return (
    <button
      type="button"
      className="sound-toggle"
      data-no-click-sound
      onClick={toggle}
      aria-label={label}
      aria-pressed={muted}
      title={label}
      style={{ color: isDarkMode ? colors.pink[300] : colors.pink[500] }}
    >
      {muted ? <VolumeX size={21} strokeWidth={2} /> : <Volume2 size={21} strokeWidth={2} />}
    </button>
  );
};

export default SoundToggle;
