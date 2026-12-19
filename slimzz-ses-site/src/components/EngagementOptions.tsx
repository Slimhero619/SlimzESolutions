import { consultationLink, engagementOptions } from '../data/siteContent'
import Icon from './Icon'

export default function EngagementOptions() {
  return (
    <section id="pricing" className="container section" aria-labelledby="pricing-title">
      <p className="eyebrow">Engagements &amp; pricing</p>
      <h2 id="pricing-title">Ways to work with us</h2>
      <div className="plans">
        {engagementOptions.map(({ title, summary, price }) => (
          <a key={title} href={consultationLink(title)} aria-label={'Email us about ' + title + ', starting at ' + price}>
            <h3>{title}</h3>
            <p>{summary}</p>
            <span className="price"><small>Starting at</small>{price}</span>
            <Icon name="diagonal" />
          </a>
        ))}
      </div>
    </section>
  )
}
