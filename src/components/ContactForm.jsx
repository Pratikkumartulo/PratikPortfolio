import { useState } from 'react'
import { profile } from '../data/profile'
import { useIsland } from 'motion-island-web/react'


const endpoint = import.meta.env.VITE_FORM_ENDPOINT

export default function ContactForm() {
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const island = useIsland({ theme: 'ios', expandedWidth: 300, restOffset: -60, activeOffset: 20 })

  if (!endpoint) {
    return (
      <p className="form-note">
        The contact form is not configured, so nothing would be sent. {profile.email
          ? <>Write to <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.</>
          : 'Add your email in src/data/profile.js, or set VITE_FORM_ENDPOINT (see README).'}
      </p>
    )
  }

  
async function onSubmit(e) {
  e.preventDefault()

  const form = e.currentTarget
  const data = Object.fromEntries(new FormData(form))

  const errs = {}

  if (!data.name.trim()) {
    errs.name = 'Enter your name.'
  }

  if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    errs.email = 'Enter a valid email address.'
  }

  if (data.message.trim().length < 10) {
    errs.message = 'Write at least 10 characters.'
  }

  setErrors(errs)

  if (Object.keys(errs).length) {
    island.error('Check the form fields')
    return
  }

  setStatus('sending')
  island.loading('Sending message...')

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(data),
    })

    const result = await res.json().catch(() => ({}))

    if (!res.ok || result.ok === false) {
      console.error('Formspree response:', res.status, result)
      throw new Error(result.errors?.[0]?.message || `Request failed: ${res.status}`)
    }

    setStatus('sent')
    island.success('Message sent')
    form.reset()
  } catch (error) {
    console.error('Contact form error:', error)
    setStatus('error')
    island.error('Could not send')
  }
}



  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {['name', 'email', 'message'].map((f) => (
        <div key={f} className="field">
          <label htmlFor={f}>{f[0].toUpperCase() + f.slice(1)}</label>
          {f === 'message'
            ? <textarea id={f} name={f} rows="4" aria-invalid={!!errors[f]} aria-describedby={`${f}-e`} />
            : <input id={f} name={f} type={f === 'email' ? 'email' : 'text'} aria-invalid={!!errors[f]} aria-describedby={`${f}-e`} />}
          <span id={`${f}-e`} className="err" role="alert">{errors[f]}</span>
        </div>
      ))}
      <button className="btn btn--primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p role="status" className="form-status">
        {status === 'sent' && 'Message sent. Thank you.'}
        {status === 'error' && 'Could not send. Please try again or email directly.'}
      </p>
    </form>
  )
}
