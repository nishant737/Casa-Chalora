import { useEffect, useRef, useState } from 'react';
import logo from '../../assets/images/Casa_Chalora_Logo.png';
import heroVideo from '../../assets/images/aboutus.mp4';
import poster from '../../assets/images/casa-ourvilla.jpg';
import site from '../../siteConfig';

export default function Hero() {
  const videoRef = useRef(null);
  const [ready, setReady] = useState(false);

  // Skip the first few seconds of the clip and loop the best part
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    const onMeta = () => { v.currentTime = 4; };
    const onSeeked = () => { setReady(true); v.play().catch(() => {}); };
    const onTime = () => { if (v.currentTime >= 26.5) v.currentTime = 4; };
    v.addEventListener('loadedmetadata', onMeta);
    v.addEventListener('seeked', onSeeked, { once: true });
    v.addEventListener('timeupdate', onTime);
    if (v.readyState >= 1) onMeta();
    return () => {
      v.removeEventListener('loadedmetadata', onMeta);
      v.removeEventListener('seeked', onSeeked);
      v.removeEventListener('timeupdate', onTime);
    };
  }, []);

  return (
    <section id="top" className="hero">
      <img src={poster} alt="" className="hero__media" />
      <video ref={videoRef} className={`hero__media hero__video${ready ? ' is-ready' : ''}`}
        src={heroVideo} muted playsInline autoPlay preload="auto" aria-hidden="true" />
      <div className="hero__shade" />

      <div className="hero__content">
        <img src={logo} alt="Casa Chalora" className="hero__logo" />
        <h1 className="hero__tagline">{site.tagline}</h1>
        <ul className="hero__facts">
          <li>{site.maxGuests} Guests</li>
          <li>3 Bedrooms</li>
          <li>5 Baths</li>
          <li>Private Pool</li>
        </ul>
      </div>
    </section>
  );
}
