import { useLayoutEffect, useRef, useState } from 'react'
import { employee, type EquipmentRequest } from '../data/requests'
import Icon from './Icon'
import './EquipmentRequestForm.css'

const equipment = ['Laptop', 'Monitor', 'Headset'] as const

type Props = {
  requests: EquipmentRequest[]
  viewId: string
  onSubmit: (details: Pick<EquipmentRequest, 'item' | 'location' | 'purpose'>) => void
  onReview: () => void
}

export default function EquipmentRequestForm({ requests, onSubmit, onReview, viewId }: Props) {
  const result = useRef<HTMLDivElement>(null)
  const [item, setItem] = useState<string>(equipment[0])
  const [location, setLocation] = useState('Miami')
  const [purpose, setPurpose] = useState('New workstation')
  const [submitted, setSubmitted] = useState(false)
  const mine = requests.filter(request => request.employee === employee)

  useLayoutEffect(() => {
    if (result.current) {
      result.current.focus({ preventScroll: true })
      result.current.scrollIntoView({ block: 'center' })
    }
  }, [viewId])

  return (
    <div className="equipment-form">
      <div className="eq-bar">
        <Icon name="layers" size={23} /> Equipment desk
        <span>{employee}</span>
      </div>
      <div className="eq-body">
        <form onSubmit={event => {
          event.preventDefault()
          onSubmit({ item, location, purpose })
          setSubmitted(true)
        }}>
          <h3>Request equipment</h3>
          <p>Choose an item and tell IT where you’ll use it.</p>
          <fieldset disabled={submitted}>
            <legend>Equipment</legend>
            <div className="eq-items">
              {equipment.map(name => (
                <label key={name}>
                  <input type="radio" name="item" checked={item === name} onChange={() => setItem(name)} />
                  <Icon name={name === 'Laptop' ? 'laptop' : name === 'Monitor' ? 'monitor' : 'headset'} size={35} />
                  {name}
                </label>
              ))}
            </div>
          </fieldset>
          <label>Office
            <select disabled={submitted} value={location} onChange={event => setLocation(event.target.value)}>
              <option>Miami</option><option>Orlando</option><option>Tampa</option>
            </select>
          </label>
          <label>Purpose
            <select disabled={submitted} value={purpose} onChange={event => setPurpose(event.target.value)}>
              <option>New workstation</option><option>Equipment replacement</option><option>Client meetings</option>
            </select>
          </label>
          {submitted ? (
            <div className="eq-success">
              <p role="status"><Icon name="check" /> {mine[0].id} submitted for review</p>
              <button type="button" autoFocus onClick={onReview}>Review in model-driven app <Icon name="arrow" size={17} /></button>
              <button type="button" className="eq-another" onClick={() => setSubmitted(false)}>Start another request</button>
            </div>
          ) : <button type="submit">Submit request <Icon name="arrow" size={18} /></button>}
        </form>
        <section aria-label="My requests">
          <h3>My requests</h3>
          <p>Track your requests and see who’s reviewing them.</p>
          {mine.map(request => (
            <div className="eq-record" key={request.id} tabIndex={-1}
              ref={request.id === viewId ? result : null}>
              <small>{request.id} · {request.location}</small>
              <strong>{request.item}</strong>
              <span data-state={request.status}>{request.status}</span>
              <small>Reviewer · {request.owner}</small>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}
