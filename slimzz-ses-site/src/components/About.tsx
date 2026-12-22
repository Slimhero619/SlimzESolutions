import aboutVisual from '../assets/Images/microsoft-365.webp'
import { tagline } from '../data/siteContent'
import Icon from './Icon'

export default function About() {
  return (
    <section id="about" className="band" aria-labelledby="about-title">
      <div className="container section columns">
        <div>
          <p className="eyebrow">About SLIMZZ</p>
          <h2 id="about-title">Meet Anthony Drake</h2>
          <ul className="about-badges" aria-label="Business highlights">
            <li><Icon name="shield" size={16} />Veteran-Owned Business</li>
            <li>U.S. Air Force Veteran</li>
            <li>15+ Years of Professional Experience</li>
          </ul>
          <p>Anthony is a U.S. Air Force veteran and Power Platform developer with over 15 years of professional experience across military, government, healthcare and enterprise teams.</p>
          <p>His work ranges from designing canvas apps for employees to configuring Dataverse security for model-driven apps. He also develops SharePoint web parts and connects business apps to Power Automate workflows.</p>
          <p>He founded SLIMZZ Enterprise Solutions to build systems people can run long after a project ends. Every engagement includes documentation, a clear owner and a handoff for the people who will maintain the work.</p>
          <blockquote className="about-quote">{tagline}</blockquote>
        </div>
        <img className="about-image" src={aboutVisual} width="1180" height="885" loading="lazy"
          alt="How SharePoint cleanup, workflow automation, governance and a documented handoff support Microsoft 365 operations." />
      </div>
    </section>
  )
}
