import { services } from '../data/siteContent'
import Icon from './Icon'

export default function Services() {
  return (
    <section id="services" className="container section" aria-labelledby="services-title">
      <p className="eyebrow">Services</p>
      <h2 id="services-title">What we build in Microsoft 365</h2>
      <div className="service-grid">
        {services.map(({ title, icon, description }) => (
          <article key={title}>
            <Icon name={icon} size={32} />
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
