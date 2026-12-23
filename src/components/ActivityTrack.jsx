import { useEffect, useRef, useState } from 'react';
import Photo from './Photo.jsx';

const pad = (number) => String(number).padStart(2, '0');

// Activities as large colour panels. On wide screens the section pins in place and
// vertical scrolling moves the panels sideways. On phones, tablets and with reduced
// motion the panels simply stack, so every panel is always reachable.
export default function ActivityTrack({ activities, header }) {
  const root = useRef(null);
  const rail = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    function decide() {
      setPinned(wide.matches && !reduce.matches);
    }
    decide();
    wide.addEventListener('change', decide);
    reduce.addEventListener('change', decide);
    return () => {
      wide.removeEventListener('change', decide);
      reduce.removeEventListener('change', decide);
    };
  }, []);

  useEffect(() => {
    const section = root.current;
    const track = rail.current;
    if (!pinned || !section || !track) {
      if (section) section.style.height = '';
      if (track) track.style.transform = '';
      return undefined;
    }

    let distance = 0;
    let frame = 0;
    function measure() {
      // How far the rail must travel so its last panel ends at the right edge.
      distance = Math.max(track.scrollWidth - track.parentElement.clientWidth, 0);
      section.style.height = `${window.innerHeight + distance}px`;
      update();
    }
    function update() {
      frame = 0;
      const top = section.getBoundingClientRect().top;
      const progress = distance ? Math.min(Math.max(-top / distance, 0), 1) : 0;
      track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
      section.style.setProperty('--progress', progress.toFixed(4));
      setActive(Math.min(Math.round(progress * (activities.length - 1)), activities.length - 1));
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      window.cancelAnimationFrame(frame);
      section.style.height = '';
      track.style.transform = '';
    };
  }, [pinned, activities.length]);

  return (
    <div className={'track' + (pinned ? ' is-pinned' : '')} ref={root}>
      <div className="track-sticky">
        <div className="shell track-head">
          {header}
          {pinned && (
            <p className="track-count" aria-hidden="true">
              <span>{pad(active + 1)}</span> / {pad(activities.length)}
            </p>
          )}
        </div>
        <div className="track-window">
          <ol className="track-rail" ref={rail}>
            {activities.map((activity, index) => (
              <li key={activity.id} className={'track-panel panel-' + (index % 4)}>
                <div className="panel-copy">
                  <span className="panel-number" aria-hidden="true">{pad(index + 1)}</span>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </div>
                <div className="panel-photo"><Photo image={activity} /></div>
              </li>
            ))}
          </ol>
        </div>
        {pinned && <span className="track-bar" aria-hidden="true"><span /></span>}
      </div>
    </div>
  );
}
