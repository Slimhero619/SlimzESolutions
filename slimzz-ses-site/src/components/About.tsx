import aboutVisual from '../assets/Images/microsoft-365.webp'

export default function About() {
  return (
    <section id="about" className="band" aria-labelledby="about-title">
      <div className="container section columns">
        <div>
          <p className="eyebrow">About SLIMZZ</p>
          <h2 id="about-title">Meet Anthony Drake</h2>
          <p>Anthony is a U.S. Air Force veteran and Microsoft 365 consultant with over 15 years of experience across military, government, healthcare and enterprise teams.</p>
          <p>He founded SLIMZZ Enterprise Solutions to build systems people can run long after a project ends. Every engagement includes documentation, a clear owner and a handoff for the people who will maintain the work.</p>
        </div>
        <img className="about-image" src={aboutVisual} width="1180" height="885" loading="lazy"
          alt="How SharePoint cleanup, workflow automation, governance and a documented handoff support Microsoft 365 operations." />
      </div>
    </section>
  )
}
