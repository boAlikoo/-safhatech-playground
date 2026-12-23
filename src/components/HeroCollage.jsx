import { useEffect, useRef } from 'react';
import { Cake } from 'lucide-react';
import Photo from './Photo.jsx';

// Layered hero artwork: a colour-toned main photo, two tilted photo frames, playful
// shapes and a spinning badge. On devices with a mouse, the layers drift slightly with
// the pointer (each layer by a different depth). Turned off when motion is reduced.
export default function HeroCollage({ hero, frames, badgeHref, badgeText }) {
  const root = useRef(null);

  useEffect(() => {
    const element = root.current;
    const section = element?.closest('.hero');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!section || !finePointer || reduce) return undefined;

    let frame = 0;
    let x = 0;
    let y = 0;
    function apply() {
      frame = 0;
      element.style.setProperty('--px', x.toFixed(3));
      element.style.setProperty('--py', y.toFixed(3));
    }
    function onMove(event) {
      const box = section.getBoundingClientRect();
      x = ((event.clientX - box.left) / box.width) * 2 - 1;
      y = ((event.clientY - box.top) / box.height) * 2 - 1;
      if (!frame) frame = window.requestAnimationFrame(apply);
    }
    function onLeave() {
      x = 0;
      y = 0;
      if (!frame) frame = window.requestAnimationFrame(apply);
    }
    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    return () => {
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  // The badge text repeats around a circle; the path is a circle of radius 42.
  return (
    <div className="hero-collage" ref={root}>
      <span className="shape shape-sun" aria-hidden="true" />
      <svg className="shape shape-squiggle" viewBox="0 0 120 40" aria-hidden="true">
        <path d="M4 28 C 18 4, 30 4, 40 20 S 62 36, 76 18 S 104 4, 116 20" fill="none" strokeWidth="8" strokeLinecap="round" />
      </svg>
      <svg className="shape shape-star" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M50 0 L61 36 L100 38 L69 61 L80 100 L50 76 L20 100 L31 61 L0 38 L39 36 Z" />
      </svg>

      <figure className="hero-main">
        <Photo image={hero} eager />
      </figure>

      {frames.map((frame, index) => (
        <figure key={frame.file} className={'hero-frame hero-frame-' + (index + 1)}>
          <Photo image={frame} eager />
        </figure>
      ))}

      <a className="hero-badge" href={badgeHref}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <defs><path id="badge-circle" d="M50 50 m-42 0 a42 42 0 1 1 84 0 a42 42 0 1 1 -84 0" /></defs>
          <text><textPath href="#badge-circle" textLength="262" lengthAdjust="spacing">{badgeText} ✦ {badgeText} ✦ </textPath></text>
        </svg>
        <span className="hero-badge-core" aria-hidden="true"><Cake size={26} strokeWidth={2.2} /></span>
        <span className="sr-only">{badgeText}</span>
      </a>
    </div>
  );
}
