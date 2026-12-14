import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const links = [
  ['Home', '/'], ['Services', '/services'], ['Portfolio', '/portfolio'], ['About', '/about'], ['Contact', '/contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()
  const close = () => setOpen(false)

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        <Link to="/" className="brand" onClick={close}><span className="brand-mark">N</span> NEXORA<span className="brand-dot">.</span></Link>
        <div className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(([label, path]) => (
            <NavLink key={path} to={path} onClick={close} className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>
          ))}
          <Link to="/contact" className="mobile-cta" onClick={close}>Start a project <ArrowUpRight size={16} /></Link>
        </div>
        <div className="nav-actions">
          <button className="icon-button theme-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link to="/contact" className="nav-cta">Let’s talk <ArrowUpRight size={16} /></Link>
          <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
