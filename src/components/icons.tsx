// Small decorative icons drawn the way Figma draws them.
function Chevron({ d, className }: { d: string; className: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

export const chevronDown = <Chevron d="m4 6 4 4 4-4" className="size-4 shrink-0" />
export const chevronStart = <Chevron d="m10 4-4 4 4 4" className="size-4 shrink-0 rtl:rotate-180" />
export const chevronEnd = <Chevron d="m6 4 4 4-4 4" className="size-4 shrink-0 rtl:rotate-180" />

export const dots = (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="currentColor">
    <circle cx="3" cy="8" r="1.25" />
    <circle cx="8" cy="8" r="1.25" />
    <circle cx="13" cy="8" r="1.25" />
  </svg>
)

export const check = <Chevron d="m3 8.5 3 3 7-7" className="size-4" />
