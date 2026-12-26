import { useLayoutEffect, useRef, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import Icon from './Icon'
import ContactCTA from './ContactCTA'
import { consultationLink } from '../data/siteContent'

const checks = [
  {
    label: 'The next owner and backup can manage the flow.',
    title: 'Name the next owner',
    action: 'Record the environment, the incoming owner and a backup. Have each person open the flow and its run history with their own account.',
  },
  {
    label: 'Every connection will still have an active account.',
    title: 'Trace the connections',
    action: 'Follow the trigger and every branch. Check the account behind each connection reference. Find other flows that share it before making changes.',
  },
  {
    label: 'We verified licenses and access to the systems involved.',
    title: 'Verify access',
    action: 'Confirm license coverage with your admin. Verify that the relevant accounts can read, write and send from the intended lists, folders and mailboxes.',
  },
  {
    label: 'A test produced the right result exactly once.',
    title: 'Test the outcome',
    action: 'Use a new dummy record and a test inbox in an isolated environment. Check the actual update and message. Record the run ID and any duplicate or missing actions.',
  },
  {
    label: 'We checked a live run and assigned someone to handle failures.',
    title: 'Check the next live run',
    action: 'Assign a reviewer and a deadline. Agree on a manual fallback. Compare the next live run with the expected result and record any exceptions.',
  },
]

const signOff = {
  title: 'Collect sign-off',
  action: 'Attach your evidence to the handover ticket and ask the business owner to confirm the result. Repeat any checks affected by later changes.',
}

function Checklist() {
  const preview = useRef<HTMLTextAreaElement>(null)
  const [done, setDone] = useState<string[]>([])
  const open = checks.filter(item => !done.includes(item.title))
  const next = open[0] ?? signOff
  const plan = [
    'SLIMZZ Enterprise Solutions | Power Automate handover',
    open.length + ' of ' + checks.length + ' checks open',
    'Self-assessment only. Record the flow and environment in your approved ticket.',
    ...open.map(({ title, action }, i) => (i + 1) + '. ' + title + '\n' + action),
    'After the checks | ' + signOff.title + '\n' + signOff.action,
    'Free worksheet and toolkit preview\n' + window.location.origin + window.location.pathname,
  ].join('\n\n')

  return (
    <section className="flow-card" aria-labelledby="check-title">
      <div className="check-heading">
        <h2 id="check-title">Handover check</h2>
        <button type="button" onClick={() => setDone([])}><Icon name="reset" size={16} /> Reset</button>
      </div>
      <div className="check-progress">
        <progress value={done.length} max={checks.length} aria-label="Checks completed" />
        <span>{done.length} of {checks.length} checked</span>
      </div>
      {checks.map(({ title, label }) => (
        <label key={title}>
          <input type="checkbox" checked={done.includes(title)} onChange={event =>
            setDone(event.target.checked ? [...done, title] : done.filter(key => key !== title))} />
          {label}
        </label>
      ))}
      <section className="next-step" aria-label="Your next step" aria-live="polite" aria-atomic="true">
        <p>Your next step</p>
        <h3>{next.title}</h3>
        <p>{next.action}</p>
      </section>
      <a className="button primary" href={'data:text/plain;charset=utf-8,' + encodeURIComponent(plan)}
        download="SES-Handover-Plan.txt"><Icon name="download" /> Download action plan</a>
      <details className="plan-preview">
        <summary>View and copy plan</summary>
        <textarea ref={preview} aria-label="Action plan text" readOnly value={plan} rows={9} />
        <button type="button" className="button outline" onClick={() => {
          preview.current?.focus()
          preview.current?.select()
        }}>Select all text</button>
        <p>Use your device’s Copy command to paste the plan into a ticket.</p>
      </details>
    </section>
  )
}

const samples = [
  { id: 'EQ-01', name: 'Equipment Return', status: 'Check next run',
    note: 'Test return TEST-104 produced one update and one receipt. Jordan still needs to check the next live return before closing the ticket.' },
  { id: 'DS-02', name: 'Dispatch Alerts', status: 'Resolve step checks',
    note: 'The Outlook reference OpsMail still uses Maya’s account. Review its other dependencies, move the alert to an approved connection and retest.' },
  { id: 'WI-03', name: 'Weekly Inventory', status: 'Closed',
    note: 'The team verified the report, checked the next scheduled run and recorded sign-off. The handover is complete.' },
]

function Inventory() {
  const [selected, setSelected] = useState(samples[0])
  return (
    <section className="container kit-columns" id="inventory" tabIndex={-1} aria-labelledby="kit-title">
      <div className="kit-copy">
        <p className="eyebrow">Toolkit preview</p>
        <h2 id="kit-title">Power Automate Handover Toolkit</h2>
        <p>Use one Excel workbook to track up to 100 flows and 500 steps. The next action changes as you document connections, tests and approvals.</p>
        <p>The toolkit includes a blank inventory, a worked example, a five-page admin guide, a change ticket template and the fillable worksheet.</p>
        <a className="text-link" href={consultationLink('the Power Automate Handover Toolkit')}>
          Ask about the toolkit <Icon name="diagonal" />
        </a>
        <p className="kit-note">In development · Email us about availability.</p>
      </div>
      <section className="flow-card sample-table" aria-label="Sample inventory">
        <h3>Sample inventory</h3>
        <p>Choose a fictional flow to see why it’s open or closed.</p>
        <div className="sample-labels"><span>Flow</span><span>Next action</span></div>
        {samples.map(flow => (
          <button type="button" key={flow.id} aria-pressed={selected.id === flow.id}
            onClick={() => setSelected(flow)}>
            <span><small>{flow.id}</small>{flow.name}</span>
            <span>{flow.status}</span>
          </button>
        ))}
        <p role="status">{selected.note}</p>
      </section>
    </section>
  )
}

export default function Handover() {
  useLayoutEffect(() => {
    const anchor = document.getElementById(window.location.hash.slice(1))
    anchor?.scrollIntoView({ behavior: 'instant' })
    if (anchor?.id === 'inventory') anchor.focus({ preventScroll: true })
  }, [])
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header isDemos={false} />
      <main id="main" className="handover-page">
        <div className="check-stage grid-bg">
          <div className="container kit-columns">
            <div className="kit-copy">
              <p className="eyebrow">Power Automate · Free resource</p>
              <h1>Will your flow still run when its owner leaves?</h1>
              <p>A laptop comes back. The inventory updates, but the receipt never arrives. The email step still uses a former employee’s account.</p>
              <p>Pick one flow. Check only what you’ve verified and download a plan for the open items.</p>
              <p className="kit-note">Your answers stay in this tab and clear on reload. This check doesn’t connect to Microsoft 365.</p>
              <div className="worksheet-link">
                <a className="button secondary" href="/resources/SES-Flow-Handover-Worksheet.pdf" download>
                  <Icon name="download" /> Download worksheet
                </a>
                <span>Free fillable PDF · One page</span>
              </div>
            </div>
            <Checklist />
          </div>
        </div>
        <Inventory />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}
