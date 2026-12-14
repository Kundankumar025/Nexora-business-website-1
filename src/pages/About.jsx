import { motion } from 'framer-motion'
import { Compass, HeartHandshake, Lightbulb, Target } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { stats } from '../data/siteData'
import Button from '../components/Button'

const values = [
  { icon: Compass, title: 'Stay curious', text: 'Ask better questions, challenge assumptions and keep learning.' },
  { icon: HeartHandshake, title: 'Work together', text: 'The best work comes from trust, openness and shared ownership.' },
  { icon: Lightbulb, title: 'Make it meaningful', text: 'Choose clarity over noise and create things that genuinely help.' },
  { icon: Target, title: 'Care about craft', text: 'Sweat the details, respect the process and always aim higher.' },
]

export default function About() {
  return (
    <div className="page container">
      <motion.div className="page-hero" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className="eyebrow">A BIT ABOUT US</p><h1>Good people.<br /><span className="gradient-text">Good thinking. Good work.</span></h1>
        <p>Nexora is an independent digital studio built around a simple belief: technology should make life and business better.</p>
      </motion.div>
      <section className="about-story">
        <div className="about-image"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85" alt="Creative team collaborating around a table" loading="lazy" /><span>CURIOUS MINDS, SHARED PURPOSE.</span></div>
        <div className="about-copy"><p className="eyebrow">OUR POINT OF VIEW</p><h2>We believe the future belongs to businesses that <span className="gradient-text">keep moving.</span></h2><p>That means staying curious, embracing change and making thoughtful decisions. We work alongside teams to turn ambition into action — combining clear strategy, purposeful design and dependable technology.</p><p>We keep our process collaborative and our focus practical. No unnecessary complexity. Just good people doing considered work.</p><Button>Work with us</Button></div>
      </section>
      <section className="section"><SectionHeading eyebrow="WHAT GUIDES US" title="A few things we believe in." description="These principles shape how we think, how we collaborate and what we put into the world." /><div className="values-grid">{values.map(({ icon: Icon, title, text }, i) => <article className="value-card" key={title}><span className="value-number">0{i + 1}</span><Icon size={25} /><h3>{title}</h3><p>{text}</p></article>)}</div></section>
      <section className="about-stats"><div className="about-stats-heading"><p className="eyebrow">THE NUMBERS, BRIEFLY</p><h2>Experience with<br /><span className="gradient-text">room to grow.</span></h2></div><div className="stats-grid">{stats.map(stat => <div className="stat" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div></section>
    </div>
  )
}
