import { consultationLink } from '../data/siteContent'
import Icon from './Icon'
import './Resources.css'

const toolkit = 'Power Automate Handover Toolkit'

export default function Resources() {
  return (
    <section id="resources" tabIndex={-1} className="container section" aria-labelledby="resources-title">
      <p className="eyebrow">Resources</p>
      <div className="handover">
        <div>
          <h2 id="resources-title">Power Automate handover worksheet</h2>
          <p>When a flow owner leaves, which steps could stop working? Use this one-page checklist
            to record who takes over, check each connection and test the result.</p>
          <a className="button primary" href="/resources/SES-Flow-Handover-Worksheet.pdf"
            download aria-describedby="worksheet-format">
            <Icon name="download" /> Download worksheet
          </a>
          <p id="worksheet-format">Free fillable PDF · No signup required</p>
        </div>
        <aside className="flow-example" aria-label="Example of a failed equipment return flow">
          <h3>Example · Equipment return</h3>
          <ol>
            <li><Icon name="check" /> Log return <span>Passed</span></li>
            <li><Icon name="check" /> Update asset record <span>Passed</span></li>
            <li className="failed-step"><Icon name="close" /> Email receipt <span>Failed</span></li>
          </ol>
          <p>The flow has a new co-owner, but the email step still uses the former employee’s
            Outlook connection. Check the account behind each action.</p>
        </aside>
      </div>
      <div className="toolkit-preview">
        <div>
          <p className="toolkit-status">In development</p>
          <h3>{toolkit}</h3>
          <p>Managing multiple flows? We’re building an Excel inventory and a guide to help you
            track owners, shared connections and test results across your team.</p>
        </div>
        <a className="text-link" href={consultationLink('the ' + toolkit)}>
          Ask about the toolkit <Icon name="arrow" />
        </a>
      </div>
    </section>
  )
}
