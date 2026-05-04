'use client'
import { useState } from 'react'
import { CheckIcon } from '@/components/ui/Icons'

const TIMES = ['12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM', '6:00 PM']

export function BookingForm({ sessionType }: { sessionType: string }) {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-white border border-lav-200 p-12 text-center rounded-sm">
        <div className="inline-flex w-16 h-16 rounded-full bg-botanical/15 text-botanical items-center justify-center mb-6">
          <CheckIcon className="w-8 h-8" />
        </div>
        <h3 className="font-display text-3xl text-charcoal mb-3">You're booked.</h3>
        <p className="font-body text-base text-stone leading-relaxed max-w-md mx-auto">
          A confirmation is on its way to your inbox. We can't wait to see you at 65 East 4th Street.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="bg-white border border-lav-200 rounded-sm overflow-hidden">
      <div className="p-7 lg:p-9 bg-lav-50 border-b border-lav-100">
        <h2 className="font-heading text-2xl text-charcoal mb-5">How to Book</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            'Select your session type above',
            'Pick a date and time below',
            'We\'ll email instant confirmation',
          ].map((step, i) => (
            <div key={step} className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-lav-700 text-white flex items-center justify-center font-display text-sm font-semibold shrink-0">
                {i + 1}
              </span>
              <span className="font-body text-sm text-charcoal">{step}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-7 lg:p-10 space-y-7">
        <div className="flex items-center gap-3 pb-4 border-b border-lav-100">
          <span className="font-label text-[10px] tracking-[0.3em] uppercase text-stone">Selected:</span>
          <span className="font-display text-xl text-lav-700 italic capitalize">{sessionType} Session</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Full Name">
            <input
              type="text"
              required
              className="w-full font-body text-base bg-cream border border-lav-200 px-4 py-3.5 focus:outline-none focus:border-lav-700 transition"
              placeholder="Your name"
            />
          </Field>
          <Field label="Email">
            <input
              type="email"
              required
              className="w-full font-body text-base bg-cream border border-lav-200 px-4 py-3.5 focus:outline-none focus:border-lav-700 transition"
              placeholder="you@example.com"
            />
          </Field>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Field label="Phone">
            <input
              type="tel"
              className="w-full font-body text-base bg-cream border border-lav-200 px-4 py-3.5 focus:outline-none focus:border-lav-700 transition"
              placeholder="(555) 555-5555"
            />
          </Field>
          <Field label="Date">
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full font-body text-base bg-cream border border-lav-200 px-4 py-3.5 focus:outline-none focus:border-lav-700 transition"
            />
          </Field>
        </div>

        <Field label="Available Times">
          <div className="flex flex-wrap gap-2">
            {TIMES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTime(t)}
                className={`font-label text-xs tracking-[0.2em] uppercase px-5 py-3 border transition
                  ${time === t
                    ? 'bg-lav-700 text-white border-lav-700'
                    : 'bg-cream text-charcoal border-lav-200 hover:border-lav-500'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </Field>

        <Field label="Anything we should know? (optional)">
          <textarea
            rows={3}
            className="w-full font-body text-base bg-cream border border-lav-200 px-4 py-3.5 focus:outline-none focus:border-lav-700 transition resize-none"
            placeholder="Special occasion, scent preferences, accessibility needs…"
          />
        </Field>

        <button
          type="submit"
          className="w-full bg-lav-700 text-white font-label text-xs tracking-[0.3em] uppercase py-5 hover:bg-lav-900 transition"
        >
          Confirm Booking
        </button>
        <p className="font-note italic text-xs text-stone text-center">
          Free cancellation up to 24 hours before your session.
        </p>
      </div>
    </form>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-label text-[10px] tracking-[0.3em] uppercase text-stone mb-2 block">
        {label}
      </span>
      {children}
    </label>
  )
}
