import { capabilities, companyName, tagline } from '../data/siteContent'
import Icon from './Icon'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage grid-bg">
        <div className="circuit top" aria-hidden="true" />
        <div className="circuit bottom" aria-hidden="true" />
        <div className="hero-content">
          <div className="emblem">
            <img src="/wolf.webp" alt="" width="621" height="680" fetchPriority="high" />
          </div>
          <p className="specialty">Microsoft 365 Consulting &amp; Enterprise Architecture</p>
          <h1 id="hero-title">{companyName}</h1>
          <p className="tagline">{tagline}</p>
          <a className="button primary" href="/demos/">View Demos <Icon name="arrow" /></a>
        </div>
      </div>
      <ul className="capabilities" aria-label="Areas of expertise">
        {capabilities.map(({ label, icon }) => (
          <li key={label}><Icon name={icon} />{label}</li>
        ))}
      </ul>
    </section>
  )
}
