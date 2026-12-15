import { useWeb3Form } from '../../lib/useWeb3Form'
import { FormStatus } from './FormStatus'

const helpOptions = [
  'Wedding planning',
  'Wedding or event flowers',
  'Homecoming or prom flowers',
  'Flower subscription',
  'Something else',
]

export function ContactForm() {
  const { status, errorMessage, submit } = useWeb3Form({
    accessKey: import.meta.env.VITE_WEB3FORMS_CONTACT_KEY,
    subject: 'New contact form submission — BEST-KC',
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit(e.currentTarget)
      }}
      className="space-y-5"
    >
      <div>
        <label htmlFor="help" className="field-label">
          What can I help with?*
        </label>
        <select id="help" name="What can I help with" required defaultValue="" className="field">
          <option value="" disabled>
            Choose one
          </option>
          {helpOptions.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="field-label">
            First Name
          </label>
          <input id="firstName" name="First Name" type="text" className="field" />
        </div>
        <div>
          <label htmlFor="lastName" className="field-label">
            Last Name
          </label>
          <input id="lastName" name="Last Name" type="text" className="field" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="field-label">
            Email*
          </label>
          <input id="email" name="email" type="email" required className="field" />
        </div>
        <div>
          <label htmlFor="phone" className="field-label">
            Phone
          </label>
          <input id="phone" name="Phone" type="tel" className="field" />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="eventDate" className="field-label">
            Event Date
          </label>
          <input id="eventDate" name="Event Date" type="date" className="field" />
        </div>
        <div>
          <label htmlFor="eventTime" className="field-label">
            Event Time
          </label>
          <input id="eventTime" name="Event Time" type="time" className="field" />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="field-label">
          Message
        </label>
        <textarea id="message" name="Message" rows={5} className="field" />
      </div>

      <label className="flex items-start gap-3 text-sm text-ink-500">
        <input type="checkbox" name="SMS consent" required className="mt-1" />
        <span>
          I agree to receive messages sent from BEST-KC via an automated texting system, and this agreement isn&apos;t
          a condition of any purchase. Message frequency may vary. Msg &amp; Data rates may apply. Text Stop to opt
          out anytime, and text Help for more information. I also agree to the Terms of Service and Privacy Policy:{' '}
          <a
            href="https://www.best-kc.com/privacy"
            target="_blank"
            rel="noreferrer"
            className="text-wine-700 underline"
          >
            www.best-kc.com/privacy
          </a>
        </span>
      </label>

      <button type="submit" disabled={status === 'submitting'} className="btn btn-primary w-full sm:w-auto">
        {status === 'submitting' ? 'Sending…' : 'Submit'}
      </button>

      <FormStatus status={status} errorMessage={errorMessage} />
    </form>
  )
}
