import { capabilities } from '../data/siteContent'
import Icon from './Icon'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-stage grid-bg">
        <div className="circuit top" aria-hidden="true" />
        <div className="circuit bottom" aria-hidden="true" />
        <div className="hero-content container">
          <div className="emblem">
            <img src="/wolf.webp" alt="" width="621" height="680" fetchPriority="high" />
          </div>
          <p className="specialty">
            <Icon name="shield" size={16} />
            Veteran-Owned · Power Platform &amp; Microsoft 365
          </p>
          <h1 id="hero-title">Custom Power Apps and SharePoint development</h1>
          <p className="tagline">
            We build canvas apps for field teams, model-driven apps for managing cases and contracts in Dataverse, and custom SharePoint web parts with SPFx.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">
              Discuss Your Project <Icon name="diagonal" size={18} />
            </a>
            <a className="button secondary" href="/demos/">
              Explore App Demos <Icon name="arrow" size={18} />
            </a>
          </div>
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
