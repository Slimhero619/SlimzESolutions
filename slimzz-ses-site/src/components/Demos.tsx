import { useRef, useState } from 'react'
import { demos, type Demo } from '../data/demos'
import Icon from './Icon'
import './Demos.css'

function screenUrl(demo: Demo, index = 0) {
  return '/demos/' + demo.slug + '/' + demo.screens[index].file
}

export function FeaturedApp() {
  const app = demos[0]
  return (
    <section className="band" aria-labelledby="featured-title">
      <div className="container section columns featured">
        <div>
          <p className="eyebrow">Interactive demo</p>
          <h2 id="featured-title">{app.title}</h2>
          <p>{app.summary}</p>
          <p className="featured-note">Fictional sample records only—changes stay in your browser and connect to no Microsoft 365 tenant.</p>
          <a href="/demos/" className="text-link">Explore Asset Manager <Icon name="arrow" /></a>
        </div>
        <a className="featured-screen" href="/demos/" aria-label={'Explore ' + app.title + ' interactive demo'}>
          <img loading="lazy" src={screenUrl(app)} alt={app.screens[0].alt} width="1290" height="930" />
        </a>
      </div>
    </section>
  )
}

function Screens({ app }: { app: Demo }) {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const current = app.screens[index]
  const image = <img src={screenUrl(app, index)} alt={current.alt} />

  return (
    <div className="screens">
      <button type="button" className="screen" aria-label={'Enlarge ' + current.label + ' preview'}
        onClick={() => dialog.current?.showModal()}>
        {image}
        <span><Icon name="enlarge" size={18} /></span>
      </button>
      <div className="screen-options" role="group" aria-label="App screenshots">
        {app.screens.map(({ label }, i) => (
          <button type="button" key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>
            {label}
          </button>
        ))}
      </div>
      <dialog className="lightbox" ref={dialog} aria-label={app.title + ' ' + current.label}
        onClick={event => {
          if (event.target === dialog.current) dialog.current?.close()
        }}>
        <button type="button" className="close-preview" aria-label="Close image" onClick={() => dialog.current?.close()}>
          <Icon name="close" />
        </button>
        {image}
      </dialog>
    </div>
  )
}

function LaunchDemo({ app }: { app: Demo }) {
  const modal = useRef<HTMLDialogElement>(null)
  const [running, setRunning] = useState(false)
  const [confirmingReset, setConfirmingReset] = useState(false)
  const [revision, setRevision] = useState(0)
  const [error, setError] = useState('')

  function confirmReset() {
    try {
      localStorage.removeItem(app.storageKey)
      setRevision(revision + 1)
      setConfirmingReset(false)
      setError('')
    } catch {
      setConfirmingReset(false)
      setError('Allow browser storage to reset the demo.')
    }
  }

  function inquire() {
    modal.current?.close()
    window.requestAnimationFrame(() => {
      const contact = document.getElementById('contact')
      if (contact) {
        window.history.replaceState(null, '', '#contact')
        contact.scrollIntoView({ behavior: 'smooth' })
        document.getElementById('contact-title')?.focus({ preventScroll: true })
      } else {
        window.location.hash = '#contact'
      }
    })
  }

  return (
    <>
      <button type="button" className="button primary" onClick={() => {
        setRunning(true)
        modal.current?.showModal()
      }}>Launch Interactive Demo <Icon name="arrow" /></button>
      <p className="demo-note">Interactive demonstration using fictional data only. Changes stay in this browser and connect to no tenant.</p>
      <dialog ref={modal} className="demo-window" aria-label={app.title + ' interactive demo'}
        onClose={() => { setRunning(false); setConfirmingReset(false); setError('') }}>
        <div className="demo-toolbar">
          <button type="button" className="toolbar-btn" aria-label="Close demo" onClick={() => modal.current?.close()}>
            <Icon name="close" size={18} />
            <span>Close<span className="toolbar-full"> demo</span></span>
          </button>
          <span className="toolbar-status">Fictional browser-local data only</span>
          <div className="demo-toolbar-actions">
            <button type="button" className="toolbar-btn" aria-label="Reset sample data"
              onClick={() => setConfirmingReset(true)}>
              <Icon name="reset" size={17} />
              <span>Reset<span className="toolbar-full"> data</span></span>
            </button>
            <button type="button" className="button primary toolbar-cta" aria-label="Discuss your project" onClick={inquire}>
              <span>Discuss <span className="toolbar-full">Your </span>Project</span> <Icon name="diagonal" size={16} />
            </button>
          </div>
        </div>
        {confirmingReset && (
          <div className="demo-confirm" role="alertdialog" aria-label="Confirm demo reset">
            <span>Restore the original 25 fictional records? Your changes in this browser will be cleared.</span>
            <div className="demo-confirm-actions">
              <button type="button" className="toolbar-confirm-btn" onClick={confirmReset}>Restore sample data</button>
              <button type="button" className="toolbar-cancel-btn" onClick={() => setConfirmingReset(false)}>Cancel</button>
            </div>
          </div>
        )}
        {error && <p className="demo-error" role="alert">{error}</p>}
        {running && <iframe key={revision} title={app.title + ' interactive demo'}
          src={'/demos/' + app.slug + '/index.html'}
          onLoad={event => {
            // Key events in a frame do not bubble to the outer dialog.
            const frame = event.currentTarget.contentDocument
            frame?.addEventListener('keydown', key => {
              if (key.key === 'Escape' && !key.repeat && !key.defaultPrevented && !frame.querySelector('dialog[open]')) {
                key.preventDefault()
                modal.current?.close()
              }
            })
          }} />}
      </dialog>
    </>
  )
}

export function DemoPage() {
  return (
    <div className="showcase grid-bg">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">App demos</span>
        </nav>
        <header className="demos-intro">
          <h1>Interactive App Demos</h1>
          <p>Explore working browser-local demonstrations built with fictional sample data to see how SES designs clear Microsoft 365 and SharePoint interfaces.</p>
        </header>
        {demos.map(app =>
          <section className="demo" key={app.slug} id={app.slug} aria-labelledby={app.slug + '-title'}>
            <div className="demo-copy">
              <p className="status">Interactive demonstration</p>
              <h2 id={app.slug + '-title'}>{app.title}</h2>
              <p className="lead">{app.summary}</p>
              <ul>{app.features.map(feature =>
                <li key={feature}><Icon name="check" size={17} />{feature}</li>
              )}</ul>
              <LaunchDemo app={app} />
            </div>
            <div>
              <Screens app={app} />
              <p className="platform"><Icon name="layers" size={16} />{app.platform}</p>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
