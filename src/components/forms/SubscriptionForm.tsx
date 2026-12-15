import { useWeb3Form } from '../../lib/useWeb3Form'
import { FormStatus } from './FormStatus'

const plans = [
  'Weekly Bloom: $45/week, billed $195/month plus tax',
  'Milestones: $250 one time, plus tax',
  'Prepaid month: $175, plus tax',
  'Prepaid quarter: $525, plus tax',
]

export function SubscriptionForm() {
  const { status, errorMessage, submit } = useWeb3Form({
    accessKey: import.meta.env.VITE_WEB3FORMS_SUBSCRIBE_KEY,
    subject: 'New flower subscription signup — BEST-KC',
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit(e.currentTarget)
      }}
      className="space-y-8"
    >
      <fieldset>
        <legend className="mb-3 text-xl text-wine-800">Your subscription</legend>
        <div className="space-y-3">
          <label className="field-label" htmlFor="plan-0">
            Which subscription?*
          </label>
          {plans.map((plan, i) => (
            <label key={plan} htmlFor={`plan-${i}`} className="flex items-center gap-3 text-ink-700">
              <input id={`plan-${i}`} type="radio" name="Which subscription" value={plan} required />
              {plan}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xl text-wine-800">Your contact info</legend>
        <div className="space-y-5">
          <div>
            <label htmlFor="fullName" className="field-label">
              Full name*
            </label>
            <input id="fullName" name="Full name" type="text" required className="field" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="phone" className="field-label">
                Phone*
              </label>
              <input id="phone" name="Phone" type="tel" required className="field" />
            </div>
            <div>
              <label htmlFor="email" className="field-label">
                Email*
              </label>
              <input id="email" name="email" type="email" required className="field" />
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-1 text-xl text-wine-800">Delivery address</legend>
        <p className="mb-3 text-sm text-mauve-500">
          Where should I deliver the flowers? If this is a gift for someone else, give their address below.
        </p>
        <div className="space-y-5">
          <div>
            <label htmlFor="street" className="field-label">
              Street address*
            </label>
            <input id="street" name="Street address" type="text" required className="field" />
          </div>
          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label htmlFor="city" className="field-label">
                City*
              </label>
              <input id="city" name="City" type="text" required className="field" />
            </div>
            <div>
              <label htmlFor="state" className="field-label">
                State*
              </label>
              <input id="state" name="State" type="text" required defaultValue="MO" className="field" />
            </div>
            <div>
              <label htmlFor="zip" className="field-label">
                ZIP code*
              </label>
              <input id="zip" name="ZIP code" type="text" required className="field" />
            </div>
          </div>
          <label className="flex items-center gap-3 text-ink-700">
            <input type="checkbox" name="Is this a gift" />
            Is this a gift? — check if the flowers should be delivered to someone other than you.
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-xl text-wine-800">Payment + notes</legend>
        <div className="space-y-5">
          <div>
            <p className="field-label">How would you like to pay?*</p>
            <div className="flex gap-5">
              {['Cash', 'Venmo'].map((opt) => (
                <label key={opt} className="flex items-center gap-2 text-ink-700">
                  <input type="radio" name="How would you like to pay" value={opt} required />
                  {opt}
                </label>
              ))}
            </div>
            <p className="mt-1 text-xs text-mauve-500">
              Nothing is charged today. I&apos;ll send payment details, with your total including tax, after I confirm
              your subscription.
            </p>
          </div>
          <div>
            <label htmlFor="notes" className="field-label">
              Anything else I should know?
            </label>
            <textarea id="notes" name="Notes" rows={3} className="field" placeholder="Allergies, floral preferences, gate codes, etc." />
          </div>
          <div>
            <label htmlFor="referral" className="field-label">
              How did you hear about BEST-KC?
            </label>
            <input id="referral" name="How did you hear about BEST-KC" type="text" className="field" />
          </div>
        </div>
      </fieldset>

      <button type="submit" disabled={status === 'submitting'} className="btn btn-primary w-full sm:w-auto">
        {status === 'submitting' ? 'Sending…' : 'Start My Subscription'}
      </button>

      <FormStatus status={status} errorMessage={errorMessage} />
    </form>
  )
}
