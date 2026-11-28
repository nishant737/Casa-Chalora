import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import heroFilm  from '../../assets/images/aboutus.mp4';
import villa1    from '../../assets/images/casa-ourvilla.jpg';
import villa2    from '../../assets/images/our villa 2.jpg';
import villa3    from '../../assets/images/our villa 3.jpg';
import villa4    from '../../assets/images/our villa 4.jpg';
import villa5    from '../../assets/images/hamburger.jpg';
import room1     from '../../assets/images/accomadationone.jpg';
import room2     from '../../assets/images/accomadationtwo.jpg';
import room3     from '../../assets/images/accomadationthree.jpg';
import room4     from '../../assets/images/accomadationfour.jpg';
import room5     from '../../assets/images/accomadationfive.jpg';
import room6     from '../../assets/images/accomadationsix.jpg';
import room7     from '../../assets/images/accomadationseven.jpg';
import room8     from '../../assets/images/accomadationeight.jpg';
import room9     from '../../assets/images/accomadationnine.jpg';
import extra1    from '../../assets/images/booking1.jpg';
import extra2    from '../../assets/images/booking2.jpg';
import extra3    from '../../assets/images/booking3.jpg';
import extra4    from '../../assets/images/booking4.jpg';
import extra5    from '../../assets/images/booking5.jpg';

const img = (src, cat) => ({ type: 'image', src, cat });
const film = (src) => ({ type: 'video', src, cat: 'films' });

const ITEMS = [
  img(villa1, 'villa'), img(room1, 'rooms'), img(villa2, 'villa'), img(room2, 'rooms'),
  film(heroFilm),
  img(villa3, 'villa'), img(room3, 'rooms'), img(extra1, 'villa'), img(room4, 'rooms'),
  img(villa4, 'villa'), img(room5, 'rooms'), img(extra2, 'villa'), img(room6, 'rooms'),
  img(villa5, 'villa'), img(room7, 'rooms'), img(extra3, 'villa'), img(room8, 'rooms'),
  img(extra4, 'villa'), img(room9, 'rooms'), img(extra5, 'villa'),
  ...[1, 2, 3, 4, 5, 6, 7, 8].map(n => film(`/videos/villa-${n}.mov`)),
];

export const GALLERY_COUNT = ITEMS.filter(i => i.type === 'image').length;

const TABS = [
  { id: 'all',   label: 'All' },
  { id: 'villa', label: 'Villa & Garden' },
  { id: 'rooms', label: 'Interiors' },
  { id: 'films', label: 'Films' },
];

const INITIAL = 12;

const ALT = {
  villa: 'Casa Chalora private pool villa and garden in Candolim, North Goa',
  rooms: 'Bedroom and living space inside Casa Chalora villa, Goa',
  films: 'Video tour of Casa Chalora villa, Goa',
};

function PlayIcon() {
  return (
    <span className="tile__play" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="7,4 20,12 7,20" /></svg>
    </span>
  );
}

export default function Gallery() {
  const [tab, setTab] = useState('all');
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(null);
  const closeRef = useRef(null);

  const items = useMemo(
    () => (tab === 'all' ? ITEMS : ITEMS.filter(i => i.cat === tab)),
    [tab],
  );
  const shown = expanded ? items : items.slice(0, INITIAL);

  const close = useCallback(() => setOpen(null), []);
  const prev  = useCallback(() => setOpen(i => (i - 1 + items.length) % items.length), [items.length]);
  const next  = useCallback(() => setOpen(i => (i + 1) % items.length), [items.length]);

  useEffect(() => {
    if (open === null) return undefined;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = e => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, close, prev, next]);

  const current = open !== null ? items[open] : null;

  return (
    <section id="gallery" className="section gallery">
      <div className="container">
        <header className="section-head section-head--row reveal">
          <div>
            <span className="eyebrow">Look Around</span>
            <h2 className="h2">Gallery</h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Filter gallery">
            {TABS.map(t => (
              <button key={t.id} role="tab" aria-selected={tab === t.id}
                className={`tab${tab === t.id ? ' tab--active' : ''}`}
                onClick={() => { setTab(t.id); setExpanded(false); }}>
                {t.label}
              </button>
            ))}
          </div>
        </header>

        <div className="gallery__grid">
          {shown.map((item, i) => (
            <button key={item.src} className={`tile tile--${item.type}`}
              onClick={() => setOpen(i)}
              aria-label={item.type === 'video' ? 'Play villa film' : `Open photo: ${ALT[item.cat]}`}>
              {item.type === 'video' ? (
                <>
                  <video src={`${item.src}#t=0.5`} muted playsInline preload="metadata" />
                  <PlayIcon />
                </>
              ) : (
                <img src={item.src} alt={ALT[item.cat]} loading="lazy" />
              )}
            </button>
          ))}
        </div>

        {items.length > INITIAL && (
          <div className="gallery__more">
            <button className="btn btn--outline" onClick={() => setExpanded(e => !e)}>
              {expanded ? 'Show less' : `Show all ${items.length}`}
            </button>
          </div>
        )}
      </div>

      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Gallery viewer" onClick={close}>
          <button ref={closeRef} className="lightbox__close" onClick={close} aria-label="Close">✕</button>
          <button className="lightbox__nav lightbox__nav--prev" aria-label="Previous"
            onClick={e => { e.stopPropagation(); prev(); }}>‹</button>
          <figure className="lightbox__body" onClick={e => e.stopPropagation()}>
            {current.type === 'video'
              ? <video key={current.src} src={current.src} controls autoPlay playsInline />
              : <img src={current.src} alt={ALT[current.cat]} />}
            <figcaption>{open + 1} / {items.length}</figcaption>
          </figure>
          <button className="lightbox__nav lightbox__nav--next" aria-label="Next"
            onClick={e => { e.stopPropagation(); next(); }}>›</button>
        </div>
      )}
    </section>
  );
}
