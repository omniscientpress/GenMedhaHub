'use client'

import type { FormEvent } from 'react'

import { SITE } from '@/config/content'
import { Button } from '@/components/ui/button'

const TYPES = [
  'Not sure yet',
  'AI & Intelligent Systems',
  'Web Engineering',
  'Digital Products',
  'Mobile Applications',
  'Commerce Engineering',
  'Digital Transformation & Growth',
]

export function ContactForm() {
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') ?? '')
    const company = String(data.get('company') ?? '')
    const email = String(data.get('email') ?? '')
    const region = String(data.get('region') ?? '')
    const type = String(data.get('type') ?? '')
    const message = String(data.get('message') ?? '')
    const body = [
      `Name: ${name}`,
      `Company: ${company}`,
      `Email: ${email}`,
      `Region / timezone: ${region}`,
      `Project type: ${type}`,
      '',
      message,
    ].join('\n')
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Project brief — ${company || name}`)}&body=${encodeURIComponent(body)}`
    window.location.href = href
  }

  const field = 'border-border bg-secondary/40 mt-1.5 w-full rounded-md border px-3 py-2.5 text-sm outline-none focus-visible:outline-ring focus-visible:outline-2'
  const label = 'block text-sm font-medium'

  return (
    <form onSubmit={onSubmit} className="mt-10 max-w-xl space-y-4">
      <p className="text-muted-foreground text-sm">
        Opens your email to {SITE.email}. Transactional sending (Resend) comes in Phase 2.
      </p>
      <label className={label}>
        Name
        <input name="name" required className={field} autoComplete="name" />
      </label>
      <label className={label}>
        Company
        <input name="company" className={field} autoComplete="organization" />
      </label>
      <label className={label}>
        Email
        <input name="email" type="email" required className={field} autoComplete="email" />
      </label>
      <label className={label}>
        Country / timezone
        <input name="region" className={field} />
      </label>
      <label className={label}>
        Project type
        <select name="type" className={field}>
          {TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>
      <label className={label}>
        Message
        <textarea name="message" required rows={6} className={field} />
      </label>
      <Button type="submit">Send brief</Button>
    </form>
  )
}
