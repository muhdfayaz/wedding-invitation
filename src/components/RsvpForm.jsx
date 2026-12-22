import { useState } from 'react'
import { Check, Send } from 'lucide-react'

/**
 * The invitation's RSVP: the same questions as the Google Form, answered on the
 * page and posted straight to the form, so replies appear in its Responses tab.
 * Google gives no readable answer to a request from another site, so "sent"
 * means the request left the browser; a network failure shows an error instead.
 */
export default function RsvpForm({ form, fallbackUrl }) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const submit = async (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = new URLSearchParams()
    for (const [key, value] of data) body.append(key, String(value).trim())
    body.append('fvv', '1')
    body.append('pageHistory', '0')

    setStatus('sending')
    try {
      await fetch(form.action, { method: 'POST', mode: 'no-cors', body })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="rsvp rsvp--sent" role="status">
        <Check size={28} aria-hidden="true" />
        <p>Thank you. Your reply has been sent.</p>
        <button type="button" className="rsvp__again" onClick={() => setStatus('idle')}>
          Send another reply
        </button>
      </div>
    )
  }

  return (
    <form className="rsvp" onSubmit={submit}>
      {form.questions.map((question) => (
        <fieldset key={question.entry} className="rsvp__question" disabled={status === 'sending'}>
          <legend>
            {question.label}
            {question.required && <span aria-hidden="true"> *</span>}
          </legend>
          {question.type === 'choice' ? (
            <div className="rsvp__options">
              {question.options.map((option) => (
                <label key={option} className="rsvp__option">
                  <input type="radio" name={question.entry} value={option} required={question.required} />
                  <span>{option.replace(/\s{2,}/g, ' ')}</span>
                </label>
              ))}
            </div>
          ) : (
            <textarea name={question.entry} rows={3} aria-label={question.label} required={question.required} />
          )}
        </fieldset>
      ))}
      {status === 'error' && (
        <p className="rsvp__error" role="alert">
          That did not go through. Please check your connection and try again
          {fallbackUrl && (
            <>
              , or{' '}
              <a href={fallbackUrl} target="_blank" rel="noreferrer">
                open the form
              </a>
            </>
          )}
          .
        </p>
      )}
      <button type="submit" className="button button--solid" disabled={status === 'sending'}>
        <Send size={16} aria-hidden="true" /> {status === 'sending' ? 'Sending…' : 'Send'}
      </button>
    </form>
  )
}
