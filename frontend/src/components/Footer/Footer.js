import logo from '../../assets/images/Casa_Chalora_Logo.png';
import yatharthLogo from '../../assets/images/yatharth-logo.png';
import site from '../../siteConfig';
import { NAV_LINKS } from '../Navbar/Navbar';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={logo} alt="Casa Chalora" />
          <p>{site.tagline}.</p>
        </div>

        <nav aria-label="Footer">
          <h3>Explore</h3>
          <ul>
            {NAV_LINKS.map(l => <li key={l.id}><a href={`#${l.id}`}>{l.label}</a></li>)}
            <li><a href="#enquire">Check Availability</a></li>
          </ul>
        </nav>

        <div>
          <h3>Contact</h3>
          <ul>
            <li><a href={`tel:+${site.phoneDigits}`}>{site.phoneDisplay}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={`https://wa.me/${site.phoneDigits}`} target="_blank" rel="noreferrer">WhatsApp</a></li>
            <li><a href={site.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
          </ul>
        </div>
      </div>

      <div className="container footer__base">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span className="footer__credit">
          Managed by{' '}
          <a href="https://www.yatharthsocial.com/" target="_blank" rel="noopener noreferrer"
            aria-label="Yatharth (opens in a new tab)">
            <img src={yatharthLogo} alt="Yatharth" width="95" height="24" />
          </a>
        </span>
        <a href="#top" className="footer__top">Back to top ↑</a>
      </div>
    </footer>
  );
}
