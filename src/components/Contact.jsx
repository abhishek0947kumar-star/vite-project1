import { useState } from 'react'

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  }

  const validate = () => {
    const errs = {}
    if (!values.name.trim()) errs.name = 'Name is required!'
    if (!values.email.includes('@')) errs.email = 'Enter a valid email!'
    if (values.message.trim().length < 10) errs.message = 'Message must be at least 10 characters!'
    return errs
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length > 0) return

    setStatus('sending')
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setStatus('sent')
    setValues({ name: '', email: '', message: '' })

    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <section id="contact" className="contact-section">
      <h2>Get In Touch</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" value={values.name} onChange={handleChange} />
          {errors.name && <span className="error-msg">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" value={values.email} onChange={handleChange} />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows="5" value={values.message} onChange={handleChange} />
          {errors.message && <span className="error-msg">{errors.message}</span>}
        </div>

        <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : status === 'sent' ? '✅ Message Sent!' : 'Send Message'}
        </button>
      </form>
    </section>
  )
}
