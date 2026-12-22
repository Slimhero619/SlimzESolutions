import { services } from '../data/siteContent'
import Icon from './Icon'

export default function Services() {
  return (
    <section id="services" className="container section" aria-labelledby="services-title">
      <p className="eyebrow">Services</p>
      <h2 id="services-title">Power Platform and Microsoft 365 services</h2>
      <div className="service-grid">
        {services.map(service => (
          <article key={service.title}>
            <Icon name={service.icon} size={32} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            {'demo' in service && (
              <a className="text-link" href={service.demo.href}>{service.demo.label} <Icon name="arrow" /></a>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
