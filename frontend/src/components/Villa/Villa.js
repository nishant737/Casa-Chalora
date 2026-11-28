import villaMain from '../../assets/images/our villa 2.jpg';
import villaSide from '../../assets/images/our villa 3.jpg';
import villaWide from '../../assets/images/our villa 4.jpg';

const HIGHLIGHTS = [
  { title: 'Entire villa, just for you', text: 'No shared spaces. The house, garden and pool are yours for the whole stay.' },
  { title: 'Made for get-togethers', text: 'Three bedrooms for up to nine guests, with a lawn and bar that suit long evenings.' },
  { title: 'Looked after', text: 'Meals cooked on request and a team at the villa throughout your stay.' },
];

export default function Villa() {
  return (
    <section id="villa" className="section villa">
      <div className="container villa__grid">
        <div className="villa__text reveal">
          <span className="eyebrow">The Villa</span>
          <h2 className="h2">Where elegance and quiet <em>live side by side</em></h2>
          <p className="lead">
            Casa Chalora is a private haven in the centre of Goa, tucked between tall palms
            and clear blue skies. A chic outdoor pool, a manicured lawn, a fully stocked bar
            and space to entertain make it easy to settle in from the moment you arrive.
          </p>
          <p>
            Every corner has been designed for comfort and style. Unwind by the pool, host an
            intimate dinner on the sun-drenched lawn, or simply slow down to the pace of Goan
            village life. It is your personal sanctuary for as long as you stay.
          </p>

          <ul className="villa__highlights">
            {HIGHLIGHTS.map(h => (
              <li key={h.title}>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="villa__images reveal">
          <img src={villaMain} alt="Casa Chalora villa exterior and garden" className="villa__img villa__img--main" loading="lazy" />
          <img src={villaSide} alt="Living space at Casa Chalora" className="villa__img villa__img--side" loading="lazy" />
        </div>
      </div>

      <div className="villa__banner reveal">
        <img src={villaWide} alt="Casa Chalora villa" loading="lazy" />
        <blockquote>
          “Slow mornings, long lunches and evenings by the pool. Goa, the way it should feel.”
        </blockquote>
      </div>
    </section>
  );
}
