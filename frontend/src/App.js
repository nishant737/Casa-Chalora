import './App.css';
import useReveal from './useReveal';

import Navbar    from './components/Navbar/Navbar';
import Hero      from './components/Hero/Hero';
import Villa     from './components/Villa/Villa';
import Amenities from './components/Amenities/Amenities';
import Gallery   from './components/Gallery/Gallery';
import Stay      from './components/Stay/Stay';
import Enquire   from './components/Enquire/Enquire';
import Location  from './components/Location/Location';
import Faq       from './components/Faq/Faq';
import Footer    from './components/Footer/Footer';

export default function App() {
  useReveal();

  return (
    <>
      <a href="#villa" className="skip-link">Skip to content</a>
      <Navbar />
      <main>
        <Hero />
        <Enquire />
        <Villa />
        <Amenities />
        <Gallery />
        <Stay />
        <Location />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
