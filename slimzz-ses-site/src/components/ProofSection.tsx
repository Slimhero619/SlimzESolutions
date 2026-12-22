import { consultationLink, projectExamples } from '../data/siteContent'
import Icon from './Icon'

export default function ProofSection() {
  return (
    <section id="projects" className="container section columns proof" aria-labelledby="proof-title">
      <div>
        <p className="eyebrow">Project examples</p>
        <h2 id="proof-title">Power Platform projects</h2>
        <p>See how Anthony has used Power Apps, Dataverse and Power Automate to simplify everyday work.</p>
        <a className="text-link" href={consultationLink('a Power Apps project')}>
          Discuss a Power Apps project <Icon name="diagonal" size={18} />
        </a>
      </div>
      <div>
        {projectExamples.map(({ title, problem, work }, index) => (
          <details key={title} open={index === 0}>
            <summary>{title}<Icon name="plus" /></summary>
            <p>{problem}</p>
            <p>{work}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
