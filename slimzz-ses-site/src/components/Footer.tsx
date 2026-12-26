import { companyName } from '../data/siteContent'
import { Brand } from './Header'

export default function Footer() {
  return (
    <footer className="container footer">
      <Brand />
      <nav aria-label="Footer">
        <a href="/#services">Services</a>
        <a href="/demos/">Demos</a>
        <a href="/#resources">Resources</a>
        <a href="/#pricing">Pricing</a>
        <a href="/#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <div>
        <p>Veteran-Owned · Miami, FL · Remote</p>
        <p>© {new Date().getFullYear()} {companyName}</p>
      </div>
    </footer>
  )
}
