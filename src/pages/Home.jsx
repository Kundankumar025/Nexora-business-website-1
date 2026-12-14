import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Play, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import { services, projects, stats } from '../data/siteData'

const rise = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } }

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <motion.div className="hero-content" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: .13 } } }}>
          <motion.div variants={rise} className="hero-pill"><Sparkles size={14} /> Independent digital studio <span className="pill-dot" /> Available for projects</motion.div>
          <motion.h1 variants={rise}>Ideas into impact.<br /><span className="gradient-text">Digital by design.</span></motion.h1>
          <motion.p variants={rise} className="hero-copy">We partner with ambitious people to build meaningful brands, digital products and experiences that move business forward.</motion.p>
          <motion.div variants={rise} className="hero-actions"><Button>Start a project</Button><Link to="/portfolio" className="text-link"><span className="play-icon"><Play size={13} fill="currentColor" /></span> Explore our work</Link></motion.div>
          <motion.div variants={rise} className="hero-footnote"><span>SCROLL TO EXPLORE</span><ArrowDown size={16} /></motion.div>
        </motion.div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: .9, delay: .25 }}>
          <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" />
          <div className="visual-core"><span>N</span><small>THINK<br />FORWARD</small></div>
          <div className="floating-card card-top"><span className="mini-dot" /> Strategy first <strong>↗</strong></div>
          <div className="floating-card card-bottom"><span className="card-spark">✳</span><div><strong>Built for growth</strong><small>Design · Technology · People</small></div></div>
          <div className="visual-caption">CREATIVITY MEETS CLARITY / 2026</div>
        </motion.div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><span>MADE TO MOVE BUSINESS FORWARD</span><div className="trust-words"><b>Strategy</b><i>✳</i><b>Design</b><i>✳</i><b>Technology</b><i>✳</i><b>Growth</b></div></div></section>

      <section className="section container">
        <SectionHeading eyebrow="WHAT WE DO" title={<>Everything you need.<br /><span className="muted-heading">Nothing you don’t.</span></>} description="From the first spark of an idea to the final detail, we bring the right people and thinking together to make it real." />
        <div className="service-grid">{services.slice(0, 3).map(item => <ServiceCard key={item.number} service={item} />)}</div>
        <div className="section-link"><Link to="/services">Explore all services <ArrowUpRight size={17} /></Link></div>
      </section>

      <section className="section work-section">
        <div className="container">
          <SectionHeading eyebrow="SELECTED WORK" title={<>Built with purpose.<br /><span className="muted-heading">Made to matter.</span></>} description="A selection of collaborations where clear thinking and considered craft created something special." />
          <div className="project-grid">{projects.slice(0, 2).map(project => <ProjectCard key={project.id} project={project} />)}</div>
          <div className="section-link"><Link to="/portfolio">View all projects <ArrowUpRight size={17} /></Link></div>
        </div>
      </section>

      <section className="stats-section container"><div className="stats-intro"><p className="eyebrow">A LITTLE PERSPECTIVE</p><h2>Small team.<br /><span className="gradient-text">Big energy.</span></h2></div><div className="stats-grid">{stats.map(stat => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></section>

      <section className="cta-section container"><div className="cta-panel"><div className="cta-glow" /><p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p><h2>Have a challenge?<br /><span className="gradient-text">We’re all ears.</span></h2><p>Tell us where you want to go. We’ll help you figure out how to get there.</p><Button>Tell us about your project</Button><span className="cta-decoration">N.</span></div></section>
    </>
  )
}
