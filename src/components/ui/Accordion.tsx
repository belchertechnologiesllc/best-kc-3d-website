import { useState, type ReactNode } from 'react'

export function Accordion({ items }: { items: { question: string; answer: ReactNode }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="divide-y divide-mauve-100 border-y border-mauve-100">
      {items.map((item, i) => {
        const open = openIndex === i
        return (
          <div key={item.question}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 py-4 text-left"
              aria-expanded={open}
              onClick={() => setOpenIndex(open ? null : i)}
            >
              <span className="font-bold text-ink-900">{item.question}</span>
              <span className="shrink-0 text-xl text-wine-700" aria-hidden="true">
                {open ? '−' : '+'}
              </span>
            </button>
            {open && <div className="pb-4 text-ink-700 leading-relaxed">{item.answer}</div>}
          </div>
        )
      })}
    </div>
  )
}
