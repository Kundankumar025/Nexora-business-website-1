import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import ServiceCard from '../components/ServiceCard'
import Button from '../components/Button'
import { services } from '../data/siteData'

export default function Services() {
  return (
    <div className="page container">
      <motion.div className="page-hero" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className="eyebrow">OUR EXPERTISE</p><h1>Thoughtful work.<br /><span className="gradient-text">Meaningful results.</span></h1>
        <p>We bring strategy, creativity and technology together to solve the right problems — and create opportunities worth chasing.</p>
      </motion.div>
      <section className="section page-section"><SectionHeading eyebrow="HOW WE HELP" title="A connected set of capabilities." description="The best outcomes happen when every part of the experience works together." /><div className="service-grid service-grid-full">{services.map(service => <ServiceCard key={service.number} service={service} />)}</div></section>
      <section className="cta-section"><div className="cta-panel"><p className="eyebrow">LET’S BUILD SOMETHING</p><h2>Not sure where to start?<br /><span className="gradient-text">That’s where we come in.</span></h2><Button>Talk to our team</Button></div></section>
    </div>
  )
}
