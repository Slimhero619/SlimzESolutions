import { useState } from 'react'
import { consultationLink, email } from '../data/siteContent'
import Icon from './Icon'

export default function ContactCTA() {
  const [message, setMessage] = useState('')
  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Email copied')
    } catch {
      setMessage('Select the address to copy it manually.')
    }
    window.setTimeout(() => setMessage(''), 3000)
  }

  return (
    <section className="contact grid-bg" id="contact" aria-labelledby="contact-title">
      <div className="container section">
        <p className="eyebrow">Get in touch</p>
        <h2 id="contact-title" tabIndex={-1}>What’s slowing your team down?</h2>
        <p>Tell us what you’re trying to do, where work gets stuck and who’s involved.</p>
        <div className="contact-actions">
          <a className="button primary" href={consultationLink('a Microsoft 365 project')}>
            Request a Consultation <Icon name="diagonal" size={18} />
          </a>
          <div className="email">
            <a href={'mailto:' + email}>{email}</a>
            <button type="button" aria-label="Copy email address" title="Copy email address" onClick={copyAddress}>
              <Icon name={message === 'Email copied' ? 'check' : 'copy'} size={17} />
            </button>
            <span role="status">{message}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
