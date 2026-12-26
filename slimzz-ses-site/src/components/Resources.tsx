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
          <div className="resource-actions">
            <a className="button primary" href="/resources/power-automate-handover/">
              Check your flow <Icon name="arrow" />
            </a>
            <a className="button secondary" href="/resources/SES-Flow-Handover-Worksheet.pdf"
              download aria-describedby="worksheet-format">
              <Icon name="download" /> Download worksheet
            </a>
          </div>
          <p id="worksheet-format">Free action plan and fillable PDF · No signup required</p>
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
          <p>Track up to 100 flows and 500 steps in one Excel workbook.
            See which handovers still need a test, a new connection or sign-off.</p>
        </div>
        <div className="toolkit-links">
          <a className="text-link" href="/resources/power-automate-handover/#inventory">
            Preview the inventory <Icon name="arrow" />
          </a>
          <a className="text-link" href={consultationLink('the ' + toolkit)}>
            Ask about the toolkit <Icon name="diagonal" />
          </a>
        </div>
      </div>
    </section>
  )
}
