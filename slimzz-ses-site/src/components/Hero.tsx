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
            Veteran-Owned · Microsoft 365 Consulting &amp; Development
          </p>
          <h1 id="hero-title">Replace spreadsheet workarounds and stalled workflows in Microsoft 365</h1>
          <p className="tagline">
            SLIMZZ Enterprise Solutions builds SharePoint (SPFx) business apps, repairs unreliable Power Automate workflows and organizes SharePoint sites—with clear documentation and a clean handoff.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#contact">
              Discuss Your Project <Icon name="diagonal" size={18} />
            </a>
            <a className="button secondary" href="/demos/">
              Explore Asset Manager <Icon name="arrow" size={18} />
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
