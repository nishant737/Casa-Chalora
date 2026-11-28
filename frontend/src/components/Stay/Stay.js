import site from '../../siteConfig';

const DETAILS = [
  { label: 'Check-in',  value: site.checkIn },
  { label: 'Check-out', value: site.checkOut },
  { label: 'Guests',    value: `Up to ${site.maxGuests}` },
  { label: 'Bedrooms',  value: '3, air-conditioned' },
  { label: 'Bathrooms', value: '5' },
  { label: 'Meals',     value: 'Cooked on request' },
];

const STEPS = [
  { n: '01', title: 'Send an enquiry', text: 'Share your dates and group size using the availability bar at the top of the page, or message us on WhatsApp.' },
  { n: '02', title: 'We confirm',      text: 'We check availability and reply with the rate and the details of your stay.' },
  { n: '03', title: 'Arrive & unwind', text: 'Your villa is ready when you arrive, and the team takes it from there.' },
];

export default function Stay() {
  return (
    <section id="stay" className="section stay">
      <div className="container stay__grid">
        <div className="reveal">
          <span className="eyebrow">Your Stay</span>
          <h2 className="h2">Good to know</h2>
          <dl className="stay__details">
            {DETAILS.map(d => (
              <div key={d.label} className="stay__row">
                <dt>{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal">
          <span className="eyebrow">How Booking Works</span>
          <h2 className="h2">Three simple steps</h2>
          <ol className="stay__steps">
            {STEPS.map(s => (
              <li key={s.n}>
                <span className="stay__num">{s.n}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
