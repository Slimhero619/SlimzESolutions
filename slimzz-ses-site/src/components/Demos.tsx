import { useRef, useState } from 'react'
import { assetManager, canvas, demos, type Demo } from '../data/demos'
import { sampleRequests } from '../data/requests'
import PowerAppsDemo from './PowerAppsDemo'
import Icon from './Icon'
import './Demos.css'

function screenUrl(demo: Demo, index = 0) {
  return '/demos/' + demo.slug + '/' + demo.screens[index].file
}

function demoUrl(app: Demo) {
  return app === assetManager ? '/demos/' : '/demos/?app=' + app.slug
}

function DemoPicker({ app, select }: { app: Demo, select: (app: Demo) => void }) {
  return (
    <div className="demo-picker" role="group" aria-label="Choose an app demo">
      {demos.map(option =>
        <button key={option.slug} type="button" aria-pressed={option === app} onClick={() => select(option)}>
          <Icon name={option.icon} size={21} />
          <span><small>{option === assetManager ? 'SharePoint' : 'Power Apps'}</small>
            {option.label}</span>
        </button>
      )}
    </div>
  )
}

export function FeaturedApp() {
  const [app, select] = useState(canvas)
  return (
    <section className="band" aria-labelledby="featured-title">
      <div className="container section featured">
        <p className="eyebrow">Interactive demos</p>
        <h2 id="featured-title">Explore the apps</h2>
        <DemoPicker app={app} select={select} />
        <div className="columns featured-content">
          <div aria-live="polite">
            <p className="status">{app.platform}</p>
            <h3>{app.title}</h3>
            <p>{app.summary}</p>
            <a href={demoUrl(app)} className="text-link">Explore {app.title} <Icon name="arrow" /></a>
          </div>
          <a className="featured-screen" href={demoUrl(app)} aria-label={'Preview ' + app.title}>
            <img loading="lazy" src={screenUrl(app)} alt={app.screens[0].alt} width="1290" height="930" />
          </a>
        </div>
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

function LaunchDemo({ app, select }: { app: Demo, select: (app: Demo) => void }) {
  // Both Power Apps simulations share fictional records for this page visit only.
  const [requests, setRequests] = useState(sampleRequests)
  const modal = useRef<HTMLDialogElement>(null)
  const [running, setRunning] = useState(false)
  const [confirmingReset, setConfirmingReset] = useState(false)
  const [revision, setRevision] = useState(0)
  const [error, setError] = useState('')

  function confirmReset() {
    try {
      if (app === assetManager) localStorage.removeItem('ses-demo-v1-preview')
      else setRequests(sampleRequests)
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
      <p className="demo-note">Uses fictional data only. {app === assetManager
        ? 'Changes stay in this browser.'
        : 'This browser simulation has no Microsoft connection. Refresh to clear both Power Apps views.'}</p>
      <dialog ref={modal} className="demo-window" aria-label={app.title + ' interactive demo'}
        onClose={() => { setRunning(false); setConfirmingReset(false); setError('') }}>
        <div className="demo-toolbar">
          <button type="button" className="toolbar-btn" aria-label="Close demo" onClick={() => modal.current?.close()}>
            <Icon name="close" size={18} />
            <span>Close<span className="toolbar-full"> demo</span></span>
          </button>
          <span className="toolbar-status">{app === assetManager ? 'Fictional browser-local data only' : 'Power Apps simulation · Fictional data'}</span>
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
            <span>{app === assetManager
              ? 'Restore the original 25 fictional records? Your changes in this browser will be cleared.'
              : 'Reset the sample requests and clear changes in both Power Apps views?'}</span>
            <div className="demo-confirm-actions">
              <button type="button" className="toolbar-confirm-btn" onClick={confirmReset}>Restore sample data</button>
              <button type="button" className="toolbar-cancel-btn" onClick={() => setConfirmingReset(false)}>Cancel</button>
            </div>
          </div>
        )}
        {error && <p className="demo-error" role="alert">{error}</p>}
        {running && app !== assetManager && (
          <PowerAppsDemo key={revision} app={app} select={select} requests={requests} onChange={setRequests} />
        )}
        {running && app === assetManager && <iframe key={revision} title={app.title + ' interactive demo'}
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
  const [app, setApp] = useState(() => {
    const slug = new URLSearchParams(window.location.search).get('app')
    return demos.find(demo => demo.slug === slug) ?? assetManager
  })

  function select(next: Demo) {
    setApp(next)
    const url = new URL(window.location.href)
    if (next === assetManager) url.searchParams.delete('app')
    else url.searchParams.set('app', next.slug)
    url.hash = ''
    window.history.replaceState(null, '', url)
  }

  return (
    <div className="showcase grid-bg">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">App demos</span>
        </nav>
        <header className="demos-intro">
          <h1>Interactive App Demos</h1>
          <p>Try SharePoint asset tracking or follow a request through two connected Power Apps simulations.</p>
        </header>
        <DemoPicker app={app} select={select} />
        <section className="demo" id={app.slug} aria-labelledby="app-title">
          <div className="demo-copy">
            <div aria-live="polite">
              <p className="status">{app.platform}</p>
              <h2 id="app-title">{app.title}</h2>
              <p className="lead">{app.summary}</p>
            </div>
            <ul className="demo-features">{app.features.map(feature =>
              <li key={feature}><Icon name="check" size={17} />{feature}</li>
            )}</ul>
            <LaunchDemo app={app} select={select} />
          </div>
          <Screens key={app.slug} app={app} />
        </section>
      </div>
    </div>
  )
}
