import { usePageTitle } from '../lib/usePageTitle'
import { ContactForm } from '../components/forms/ContactForm'

export function Contact() {
  usePageTitle('Contact')

  return (
    <section className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="mb-4 text-3xl text-wine-800 md:text-4xl">Get In Touch</h1>
      <p className="mb-10 text-lg leading-relaxed text-ink-700">
        Whether you&apos;re planning a wedding, ordering florals for a special occasion, or getting ready for the big
        dance — I&apos;d love to hear about it. Fill out the form below and I&apos;ll be in touch within 48 hours.
      </p>
      <ContactForm />
    </section>
  )
}
