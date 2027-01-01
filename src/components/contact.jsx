import { useState, useRef } from 'react'
import { useStickyProgress, stepProgress } from '../hooks/useScrollProgress'

const initialState = {
  name: '',
  email: '',
  message: '',
}

export const Contact = (props) => {
  const [{ name, email, message }, setState] = useState(initialState)
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)
  const [copiedField, setCopiedField] = useState('')
  const sectionRef = useRef(null)
  const progress = useStickyProgress(sectionRef)
  const headerP = stepProgress(progress, 0.02, 0.35)
  const leftP = stepProgress(progress, 0.14, 0.45)
  const rightP = stepProgress(progress, 0.24, 0.45)

  const handleChange = (e) => {
    const { name, value } = e.target
    setState((prevState) => ({ ...prevState, [name]: value }))
  }
  const clearState = () => setState({ ...initialState })

  const copyValue = (label, value) => {
    if (!value || !navigator.clipboard) return
    navigator.clipboard.writeText(value)
    setCopiedField(label)
    setTimeout(() => setCopiedField(''), 1800)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)
    setStatus({ type: '', text: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message.')
      }

      setStatus({ type: 'success', text: 'Message sent successfully!' })
      clearState()
    } catch (error) {
      setStatus({
        type: 'danger',
        text: error.message || 'Failed to send message. Please try again.',
      })
    } finally {
      setSending(false)
    }
  }

  return (
    <section id='contact' ref={sectionRef} className='ai-sticky-stage'>
      <div className='ai-sticky-inner'>
        <div className='container'>
        <div
          className='ai-section-header'
          style={{
            opacity: headerP,
            transform: `translateY(${(1 - headerP) * 30}px)`,
          }}
        >
          <span className='ai-section-tag'>{'// Connect'}</span>
          <h2 className='ai-section-title'>Get In Touch</h2>
          <p className='ai-section-subtitle'>
            Have an AI engineering role, architecture challenge, or full-stack
            project? Send a direct message.
          </p>
        </div>

        <div className='ai-contact-grid'>
          <div
            className='ai-card'
            style={{
              opacity: leftP,
              transform: `translateX(${(1 - leftP) * -40}px) scale(${0.95 + leftP * 0.05})`,
            }}
          >
            <form name='sentMessage' onSubmit={handleSubmit}>
              <div className='row'>
                <div className='col-md-6'>
                  <div className='form-group'>
                    <input
                      type='text'
                      id='name'
                      name='name'
                      className='form-control'
                      placeholder='Your Name'
                      value={name}
                      required
                      onChange={handleChange}
                    />
                  </div>
                </div>
                <div className='col-md-6'>
                  <div className='form-group'>
                    <input
                      type='email'
                      id='email'
                      name='email'
                      className='form-control'
                      placeholder='Your Email'
                      value={email}
                      required
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>
              <div className='form-group'>
                <textarea
                  name='message'
                  id='message'
                  className='form-control'
                  rows='5'
                  placeholder='Tell me about your project or opportunity...'
                  value={message}
                  required
                  onChange={handleChange}
                ></textarea>
              </div>
              <div id='success'>
                {status.text && (
                  <div className={`alert alert-${status.type}`}>
                    {status.text}
                  </div>
                )}
              </div>
              <button
                type='submit'
                className='btn-ai-primary'
                disabled={sending}
              >
                <i className='fa fa-paper-plane'></i>
                {sending ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <div
            className='ai-card'
            style={{
              opacity: rightP,
              transform: `translateX(${(1 - rightP) * 40}px) scale(${0.95 + rightP * 0.05})`,
            }}
          >
              <h3 style={{ marginTop: 0, marginBottom: '20px', fontSize: '20px' }}>
                Contact Details
              </h3>

              <div style={{ marginBottom: '18px' }}>
                <div style={{ color: '#22d3ee', fontSize: '12px', fontWeight: 600 }}>
                  <i className='fa fa-map-marker'></i> LOCATION
                </div>
                <div style={{ color: '#cbd5e1', marginTop: '4px' }}>
                  {props.data ? props.data.address : 'Vadodara, Gujarat, India'}
                </div>
              </div>

              <div style={{ marginBottom: '18px' }}>
                <div style={{ color: '#22d3ee', fontSize: '12px', fontWeight: 600 }}>
                  <i className='fa fa-phone'></i> PHONE
                </div>
                <div style={{ color: '#cbd5e1', marginTop: '4px' }}>
                  {props.data ? props.data.phone : 'loading'}
                  {props.data && (
                    <button
                      type='button'
                      className='ai-copy-btn'
                      onClick={() => copyValue('phone', props.data.phone)}
                    >
                      {copiedField === 'phone' ? 'Copied!' : 'Copy'}
                    </button>
                  )}
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <div style={{ color: '#22d3ee', fontSize: '12px', fontWeight: 600 }}>
                  <i className='fa fa-envelope-o'></i> EMAIL
                </div>
                <div style={{ color: '#cbd5e1', marginTop: '4px', wordBreak: 'break-all' }}>
                  {props.data ? props.data.email : 'loading'}
                  {props.data && (
                    <button
                      type='button'
                      className='ai-copy-btn'
                      onClick={() => copyValue('email', props.data.email)}
                    >
                      {copiedField === 'email' ? 'Copied!' : 'Copy'}
                    </button>
                  )}
                </div>
              </div>

              <div className='social' style={{ borderTop: '1px solid rgba(148,163,184,0.14)', paddingTop: '20px', marginTop: 0 }}>
                <ul style={{ display: 'flex', gap: '12px', padding: 0, listStyle: 'none', margin: 0 }}>
                  <li>
                    <a
                      href={props.data ? props.data.github : '/'}
                      target='_blank'
                      rel='noreferrer'
                    >
                      <i className='fa fa-github'></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href={props.data ? props.data.twitter : '/'}
                      target='_blank'
                      rel='noreferrer'
                    >
                      <i className='fa fa-linkedin'></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href={props.data ? props.data.facebook : '/'}
                      target='_blank'
                      rel='noreferrer'
                    >
                      <i className='fa fa-facebook'></i>
                    </a>
                  </li>
                  <li>
                    <a
                      href={props.data ? props.data.youtube : '/'}
                      target='_blank'
                      rel='noreferrer'
                    >
                      <i className='fa fa-instagram'></i>
                    </a>
                  </li>
                </ul>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  )
}
