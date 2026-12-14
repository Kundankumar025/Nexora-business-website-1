import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Button({ to = '/contact', children = 'Let’s talk', variant = 'primary', className = '' }) {
  return (
    <Link to={to} className={`button button-${variant} ${className}`}>
      {children}<ArrowUpRight size={17} />
    </Link>
  )
}
