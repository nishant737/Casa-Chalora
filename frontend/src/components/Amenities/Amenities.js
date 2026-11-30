import privatePool from '../../assets/images/amenities/private-pool.jpg';
import billiards   from '../../assets/images/amenities/pool.jpg';
import bbq         from '../../assets/images/amenities/bbq.jpg';
import bar         from '../../assets/images/amenities/bar.jpg';
import games       from '../../assets/images/amenities/games.jpg';
import kitchen     from '../../assets/images/amenities/kitchen.jpg';
import acRoom      from '../../assets/images/amenities/ac-room.jpg';
import butler      from '../../assets/images/amenities/staff.jpg';

const AMENITIES = [
  { src: privatePool, name: 'Private Pool',           sub: 'Your own plunge, no one else’s' },
  { src: billiards,   name: 'Billiards Lounge',       sub: 'A pool table and sofas to unwind' },
  { src: bbq,         name: 'BBQ & Al Fresco',        sub: 'Grill dinners under open skies' },
  { src: bar,         name: 'Bar & Lounge',           sub: 'A stocked counter for sundowners' },
  { src: games,       name: 'Indoor & Outdoor Games', sub: 'Something for every mood' },
  { src: kitchen,     name: 'Personal Cook',          sub: 'Meals made to order, on request' },
  { src: acRoom,      name: 'Air-conditioned Rooms',  sub: 'Cool, quiet bedrooms' },
  { src: butler,      name: 'Full-time Butler',       sub: 'Looking after you all through your stay' },
];

export default function Amenities() {
  return (
    <section id="amenities" className="section amenities">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow eyebrow--light">What’s Included</span>
          <h2 className="h2">Amenities</h2>
          <p className="section-head__sub">Everything you need for an easy stay, already at the villa.</p>
        </header>

        <ul className="amenities__grid">
          {AMENITIES.map((a, i) => (
            <li key={a.name} className="amenity reveal" style={{ '--d': `${(i % 4) * 70}ms` }}>
              <div className="amenity__img">
                <img src={a.src} alt={a.name} loading="lazy" />
              </div>
              <h3 className="amenity__name">{a.name}</h3>
              <p className="amenity__sub">{a.sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
