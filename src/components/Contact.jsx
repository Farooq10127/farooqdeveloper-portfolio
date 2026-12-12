
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

function Contact() {
  const form = useRef()

  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    setSending(true)
    setStatus('')

    try {
      await emailjs.sendForm(
        'service_35ivvuu',
        'template_a1sp72h',
        form.current,
        {
          publicKey: 'n66wvW6Pw7hubMgNe',
        }
      )

      setStatus('success')
      form.current.reset()
    } catch (error) {
      console.error('EmailJS Error:', error)
      setStatus('error')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="container">

        <p className="section-subtitle">GET IN TOUCH</p>

        <h2 className="section-title">
          Let's Work <span>Together</span>
        </h2>

        <p className="contact-description">
          Have a project in mind or want to work together?
          Fill out the form below and let's discuss your project.
        </p>

        <form
          ref={form}
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <div className="contact-form-group">
            <label htmlFor="contact-name">Full Name</label>
            <input
              type="text"
              id="contact-name"
              name="name"
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="contact-form-group">
            <label htmlFor="contact-email">Email Address</label>
            <input
              type="email"
              id="contact-email"
              name="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="contact-form-group">
            <label htmlFor="contact-subject">Project Subject</label>
            <input
              type="text"
              id="contact-subject"
              name="subject"
              placeholder="What is your project about?"
              required
            />
          </div>

          <div className="contact-form-group">
            <label htmlFor="contact-message">Your Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows="6"
              placeholder="Tell me about your project..."
              required
            ></textarea>
          </div>

          <button
            type="submit"
            className="btn-primary"
            disabled={sending}
          >
            {sending ? 'Sending Message...' : 'Send Message →'}
          </button>

          {status === 'success' && (
            <p className="contact-success">
              Your message has been sent successfully!
              Thank you for contacting me.
            </p>
          )}

          {status === 'error' && (
            <p className="contact-error">
              Something went wrong. Please try again.
            </p>
          )}

        </form>

        <p className="contact-email">
          Or email me directly:
          <a href="mailto:farooqjan2876@gmail.com">
            {' '}farooqjan2876@gmail.com
          </a>
        </p>

      </div>
    </section>
  )
}

export default Contact
