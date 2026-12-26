import { useLayoutEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import ProofSection from './components/ProofSection'
import Resources from './components/Resources'
import About from './components/About'
import EngagementOptions from './components/EngagementOptions'
import ContactCTA from './components/ContactCTA'
import Footer from './components/Footer'
import { DemoPage, FeaturedApp } from './components/Demos'
import './App.css'

function App() {
  const isDemos = document.body.dataset.page === 'demos'

  useLayoutEffect(() => {
    // Cross-page fragment navigation can run before React mounts the target.
    const target = document.getElementById(window.location.hash.slice(1))
    target?.scrollIntoView({ behavior: 'instant' })
    if (target?.id === 'resources') target.focus({ preventScroll: true })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header isDemos={isDemos} />
      <main id="main">
        {isDemos ? <DemoPage /> : (
          <>
            <Hero />
            <Services />
            <FeaturedApp />
            <ProofSection />
            <Resources />
            <About />
            <EngagementOptions />
          </>
        )}
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}

export default App
