import { useRef, useState } from 'react'
import { canvas, modelDriven, type Demo } from '../data/demos'
import { employee, sampleRequests, type EquipmentRequest } from '../data/requests'
import EquipmentRequestForm from './EquipmentRequestForm'
import RequestManager from './RequestManager'

interface Props {
  app: Demo
  select: (demo: Demo) => void
  requests: EquipmentRequest[]
  onChange: (next: EquipmentRequest[]) => void
}

export default function PowerAppsDemo({ app, select, requests, onChange }: Props) {
  const [viewId, setViewId] = useState('')
  const reviewer = useRef<HTMLButtonElement>(null)

  function review() {
    reviewer.current?.focus()
    select(modelDriven)
  }

  return (
    <>
      <div className="power-switch" role="group" aria-label="Power Apps simulation">
        <button type="button" aria-pressed={app === canvas} onClick={() => select(canvas)}>Canvas app</button>
        <button type="button" ref={reviewer} aria-pressed={app === modelDriven} onClick={review}>Model-driven app</button>
      </div>
      <div className="power-viewport" key={app.slug}>
        {app === canvas ? (
          <EquipmentRequestForm requests={requests} onReview={review} viewId={viewId}
            onSubmit={details => {
              const id = 'REQ-' + (1046 + requests.length - sampleRequests.length)
              onChange([{ ...details, employee, id, status: 'Pending', owner: 'Jordan Lee' }, ...requests])
            }} />
        ) : (
          <RequestManager requests={requests}
            onView={id => { setViewId(id); select(canvas) }}
            onUpdate={changed => {
              setViewId(changed.employee === employee ? changed.id : '')
              onChange(requests.map(row => row.id === changed.id ? changed : row))
            }} />
        )}
      </div>
    </>
  )
}
