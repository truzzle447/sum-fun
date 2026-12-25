export function GeometryDiagram() {
  return (
    <svg viewBox="0 0 220 120" aria-hidden="true">
      <rect x="8" y="8" width="204" height="104" rx="14" fill="#f4f7f4" />
      <polygon points="46,92 110,28 176,92" fill="#ffffff" stroke="#111512" strokeWidth="2.4" />
      <path d="M110 28v64" stroke="#16a34a" strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="110" cy="92" r="3.5" fill="#16a34a" />
      <text x="118" y="68" fill="#0c7a35" fontSize="12" fontWeight="800">
        h
      </text>
      <text x="96" y="108" fill="#606762" fontSize="11">
        base
      </text>
    </svg>
  )
}

export function FunctionDiagram() {
  return (
    <svg viewBox="0 0 220 120" aria-hidden="true">
      <rect x="8" y="8" width="204" height="104" rx="14" fill="#f4f7f4" />
      <path d="M36 96h150M52 104V22" stroke="#647068" strokeWidth="1.6" fill="none" />
      <path d="M52 88 L176 32" stroke="#111512" strokeWidth="2.6" fill="none" />
      <circle cx="84" cy="73" r="4" fill="#16a34a" />
      <circle cx="140" cy="48" r="4" fill="#16a34a" />
    </svg>
  )
}

export function ParabolaDiagram() {
  return (
    <svg viewBox="0 0 220 120" aria-hidden="true">
      <rect x="8" y="8" width="204" height="104" rx="14" fill="#f4f7f4" />
      <path d="M30 96h160M110 104V20" stroke="#647068" strokeWidth="1.6" fill="none" />
      <path d="M46 34 C78 118, 142 118, 174 34" stroke="#111512" strokeWidth="2.6" fill="none" />
      <circle cx="110" cy="92" r="4.5" fill="#16a34a" />
    </svg>
  )
}

export function TrigDiagram() {
  return (
    <svg viewBox="0 0 220 120" aria-hidden="true">
      <rect x="8" y="8" width="204" height="104" rx="14" fill="#f4f7f4" />
      <path d="M28 60h164M40 100V20" stroke="#647068" strokeWidth="1.6" fill="none" />
      <path
        d="M40 60 C58 18, 76 18, 94 60 C112 102, 130 102, 148 60 C166 18, 184 18, 202 60"
        stroke="#16a34a"
        strokeWidth="2.6"
        fill="none"
      />
    </svg>
  )
}

export function AnalyticalDiagram() {
  return (
    <svg viewBox="0 0 220 120" aria-hidden="true">
      <rect x="8" y="8" width="204" height="104" rx="14" fill="#f4f7f4" />
      <path d="M34 96h154M50 104V20" stroke="#647068" strokeWidth="1.6" fill="none" />
      <polygon points="70,84 150,84 118,36" fill="#16a34a22" stroke="#111512" strokeWidth="2.2" />
      <circle cx="70" cy="84" r="4" fill="#16a34a" />
      <circle cx="150" cy="84" r="4" fill="#16a34a" />
      <circle cx="118" cy="36" r="4" fill="#16a34a" />
      <text x="58" y="100" fill="#606762" fontSize="11">
        A
      </text>
      <text x="154" y="100" fill="#606762" fontSize="11">
        B
      </text>
      <text x="124" y="32" fill="#606762" fontSize="11">
        C
      </text>
    </svg>
  )
}

export function TangentDiagram() {
  return (
    <svg viewBox="0 0 220 120" aria-hidden="true">
      <rect x="8" y="8" width="204" height="104" rx="14" fill="#f4f7f4" />
      <path d="M30 96h160M48 104V18" stroke="#647068" strokeWidth="1.6" fill="none" />
      <path d="M48 86 C78 86, 86 28, 118 40 C146 50, 156 78, 186 34" stroke="#111512" strokeWidth="2.6" fill="none" />
      <path d="M86 62 L150 28" stroke="#16a34a" strokeWidth="2.4" />
      <circle cx="118" cy="45" r="4.5" fill="#16a34a" />
    </svg>
  )
}
