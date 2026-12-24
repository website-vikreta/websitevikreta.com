'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import type { PortableTextBlock } from '@portabletext/react'
import PortableTextContent from '@/components/ui/PortableTextContent'
import { SocialShare } from '@/components/ui/SocialShare'
import Turnstile, { type TurnstileHandle } from '@/components/wv/Turnstile'
import { Arrow, Chevron, KineticTitle, Magnetic, Reveal, Star } from '@/components/wv/ui'
import { trackJobApplicationSubmit } from '@/lib/analytics'

interface Opening {
  _id: string
  title: string
  slug: string
  type: string
  stipend: string
  positions: number
  isActive: boolean
  shortDescription: string
  description?: PortableTextBlock[]
  prerequisites: string[]
  skills: string[]
  metaTitle?: string
  metaDescription?: string
  metaKeywords?: string[]
}

interface FormState {
  name: string
  email: string
  phone: string
  notes: string
}

interface FormErrors {
  name?: string
  email?: string
  resume?: string
}

export default function CareerDetailClient({ opening }: { opening: Opening }) {
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState<FormState>({ name: '', email: '', phone: '', notes: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [submitError, setSubmitError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [fileInputKey, setFileInputKey] = useState(0)
  const turnstileRef = useRef<TurnstileHandle | null>(null)

  async function handleSubmit() {
    const newErrors: FormErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Required'
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Valid email required'
    }
    if (!resumeFile) newErrors.resume = 'Please upload your resume'
    if (resumeFile && resumeFile.size > 5 * 1024 * 1024) {
      newErrors.resume = 'File too large. Maximum size is 5MB.'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Bot check must pass before the resume is uploaded.
    const verified = await turnstileRef.current?.verify()
    if (verified === false) return

    setSubmitting(true)
    setSubmitError('')

    try {
      const fd = new FormData()
      fd.append('name', formData.name)
      fd.append('email', formData.email)
      fd.append('phone', formData.phone)
      fd.append('notes', formData.notes)
      fd.append('openingId', opening._id)
      fd.append('openingTitle', opening.title)
      fd.append('openingSlug', opening.slug)
      fd.append('resume', resumeFile!)
      fd.append('token', turnstileRef.current?.getToken() ?? '')

      const res = await fetch('/api/careers/apply', { method: 'POST', body: fd })
      const data = await res.json()

      if (!res.ok) {
        setSubmitError(data.error ?? 'Something went wrong.')
        return
      }

      setSubmitted(true)
      trackJobApplicationSubmit(opening.slug)
    } catch {
      setSubmitError('Something went wrong. Please try again.')
    } finally {
      turnstileRef.current?.reset()
      setSubmitting(false)
    }
  }

  function resetForm() {
    setSubmitted(false)
    setFormData({ name: '', email: '', phone: '', notes: '' })
    setResumeFile(null)
    setErrors({})
    setSubmitError('')
    setFileInputKey((k) => k + 1)
  }

  return (
    <main>
      <section className="wv-page wv-cd-hero" aria-label="Role overview">
        <div className="wv-grid-bg" aria-hidden />
        <div className="wv-wrap">
          <Link href="/careers" className="wv-cd-back">
            <Chevron />
            Back to careers
          </Link>
          <h1 className="wv-h1 wv-page-h1 wv-cd-h1">
            <KineticTitle as="span" lines={[opening.title]} delay={0.08} />
          </h1>
          <Reveal delay={0.25}>
            <p className="wv-page-lead">{opening.shortDescription}</p>
            <div className="wv-cd-meta">
              {opening.isActive ? (
                <span className="wv-pill">
                  <i className="wv-dot" /> Open role
                </span>
              ) : (
                <span className="wv-pill">Closed</span>
              )}
              <span>
                <Star /> {opening.type}
              </span>
              <span>
                ₹{opening.stipend} / month
              </span>
              <span>
                {opening.positions} {opening.positions === 1 ? 'position' : 'positions'} available
              </span>
            </div>
            <div className="wv-cd-share">
              <SocialShare path={`/careers/${opening.slug}`} title={opening.title} campaign="careers" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wv-cd-body">
        <div className="wv-wrap wv-cd-grid">
          <div className="wv-cd-info">
            {opening.description && opening.description.length > 0 && (
              <div className="wv-cd-sec">
                <h2>About the Internship</h2>
                <div className="wv-cd-prose">
                  <PortableTextContent value={opening.description} />
                </div>
              </div>
            )}

            <div className="wv-cd-sec">
              <h2>Prerequisites</h2>
              <ul className="wv-cd-list">
                {opening.prerequisites.map((p) => (
                  <li key={p}>
                    <Star />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="wv-cd-sec">
              <h2>Skills You Will Work With</h2>
              <div className="wv-card-tags">
                {opening.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          </div>

          <aside className="wv-ct-card wv-cd-form-card" aria-label="Application form">
            {!opening.isActive ? (
              <div className="wv-cd-closed">
                <h2>Applications closed</h2>
                <p>
                  We&apos;re not accepting applications for this role right now. Check back later or browse other open roles.
                </p>
                <Magnetic>
                  <Link href="/careers" className="wv-btn wv-btn-y">
                    Browse open roles <Arrow size={15} />
                  </Link>
                </Magnetic>
              </div>
            ) : submitted ? (
              <div className="wv-cd-done">
                <p>
                  Thanks for applying, our team will review your application and get back within 5 to 7 working days.
                </p>
                <button type="button" onClick={resetForm} className="wv-link">
                  Submit another application <Arrow size={14} />
                </button>
              </div>
            ) : (
              <>
                <h2>Apply now!</h2>
                <p className="wv-cd-form-note">Takes under two minutes. PDF resume required.</p>

                <div className="wv-ct-form">
                  <div className="wv-ct-field">
                    <label htmlFor="career-name" className="wv-cd-field-label">Full Name</label>
                    <input
                      id="career-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Jane Doe"
                      disabled={submitting}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && <p className="wv-ct-err">{errors.name}</p>}
                  </div>

                  <div className="wv-ct-field">
                    <label htmlFor="career-email" className="wv-cd-field-label">Email</label>
                    <input
                      id="career-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="jane@company.com"
                      disabled={submitting}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && <p className="wv-ct-err">{errors.email}</p>}
                  </div>

                  <div className="wv-ct-field">
                    <label htmlFor="career-phone" className="wv-cd-field-label">
                      Phone <span>(optional)</span>
                    </label>
                    <input
                      id="career-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="+91 98765 43210"
                      disabled={submitting}
                    />
                  </div>

                  <div className="wv-ct-field">
                    <label htmlFor="career-notes" className="wv-cd-field-label">
                      Notes / Links <span>(optional)</span>
                    </label>
                    <textarea
                      id="career-notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                      placeholder="Portfolio, LinkedIn, GitHub, or anything else you'd like to share"
                      disabled={submitting}
                    />
                  </div>

                  <div className="wv-ct-field">
                    <label htmlFor="career-resume" className="wv-cd-field-label">
                      Resume (PDF, max 5MB)
                    </label>
                    <input
                      id="career-resume"
                      key={fileInputKey}
                      type="file"
                      accept=".pdf"
                      disabled={submitting}
                      className="wv-cd-file"
                      aria-invalid={!!errors.resume}
                      onChange={(e) => {
                        const file = e.target.files?.[0] ?? null
                        setResumeFile(file)
                        if (file && file.size > 5 * 1024 * 1024) {
                          setErrors((prev) => ({ ...prev, resume: 'File too large. Maximum size is 5MB.' }))
                        } else {
                          setErrors((prev) => ({ ...prev, resume: undefined }))
                        }
                      }}
                    />
                    {errors.resume && <p className="wv-ct-err">{errors.resume}</p>}
                  </div>

                  <Turnstile ref={turnstileRef} />

                  {submitError && (
                    <p className="wv-ct-err" role="alert">
                      {submitError}
                    </p>
                  )}

                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSubmit}
                    className="wv-btn wv-btn-y"
                  >
                    {submitting ? (
                      <>
                        <span className="wv-cd-spin" aria-hidden />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Submit Application <Arrow size={15} />
                      </>
                    )}
                  </button>

                  <p className="wv-cd-form-note">
                    We review every application and get back within 5 to 7 working days.
                  </p>
                </div>
              </>
            )}
          </aside>
        </div>
      </section>
    </main>
  )
}
