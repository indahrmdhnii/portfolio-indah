import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

/** CoreKind's glossy gold star (same artwork as on corekind.io). */
export const StarIcon = ({ className = '' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <linearGradient id="ckStar3d" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFF1A8" />
        <stop offset=".45" stopColor="#FFD54F" />
        <stop offset="1" stopColor="#F2A900" />
      </linearGradient>
    </defs>
    <path
      d="M50 6c3 0 5 2 6.4 5l9 19 20.6 3c3.4.5 5.6 2.4 6.3 5 .7 2.6-.3 5-2.8 7.4l-15 14.6 3.6 20.6c.6 3.4-.4 5.8-2.6 7.2-2.2 1.4-4.8 1.3-7.8-.3L50 77.8 31.3 87.6c-3 1.6-5.6 1.7-7.8.3-2.2-1.4-3.2-3.8-2.6-7.2l3.6-20.6-15-14.6c-2.5-2.4-3.5-4.8-2.8-7.4.7-2.6 2.9-4.5 6.3-5l20.6-3 9-19C45 8 47 6 50 6z"
      fill="url(#ckStar3d)"
    />
    <path d="M38 34c4-1 8-6 10-12" stroke="#fff" strokeOpacity=".8" strokeWidth="4" strokeLinecap="round" fill="none" />
  </svg>
);

/**
 * Inside the CoreKind section only: with a mouse, a spinning gold star trails the cursor and
 * grows when you press (like corekind.io). On touch screens a star pops where you tap.
 */
const CoreKindStar = ({ areaRef }: { areaRef: RefObject<HTMLElement | null> }) => {
  const starRef = useRef<HTMLDivElement>(null);
  const [inside, setInside] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [pops, setPops] = useState<{ id: number; x: number; y: number }[]>([]);

  useEffect(() => {
    const area = areaRef.current;
    if (!area || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    let tx = -100, ty = -100, x = -100, y = -100, raf = 0, id = 0;

    const loop = () => {
      // springy follow
      x += (tx - x) * 0.28; y += (ty - y) * 0.28;
      if (starRef.current) starRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.3 ? requestAnimationFrame(loop) : 0;
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX + 14; ty = e.clientY + 14;
      if (x < -50) { x = tx; y = ty; }
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const onEnter = (e: PointerEvent) => { if (e.pointerType === 'mouse') setInside(true); };
    const onLeave = () => { setInside(false); setPressed(false); };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') { setPressed(true); return; }
      const pid = ++id;
      setPops((p) => [...p, { id: pid, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => setPops((p) => p.filter((s) => s.id !== pid)), 700);
    };
    const onUp = () => setPressed(false);

    if (fine) {
      area.addEventListener('pointermove', onMove);
      area.addEventListener('pointerenter', onEnter);
      area.addEventListener('pointerleave', onLeave);
    }
    area.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      cancelAnimationFrame(raf);
      area.removeEventListener('pointermove', onMove);
      area.removeEventListener('pointerenter', onEnter);
      area.removeEventListener('pointerleave', onLeave);
      area.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [areaRef]);

  return (
    <>
      <div ref={starRef} className={`ck-star-cursor ${inside ? 'is-on' : ''}`} aria-hidden="true">
        <div className={`ck-star-scale ${pressed ? 'is-pressed' : ''}`}>
          <StarIcon className="ck-star-svg" />
        </div>
      </div>
      {pops.map((p) => (
        <div key={p.id} className="ck-star-pop" style={{ left: p.x, top: p.y }} aria-hidden="true">
          <StarIcon className="ck-star-svg" />
        </div>
      ))}
    </>
  );
};

export default CoreKindStar;
