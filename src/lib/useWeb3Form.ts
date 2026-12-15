import { useState } from 'react'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined

export const isFormBackendConfigured = Boolean(ACCESS_KEY)

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

export function useWeb3Form(opts: { subject: string; fromName?: string }) {
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function submit(form: HTMLFormElement) {
    if (!ACCESS_KEY) {
      setStatus('error')
      setErrorMessage(
        'This form is not connected yet. Please call 816.398.8286 or email kristin@best-kc.com instead.',
      )
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    const formData = new FormData(form)
    formData.append('access_key', ACCESS_KEY)
    formData.append('subject', opts.subject)
    if (opts.fromName) formData.append('from_name', opts.fromName)

    try {
      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: formData,
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
        setErrorMessage(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMessage('Something went wrong sending this. Please try again or call 816.398.8286.')
    }
  }

  return { status, errorMessage, submit }
}
