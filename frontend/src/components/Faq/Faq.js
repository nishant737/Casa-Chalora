import FAQ from '../../faq';

export default function Faq() {
  return (
    <section id="faq" className="section faq">
      <div className="container faq__grid">
        <header className="reveal">
          <span className="eyebrow">Questions</span>
          <h2 className="h2">Frequently asked</h2>
          <p>Everything guests usually ask before booking a stay at Casa Chalora, Candolim.</p>
        </header>

        <div className="faq__list reveal">
          {FAQ.map((f, i) => (
            <details key={f.q} className="faq__item" open={i === 0}>
              <summary><h3>{f.q}</h3><span aria-hidden="true" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
