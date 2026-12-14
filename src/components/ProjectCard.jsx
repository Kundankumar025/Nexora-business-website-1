import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <img src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1000&q=85`} alt={`${project.title} project preview`} loading="lazy" />
        <span className="project-arrow"><ArrowUpRight /></span>
      </div>
      <div className="project-meta"><span>{project.category}</span><span>{project.type}</span></div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
    </article>
  )
}
