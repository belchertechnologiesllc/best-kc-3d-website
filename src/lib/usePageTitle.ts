import { useEffect } from 'react'

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title ? `${title} — BEST-KC` : 'BEST-KC'
  }, [title])
}
