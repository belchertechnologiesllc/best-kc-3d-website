import type { SubmitStatus } from '../../lib/useWeb3Form'

export function FormStatus({ status, errorMessage }: { status: SubmitStatus; errorMessage: string }) {
  if (status === 'success') {
    return (
      <p role="status" className="rounded border border-sage-300 bg-sage-100 p-4 text-sage-700">
        Thanks! Your message is on its way to Kristin — she&apos;ll be in touch soon.
      </p>
    )
  }
  if (status === 'error') {
    return (
      <p role="alert" className="rounded border border-wine-500 bg-blush-100 p-4 text-wine-800">
        {errorMessage}
      </p>
    )
  }
  return null
}
