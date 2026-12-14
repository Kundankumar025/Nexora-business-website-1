import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/siteData'

const filters = ['All work', 'Web design', 'Web development', 'Branding']

export default function Portfolio() {
  const [active, setActive] = useState('All work')
  const visible = useMemo(() => active === 'All work' ? projects : projects.filter(project => project.category === active), [active])
  return (
    <div className="page container">
      <motion.div className="page-hero" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className="eyebrow">A FEW GOOD STORIES</p><h1>Work that works.<br /><span className="gradient-text">And feels right.</span></h1>
        <p>Different challenges, different industries, one shared ambition: make the complex feel clear and the ordinary feel remarkable.</p>
      </motion.div>
      <section className="section page-section">
        <SectionHeading eyebrow="SELECTED PROJECTS" title="A look at what we make." />
        <div className="filter-row" role="group" aria-label="Filter projects">
          {filters.map(filter => <button key={filter} onClick={() => setActive(filter)} className={`filter-button ${active === filter ? 'filter-active' : ''}`} aria-pressed={active === filter}>{filter}</button>)}
        </div>
        <motion.div layout className="project-grid portfolio-grid">{visible.map(project => <motion.div layout key={project.id}><ProjectCard project={project} /></motion.div>)}</motion.div>
        {visible.length === 0 && <p className="empty-state">No projects in this category yet.</p>}
      </section>
    </div>
  )
}
