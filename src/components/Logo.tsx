type MarkProps = {
  size?: number
  className?: string
  title?: string
}

export function SumFunMark({ size = 42, className, title }: MarkProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 42 42"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <rect x="13" y="0" width="16" height="42" rx="2" fill="#16A34A" />
      <rect x="0" y="13" width="42" height="16" rx="2" fill="#16A34A" />
      <g
        fill="#ffffff"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="8"
        fontWeight="900"
        textAnchor="middle"
      >
        <text x="6.15" y="24.2">
          S
        </text>
        <text x="21" y="24.2">
          U
        </text>
        <text x="36.2" y="24.2">
          M
        </text>
        <text x="21" y="10.15">
          F
        </text>
        <text x="21" y="38.35">
          N
        </text>
      </g>
    </svg>
  )
}

type LockupProps = {
  large?: boolean
}

export function BrandLockup({ large = false }: LockupProps) {
  return (
    <span className={large ? 'brand-lockup brand-lockup--large' : 'brand-lockup'}>
      <SumFunMark size={large ? 68 : 42} className="sumfun-mark" />
      <span className="brand-words">
        <strong>SumFun</strong>
        <small>Academy</small>
      </span>
    </span>
  )
}
