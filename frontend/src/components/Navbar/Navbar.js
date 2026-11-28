import { useEffect, useState } from 'react';
import logo from '../../assets/images/Casa_Chalora_Logo.png';

export const NAV_LINKS = [
  { id: 'villa',     label: 'The Villa' },
  { id: 'amenities', label: 'Amenities' },
  { id: 'gallery',   label: 'Gallery' },
  { id: 'stay',      label: 'Your Stay' },
  { id: 'location',  label: 'Location' },
  { id: 'faq',       label: 'FAQ' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the link for the section currently in view
  useEffect(() => {
    const sections = [...NAV_LINKS.map(l => l.id), 'enquire']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const io = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach(s => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return undefined;
    const onKey = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`nav${scrolled || open ? ' nav--solid' : ''}`}>
      <div className="nav__inner">
        <a href="#top" className="nav__brand" onClick={close} aria-label="Casa Chalora — back to top">
          <img src={logo} alt="" className="nav__logo" />
          <span className="nav__wordmark">Casa Chalora</span>
        </a>

        <nav className="nav__links" aria-label="Sections">
          {NAV_LINKS.map(l => (
            <a key={l.id} href={`#${l.id}`}
              className={`nav__link${active === l.id ? ' nav__link--active' : ''}`}>
              {l.label}
            </a>
          ))}
        </nav>

        <a href="#enquire" className="btn btn--light nav__cta" onClick={close}>Check Availability</a>

        <button className={`nav__toggle${open ? ' nav__toggle--open' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-expanded={open} aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}>
          <span /><span />
        </button>
      </div>

      <div id="mobile-menu" className={`nav__drawer${open ? ' nav__drawer--open' : ''}`} hidden={!open}>
        {NAV_LINKS.map(l => (
          <a key={l.id} href={`#${l.id}`} className="nav__drawer-link" onClick={close}>{l.label}</a>
        ))}
        <a href="#enquire" className="btn btn--light" onClick={close}>Check Availability</a>
      </div>
    </header>
  );
}
