import { ArrowUpRight, Github, Linkedin, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div><Link to="/" className="brand footer-brand"><span className="brand-mark">N</span> NEXORA<span className="brand-dot">.</span></Link><p className="footer-note">Good ideas deserve<br />great digital experiences.</p></div>
          <div className="footer-cta"><p>Have a big idea?</p><Link to="/contact">Let’s make it happen <ArrowUpRight /></Link></div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nexora Studio. All rights reserved.</span>
          <div className="social-links"><a href="https://github.com" aria-label="GitHub"><Github size={18} /></a><a href="https://linkedin.com" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="https://instagram.com" aria-label="Instagram"><Instagram size={18} /></a></div>
          <span>Designed for what’s next.</span>
        </div>
      </div>
    </footer>
  )
}
