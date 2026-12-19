import { projectExamples } from '../data/siteContent'
import Icon from './Icon'

export default function ProofSection() {
  return (
    <section className="container section columns proof" aria-labelledby="proof-title">
      <div>
        <p className="eyebrow">Project examples</p>
        <h2 id="proof-title">Problems we’ve solved</h2>
        <p>Examples from past engagements, with client details removed.</p>
      </div>
      <div>
        {projectExamples.map(({ title, problem, work }, index) => (
          <details key={title} name="projects" open={index === 0}>
            <summary>{title}<Icon name="plus" /></summary>
            <p>{problem}</p>
            <p>{work}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
