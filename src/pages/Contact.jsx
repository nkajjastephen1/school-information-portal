import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Valid email is required'
    if (!form.subject.trim()) e.subject = 'Subject is required'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  function handleSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length === 0) {
      setSuccess(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    }
  }

  function handleChange(ev) {
    setForm({ ...form, [ev.target.name]: ev.target.value })
  }

  return (
    <section className="page container">
      <h1>Contact Us</h1>
      <p>Email: info@schoolportal.edu | Phone: +254 700 000 000 | Location: Uganda</p>
      {success && <p className="success">Thank you! Your message has been received.</p>}
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" value={form.name} onChange={handleChange} />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" value={form.email} onChange={handleChange} />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="subject">Subject</label>
          <input id="subject" name="subject" value={form.subject} onChange={handleChange} />
          {errors.subject && <span className="error">{errors.subject}</span>}
        </div>
        <div className="field">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" value={form.message} onChange={handleChange} />
          {errors.message && <span className="error">{errors.message}</span>}
        </div>
        <button type="submit" className="btn">Send Message</button>
      </form>
    </section>
  )
}

export default Contact
