import { useEffect } from 'react';
import { playSound } from '../../lib/clickSound';

/** Plays a cute sound on every click or tap (unless the visitor muted it in the nav). */
const ClickSounds = () => {
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const el = e.target as HTMLElement | null;
      if (!el || el.closest('[data-no-click-sound], input, textarea, select')) return;
      if (el.closest('.petal')) playSound('pluck');
      else if (el.closest('.watering-can')) playSound('water');
      else if (el.closest('a, button, [role="button"], label, summary, .daisy, .mascot-thumb')) playSound('pop');
      else playSound('tap');
    };
    window.addEventListener('pointerdown', onDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onDown);
  }, []);
  return null;
};

export default ClickSounds;
