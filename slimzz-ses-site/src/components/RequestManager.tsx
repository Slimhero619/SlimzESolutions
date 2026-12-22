import { useRef, useState } from 'react'
import { employee, type EquipmentRequest } from '../data/requests'
import Icon from './Icon'
import './RequestManager.css'

type Props = {
  requests: EquipmentRequest[]
  onUpdate: (request: EquipmentRequest) => void
  onView: (id: string) => void
}

export default function RequestManager({ requests, onUpdate, onView }: Props) {
  const decision = useRef<HTMLSpanElement>(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('')
  const [selectedId, setSelectedId] = useState(requests[0]?.id)
  const query = search.trim().toLowerCase()
  const matches = requests.filter(request =>
    (!filter || filter === request.status) &&
    [request.id, request.item, request.employee].some(field => field.toLowerCase().includes(query)))
  const selected = matches.find(request => request.id === selectedId) ?? matches[0]
  const pending = selected?.status === 'Pending'

  function decide(status: 'Approved' | 'Declined') {
    // Keep the decided record visible even when the view was filtered to pending.
    setFilter('')
    setSelectedId(selected.id)
    onUpdate({ ...selected, status })
    decision.current?.focus()
  }

  return (
    <div className="request-manager">
      <div className="rm-bar">
        <Icon name="grid" /><strong>Request Manager</strong>
        <span>Reviewer view</span>
      </div>
      <div className="rm-workspace">
        <section aria-label="Equipment requests">
          <h3>Equipment requests <small>({matches.length})</small></h3>
          <div className="rm-filters">
            <input type="search" placeholder="Search" aria-label="Search requests"
              value={search} onChange={event => setSearch(event.target.value)} />
            <select aria-label="Filter by status" value={filter} onChange={event => setFilter(event.target.value)}>
              <option value="">All statuses</option>
              <option>Pending</option>
              <option>Approved</option>
              <option>Declined</option>
            </select>
          </div>
          <div className="rm-rows">
            {matches.map(request => (
              <button key={request.id} type="button" aria-pressed={request.id === selected.id}
                onClick={() => setSelectedId(request.id)}>
                <span className="rm-id">{request.id}</span>
                <span><strong>{request.item}</strong><small>{request.employee}</small></span>
                <span className="rm-badge" data-state={request.status}>{request.status}</span>
              </button>
            ))}
          </div>
        </section>
        {selected ? (
          <section aria-label="Request details">
            <div className="rm-title">
              <h3><small>{selected.id}</small>{selected.item}</h3>
              <span role="status" tabIndex={-1} ref={decision} className="rm-badge" data-state={selected.status}>{selected.status}</span>
            </div>
            <div className="rm-process" aria-label="Approval process" role="group">
              <span>Submitted</span>
              <span aria-current={pending ? 'step' : undefined}>Review</span>
              <span aria-current={pending ? undefined : 'step'}>Decision</span>
            </div>
            <dl>
              <dt>Requested by</dt><dd>{selected.employee}</dd>
              <dt>Location</dt><dd>{selected.location}</dd>
              <dt>Purpose</dt><dd>{selected.purpose}</dd>
              <dt>Reviewer</dt>
              <dd>{pending ? (
                <select aria-label="Reviewer" value={selected.owner}
                  onChange={event => onUpdate({ ...selected, owner: event.target.value })}>
                  <option>Jordan Lee</option>
                  <option>Morgan Chen</option>
                  <option>Riley Shaw</option>
                </select>
              ) : selected.owner}</dd>
            </dl>
            <div className="rm-actions">
              {pending ? (
                <>
                  <button type="button" onClick={() => decide('Approved')}><Icon name="check" size={17} />Approve</button>
                  <button type="button" onClick={() => decide('Declined')}><Icon name="close" size={17} />Decline</button>
                </>
              ) : selected.employee === employee ? (
                <button type="button" onClick={() => onView(selected.id)}>View decision in canvas app</button>
              ) : <span>Decision saved for {selected.employee}.</span>}
            </div>
          </section>
        ) : (
          <section role="status">No matching requests. Try a different name, item, request ID or status.</section>
        )}
      </div>
    </div>
  )
}
