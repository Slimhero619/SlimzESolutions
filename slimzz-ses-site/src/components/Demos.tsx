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
          <p className="eyebrow">Featured app</p>
          <h2 id="featured-title">{app.title}</h2>
          <p>{app.summary}</p>
          <a href="/demos/" className="text-link">Explore the demo <Icon name="arrow" /></a>
        </div>
        <a className="featured-screen" href="/demos/" aria-label={'Explore ' + app.title}>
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
      <button className="screen" aria-label={'Enlarge ' + current.label + ' preview'}
        onClick={() => dialog.current?.showModal()}>
        {image}
        <span><Icon name="enlarge" size={18} /></span>
      </button>
      <div className="screen-options" role="group" aria-label="App screenshots">
        {app.screens.map(({ label }, i) => (
          <button key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>
            {label}
          </button>
        ))}
      </div>
      <dialog className="lightbox" ref={dialog} aria-label={app.title + ' ' + current.label}>
        <button className="close-preview" aria-label="Close image" onClick={() => dialog.current?.close()}>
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
  const [revision, setRevision] = useState(0)
  const [error, setError] = useState('')

  function reset() {
    if (!window.confirm('Restore the original sample data? This will remove your changes to this demo in this browser.')) return
    try {
      localStorage.removeItem(app.storageKey)
      setRevision(revision + 1)
      setError('')
    } catch {
      setError('Allow browser storage to reset the demo.')
    }
  }

  return (
    <>
      <button className="button primary" onClick={() => {
        setRunning(true)
        modal.current?.showModal()
      }}>Launch Demo <Icon name="arrow" /></button>
      <p className="demo-note">Use fictional data only. Changes stay in this browser.</p>
      <dialog ref={modal} className="demo-window" aria-label={app.title}
        onClose={() => { setRunning(false); setError('') }}>
        <div className="demo-toolbar">
          <button onClick={() => modal.current?.close()}><Icon name="close" size={18} /> Close demo</button>
          <span>Sample data only</span>
          <button onClick={reset}><Icon name="reset" size={17} /> Reset data</button>
        </div>
        {error && <p role="alert">{error}</p>}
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
          <a href="/">Home</a><span aria-hidden="true">/</span><h1>App demos</h1>
        </nav>
        {demos.map(app =>
          <section className="demo" key={app.slug} id={app.slug} aria-labelledby={app.slug + '-title'}>
            <div className="demo-copy">
              <p className="status">Interactive demo</p>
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
