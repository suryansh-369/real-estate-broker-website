'use client'
import { useState } from 'react'

export function EnquiryForm({ property }: { property: string }) {
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (saving || done) return
    setSaving(true); setError('')
    const values = Object.fromEntries(new FormData(event.currentTarget).entries())
    try {
      const response = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
      if (!response.ok) throw new Error('Could not send your enquiry. Please try again.')
      setDone(true)
    } catch (e) { setError(e instanceof Error ? e.message : 'Could not send your enquiry. Please try again.') }
    finally { setSaving(false) }
  }
  return <form className="enquiry" onSubmit={submit}><h3>Let’s arrange a viewing</h3><p>Share a few details and the broker will be in touch.</p><label>Interested in<input name="property" value={property} readOnly/></label><label>Your name<input required name="name" autoComplete="name" placeholder="Full name"/></label><label>Phone number<input required name="phone" type="tel" autoComplete="tel" placeholder="+91"/></label><label>Email (optional)<input name="email" type="email" autoComplete="email" placeholder="you@example.com"/></label><label>Preferred contact<select name="contact"><option>Phone call</option><option>WhatsApp</option><option>Email</option></select></label><label>Message<textarea required name="message" defaultValue={`I’d like to know more about ${property}.`}/></label><button className="button" type="submit" disabled={done || saving}>{done?'Enquiry sent':saving?'Sending…':'Send an enquiry'}</button>{done&&<div role="status" className="success">Thank you. Your enquiry has been sent to the broker.</div>}{error&&<div role="alert" className="success">{error}</div>}</form>
}
