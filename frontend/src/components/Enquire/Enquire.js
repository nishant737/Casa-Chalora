import { useState } from 'react';
import site from '../../siteConfig';
import { GALLERY_COUNT } from '../Gallery/Gallery';
import exterior from '../../assets/images/casa-ourvilla.jpg';
import living   from '../../assets/images/accomadationone.jpg';
import pool     from '../../assets/images/amenities/pool.jpg';
import bedroom  from '../../assets/images/accomadationtwo.jpg';
import balcony  from '../../assets/images/our villa 4.jpg';

const MOSAIC = [
  { src: exterior, alt: 'Casa Chalora villa and pool' },
  { src: living,   alt: 'Living room' },
  { src: pool,     alt: 'Private pool' },
  { src: bedroom,  alt: 'Bedroom' },
  { src: balcony,  alt: 'Balcony overlooking the garden' },
];

const inr = n => `₹${n.toLocaleString('en-IN')}`;
const iso = d => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = new Date(s); d.setDate(d.getDate() + n); return iso(d); };
const short = s => new Date(s).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
const long  = s => new Date(s).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });

/* ── Icons ─────────────────────────────────────────────────── */
const Icon = {
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2 4 5v6c0 5 3.4 9.4 8 11 4.6-1.6 8-6 8-11V5l-8-3Z" /><path d="m9 12 2 2 4-4" />
    </svg>
  ),
  grid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" />
      <rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" />
    </svg>
  ),
  key: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="7.5" cy="16.5" r="4.5" /><path d="m10.7 13.3 9.3-9.3M17 7l3 3M15 9l2 2" />
    </svg>
  ),
  pool: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 17c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 3.3 1M2 21c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 3.3 1" />
      <path d="M8 14V5a2 2 0 0 1 4 0M16 14V5a2 2 0 0 0-4 0M8 8h8M8 11h8" />
    </svg>
  ),
  bell: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 18h18M4 18a8 8 0 0 1 16 0M12 7V5M10 5h4M2 21h20" />
    </svg>
  ),
};

const PERKS = [
  { icon: Icon.key,  title: 'Book direct with the owner', text: `Your message or call goes straight to ${site.host.name}.` },
  { icon: Icon.pool, title: 'A private pool, only for your group', text: '37 × 11 ft, with a shallow corner for little ones. Open 8 AM to 10 PM.' },
  { icon: Icon.bell, title: 'A butler and a cook, so nobody’s on duty', text: 'Meals cooked on request, and a full-time butler at the villa throughout your stay.' },
];

function Avatar({ size }) {
  const { photo, name } = site.host;
  return photo
    ? <img src={photo} alt={name} className="avatar" style={{ width: size, height: size }} />
    : <span className="avatar avatar--initial" style={{ width: size, height: size, fontSize: size * 0.42 }} aria-hidden="true">{name[0]}</span>;
}

/* A date "box" — the real native date input sits invisibly on top, so tapping
   anywhere opens the device's own date picker. */
function DateBox({ label, value, min, onChange }) {
  return (
    <label className="bc-date">
      <span className="bc-cap">{label}</span>
      <span className={`bc-val${value ? '' : ' bc-val--empty'}`}>{value ? short(value) : 'Add date'}</span>
      <input type="date" min={min} value={value} onChange={onChange}
        onClick={e => { try { e.currentTarget.showPicker(); } catch { /* older browsers */ } }}
        aria-label={label} />
    </label>
  );
}

export default function Enquire() {
  const today = iso(new Date());
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [pet, setPet] = useState(false);
  const [error, setError] = useState('');

  const nights = checkIn && checkOut && checkOut > checkIn
    ? Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000) : 0;

  const onCheckIn = e => {
    const v = e.target.value;
    setCheckIn(v);
    if (v && (!checkOut || checkOut <= v)) setCheckOut(addDays(v, 1));
    setError('');
  };

  const sendWhatsApp = () => {
    if (!checkIn || !checkOut) { setError('Add your check-in and checkout dates first.'); return; }
    const text = [
      `Hi ${site.host.name}, is Casa Chalora available for these dates?`,
      ``,
      `Check-in: ${long(checkIn)}`,
      `Checkout: ${long(checkOut)} (${nights} night${nights > 1 ? 's' : ''})`,
      `Guests: ${guests}`,
      `Pet: ${pet ? 'Yes' : 'No'}`,
    ].join('\n');
    window.open(`https://wa.me/${site.phoneDigits}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const perPerson = Math.round(site.priceFrom / site.maxGuests);

  return (
    <section id="enquire" className="book" aria-label="Book your stay">
      <div className="container book__grid">

        {/* ── Booking card ── */}
        <aside className="bc">
          <div className="bc-head">
            <p className="bc-price">
              <strong>from {inr(site.priceFrom)}</strong> <span>+ taxes / night</span>
            </p>
            <span className="bc-rating"><span aria-hidden="true">★</span> <u>{site.rating}</u></span>
          </div>
          <p className="bc-sub">
            Whole villa · ≈ {inr(perPerson)} per person + taxes when {site.maxGuests} share
          </p>

          <div className="bc-box">
            <div className="bc-dates">
              <DateBox label="Check-in" value={checkIn} min={today} onChange={onCheckIn} />
              <DateBox label="Checkout" value={checkOut} min={checkIn ? addDays(checkIn, 1) : today}
                onChange={e => { setCheckOut(e.target.value); setError(''); }} />
            </div>

            <div className="bc-row">
              <div>
                <span className="bc-cap">Guests</span>
                <span className="bc-muted">Up to {site.maxGuests}</span>
              </div>
              <div className="bc-stepper">
                <button type="button" onClick={() => setGuests(g => Math.max(1, g - 1))}
                  disabled={guests <= 1} aria-label="Fewer guests">−</button>
                <span aria-live="polite">{guests}</span>
                <button type="button" onClick={() => setGuests(g => Math.min(site.maxGuests, g + 1))}
                  disabled={guests >= site.maxGuests} aria-label="More guests">+</button>
              </div>
            </div>

            <div className="bc-row">
              <div>
                <span className="bc-q">Bringing a pet?</span>
                <span className="bc-muted">{inr(site.petFee)} pet fee</span>
              </div>
              <button type="button" role="switch" aria-checked={pet} aria-label="Bringing a pet"
                className={`bc-switch${pet ? ' is-on' : ''}`} onClick={() => setPet(p => !p)}>
                <span />
              </button>
            </div>
          </div>

          {nights > 0 && (
            <p className="bc-nights">{nights} night{nights > 1 ? 's' : ''} · {short(checkIn)} – {short(checkOut)}</p>
          )}

          <div className="bc-host">
            <Avatar size={52} />
            <p><strong>{site.host.name}</strong> · {site.host.note}</p>
          </div>

          {error && <p className="bc-error" role="alert">{error}</p>}

          <button type="button" className="bc-btn bc-btn--primary" onClick={sendWhatsApp}>
            {Icon.whatsapp} Send dates on WhatsApp
          </button>
          <a href={`tel:+${site.phoneDigits}`} className="bc-btn bc-btn--outline">
            {Icon.phone} Call {site.host.name}
          </a>

          <p className="bc-note">
            {site.host.name} replies with availability and the rate.<br />
            Calls and messages {site.contactHours}.
          </p>

          <div className="bc-trust">
            {Icon.shield}
            <p>Booked directly with the owner of Casa Chalora.</p>
          </div>
        </aside>

        {/* ── Photos + overview ── */}
        <div className="book__main">
          <div className="mosaic">
            {MOSAIC.map((m, i) => (
              <a key={m.alt} href="#gallery" className={`mosaic__cell mosaic__cell--${i}`}>
                <img src={m.src} alt={m.alt} loading={i ? 'lazy' : 'eager'} />
              </a>
            ))}
            <a href="#gallery" className="mosaic__all">{Icon.grid} Show all {GALLERY_COUNT} photos</a>
          </div>

          <div className="overview">
            <div>
              <h2>Entire 3BHK villa, hosted by {site.host.name}</h2>
              <p>{site.maxGuests} guests · 3 bedrooms · 3 king beds · 5 bathrooms</p>
            </div>
            <Avatar size={80} />
          </div>

          <ul className="perks">
            {PERKS.map(p => (
              <li key={p.title}>
                {p.icon}
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
