import site from '../../siteConfig';

const NEARBY = [
  'Candolim Beach',
  'Calangute & Baga',
  'Fort Aguada',
  'Panjim city',
];

export default function Location() {
  return (
    <section id="location" className="section location">
      <div className="container location__grid">
        <div className="location__info reveal">
          <span className="eyebrow">Location</span>
          <h2 className="h2">In {site.location}</h2>
          <address>
            {site.address.map(l => <span key={l}>{l}</span>)}
          </address>
          <p>
            A quiet, green setting that is still close to North Goa’s beaches, cafés and
            nightlife.
          </p>
          <ul className="location__nearby">
            {NEARBY.map(n => <li key={n}>{n}</li>)}
          </ul>
          <a href={site.mapLink} target="_blank" rel="noreferrer" className="btn btn--outline">Open in Google Maps</a>
        </div>

        <div className="location__map reveal">
          <iframe title="Map showing Casa Chalora's location" src={site.mapEmbed}
            loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
