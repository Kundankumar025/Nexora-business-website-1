import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const initial = { name: '', email: '', service: '', budget: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const update = event => {
    const { name, value } = event.target
    setForm(current => ({ ...current, [name]: value }))
    setErrors(current => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'Enter a valid email address.'
    if (!form.service) next.service = 'Please select a service.'
    if (form.message.trim().length < 10) next.message = 'Please add at least 10 characters.'
    return next
  }

  const submit = event => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) setSubmitted(true)
  }

  return (
    <div className="page container">
      <motion.div className="page-hero" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <p className="eyebrow">LET’S TALK</p><h1>Something good<br /><span className="gradient-text">starts with hello.</span></h1>
        <p>Have a project in mind, a question, or just want to say hi? We’d love to hear from you.</p>
      </motion.div>
      <section className="contact-layout">
        <div className="contact-info">
          <p className="eyebrow">GET IN TOUCH</p><h2>Tell us what<br />you’re thinking.</h2><p className="contact-intro">Share a little about your idea and we’ll get back to you as soon as we can.</p>
          <a className="contact-detail" href="mailto:hello@nexora.example"><span><Mail size={19} /></span><div><small>EMAIL US</small><strong>hello@nexora.example</strong></div><ArrowUpRight size={17} /></a>
          <div className="contact-detail"><span><Phone size={19} /></span><div><small>CALL US</small><strong>+91 98765 43210</strong></div></div>
          <div className="contact-detail"><span><MapPin size={19} /></span><div><small>FIND US</small><strong>Working everywhere, India</strong></div></div>
          <div className="availability"><span className="availability-dot" /> Currently accepting selected projects</div>
        </div>
        <div className="contact-form-wrap">
          {submitted ? (
            <div className="success-state"><div className="success-icon"><Send size={26} /></div><p className="eyebrow">MESSAGE READY</p><h2>Thanks, {form.name.split(' ')[0]}!</h2><p>Your form passed validation. This demo does not send or store messages yet; connect a backend or form service to receive submissions.</p><button className="button button-secondary" onClick={() => { setForm(initial); setSubmitted(false) }}>Send another message <ArrowUpRight size={17} /></button></div>
          ) : (
            <form className="contact-form" onSubmit={submit} noValidate>
              <h3>Tell us about your project</h3><p className="form-subtitle">Fields marked * are required.</p>
              <div className="form-row">
                <label>Your name *<input name="name" value={form.name} onChange={update} placeholder="e.g. Kundan Kumar" />{errors.name && <small className="field-error">{errors.name}</small>}</label>
                <label>Email address *<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" />{errors.email && <small className="field-error">{errors.email}</small>}</label>
              </div>
              <div className="form-row">
                <label>What do you need? *<select name="service" value={form.service} onChange={update}><option value="">Choose a service</option><option>Website development</option><option>UI/UX design</option><option>Brand identity</option><option>Digital strategy</option><option>Something else</option></select>{errors.service && <small className="field-error">{errors.service}</small>}</label>
                <label>Estimated budget<select name="budget" value={form.budget} onChange={update}><option value="">Select budget</option><option>Under ₹25,000</option><option>₹25,000 – ₹75,000</option><option>₹75,000 – ₹2,00,000</option><option>₹2,00,000+</option></select></label>
              </div>
              <label>Tell us a little more *<textarea name="message" value={form.message} onChange={update} rows="5" placeholder="What are you looking to create?" />{errors.message && <small className="field-error">{errors.message}</small>}</label>
              <button type="submit" className="button button-primary submit-button">Send your message <ArrowUpRight size={17} /></button>
              <p className="privacy-note">Your information is only used to respond to your enquiry.</p>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
