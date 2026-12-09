import { useCallback, useEffect, useRef, useState } from 'react';

interface IntroOverlayProps {
  onDone: () => void;
}

const EXIT_MS = 700;

/**
 * Opening scene: the "Peek-a-Bloom" scroll animation (public/intro, always in English) shown full screen
 * before the portfolio. Visitors enter with the button on its last scene, or skip anytime.
 */
const IntroOverlay = ({ onDone }: IntroOverlayProps) => {
  const [leaving, setLeaving] = useState(false);
  const finished = useRef(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  const finish = useCallback(() => {
    if (finished.current) return;
    finished.current = true;
    setLeaving(true);
    window.setTimeout(onDone, EXIT_MS);
  }, [onDone]);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      // Only listen to our own animation frame (its origin can be opaque inside sandboxed previews)
      if (e.source !== frameRef.current?.contentWindow) return;
      if ((e.data as { type?: string } | null)?.type === 'pab-enter') finish();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') finish(); };
    window.addEventListener('message', onMessage);
    window.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('message', onMessage);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [finish]);

  // Put keyboard/scroll focus inside the animation so wheel and arrow keys drive it right away
  const onLoad = () => { try { frameRef.current?.contentWindow?.focus(); } catch { /* cross-origin: ignore */ } };

  return (
    <div className={`intro-overlay ${leaving ? 'intro-leave' : ''}`} data-no-sparkle data-no-click-sound>
      <iframe
        ref={frameRef}
        src="intro/index.html"
        title="Opening animation: Peek-a-Bloom"
        className="intro-frame"
        onLoad={onLoad}
      />
      <button type="button" className="intro-skip" onClick={finish}>
        Skip intro <span aria-hidden="true">→</span>
      </button>
    </div>
  );
};

export default IntroOverlay;
