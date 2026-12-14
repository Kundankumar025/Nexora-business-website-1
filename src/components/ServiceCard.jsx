import { ArrowUpRight, Code2, Palette, TrendingUp, Cloud, Lightbulb, Fingerprint } from 'lucide-react'

const icons = { strategy: Lightbulb, code: Code2, design: Palette, brand: Fingerprint, growth: TrendingUp, cloud: Cloud }

export default function ServiceCard({ service }) {
  const Icon = icons[service.icon] || Code2
  return (
    <article className="service-card">
      <div className="service-card-top"><span>{service.number}</span><span className="service-icon"><Icon size={22} /></span></div>
      <h3>{service.title}</h3><p>{service.description}</p>
      <div className="tag-list">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      <span className="service-card-arrow"><ArrowUpRight size={18} /></span>
    </article>
  )
}
