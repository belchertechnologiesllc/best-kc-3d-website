import { useWeb3Form } from '../../lib/useWeb3Form'
import { FormStatus } from './FormStatus'

const flowerOptions = [
  { value: 'Mini bouquet ($30)', label: 'Mini bouquet', price: '$30', description: 'A hand-crafted bouquet to carry, designed around your dress colors' },
  { value: 'Corsage ($30)', label: 'Corsage', price: '$30', description: 'A wrist corsage designed around your dress, with a gold or silver accent if you like' },
  { value: 'Boutonniere ($25)', label: 'Boutonniere', price: '$25', description: 'A magnetic lapel boutonniere, so there are no pins' },
]

export function DanceOrderForm() {
  const { status, errorMessage, submit } = useWeb3Form({
    accessKey: import.meta.env.VITE_WEB3FORMS_DANCE_KEY,
    subject: 'New dance flower order — BEST-KC',
  })

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        submit(e.currentTarget)
      }}
      encType="multipart/form-data"
      className="space-y-5"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="field-label">
            Your first name*
          </label>
          <input id="firstName" name="Your first name" type="text" required className="field" />
        </div>
        <div>
          <label htmlFor="lastName" className="field-label">
            Your last name*
          </label>
          <input id="lastName" name="Your last name" type="text" required className="field" />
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
            Mobile phone*
          </label>
          <input id="phone" name="Mobile phone" type="tel" required className="field" />
          <p className="mt-1 text-xs text-mauve-500">I&apos;ll text you here to confirm your order and your pickup or delivery time.</p>
        </div>
      </div>

      <fieldset>
        <legend className="field-label">Which dance?*</legend>
        <div className="flex flex-wrap gap-4">
          {['Homecoming', 'Prom', 'Another dance or event'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-ink-700">
              <input type="radio" name="Which dance" value={opt} required />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="danceDate" className="field-label">
            Dance date*
          </label>
          <input id="danceDate" name="Dance date" type="date" required className="field" />
          <p className="mt-1 text-xs text-mauve-500">The day of the dance, not the pickup day.</p>
        </div>
        <div>
          <label htmlFor="school" className="field-label">
            School*
          </label>
          <input id="school" name="School" type="text" required className="field" />
        </div>
      </div>

      <div>
        <label htmlFor="dancerName" className="field-label">
          Dancer&apos;s first name (optional)
        </label>
        <input id="dancerName" name="Dancer's first name" type="text" className="field" />
        <p className="mt-1 text-xs text-mauve-500">
          Only if the flowers are for someone else, like your son or daughter. It helps me label your order.
        </p>
      </div>

      <fieldset>
        <legend className="field-label">Choose your flowers*</legend>
        <div className="space-y-3">
          {flowerOptions.map((opt) => (
            <label key={opt.value} className="flex items-start gap-3 text-ink-700">
              <input type="checkbox" name="Choose your flowers" value={opt.value} className="mt-1" />
              <span>
                <strong>
                  {opt.label} ({opt.price})
                </strong>{' '}
                — {opt.description}
              </span>
            </label>
          ))}
        </div>
        <p className="mt-2 text-xs text-mauve-500">Ordering for more than one dancer? Please fill out one form for each dancer.</p>
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="dressColor" className="field-label">
            Dress color*
          </label>
          <input id="dressColor" name="Dress color" type="text" required className="field" />
          <p className="mt-1 text-xs text-mauve-500">Not sure yet? Write TBD and text me a photo when you have one.</p>
        </div>
        <div>
          <label htmlFor="ribbonColor" className="field-label">
            Ribbon color*
          </label>
          <input id="ribbonColor" name="Ribbon color" type="text" required className="field" />
          <p className="mt-1 text-xs text-mauve-500">Pick a ribbon to match the dress, or write Not sure yet and I&apos;ll help.</p>
        </div>
      </div>

      <div>
        <label htmlFor="flowerColors" className="field-label">
          Flower colors you&apos;d like
        </label>
        <input id="flowerColors" name="Flower colors" type="text" className="field" />
      </div>

      <fieldset>
        <legend className="field-label">Corsage accent (corsages only)</legend>
        <div className="flex flex-wrap gap-4">
          {['Gold', 'Silver', 'None'].map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-ink-700">
              <input type="radio" name="Corsage accent" value={opt} />
              {opt}
            </label>
          ))}
        </div>
        <p className="mt-1 text-xs text-mauve-500">A gold or silver accent on the corsage. Skip this if you&apos;re not ordering a corsage.</p>
      </fieldset>

      <div>
        <label htmlFor="dressPhoto" className="field-label">
          Photo of the dress (optional, but it helps)
        </label>
        <input id="dressPhoto" name="Photo of the dress" type="file" accept="image/*" className="field" />
        <p className="mt-1 text-xs text-mauve-500">Upload a photo of the dress or a color swatch so I can match the flowers.</p>
      </div>

      <div>
        <label htmlFor="notes" className="field-label">
          Anything else I should know?
        </label>
        <textarea id="notes" name="Notes" rows={4} className="field" />
      </div>

      <div>
        <label htmlFor="referral" className="field-label">
          How did you hear about BEST-KC?
        </label>
        <input id="referral" name="How did you hear about BEST-KC" type="text" className="field" />
      </div>

      <button type="submit" disabled={status === 'submitting'} className="btn btn-primary w-full sm:w-auto">
        {status === 'submitting' ? 'Sending…' : 'Order My Flowers'}
      </button>

      <FormStatus status={status} errorMessage={errorMessage} />
    </form>
  )
}
