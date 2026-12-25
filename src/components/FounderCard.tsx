import { SumFunMark } from './Logo'

const CREDENTIALS = [
  {
    label: 'Bachelor of Military Science (Technology)',
    detail: 'Mathematics & Aerodynamics',
    place: "Stellenbosch University's Military Academy",
  },
  {
    label: 'BEng Mechanical Engineering Science',
    detail: 'Final year, 2027',
    place: 'University of Johannesburg',
  },
  {
    label: 'Grade 8–12 CAPS Mathematics',
    detail: 'Personal lessons',
    place: 'Johannesburg and online',
  },
] as const

export function FounderCard() {
  return (
    <aside className="founder-card" aria-label="Tshepang Matiting, founder and tutor">
      <svg className="founder-linework" viewBox="0 0 420 560" aria-hidden="true">
        <defs>
          <pattern id="founder-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="#16a34a" strokeOpacity="0.12" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="420" height="560" fill="url(#founder-grid)" />
        <path d="M36 430H384" stroke="#16a34a" strokeOpacity="0.28" strokeWidth="1.4" />
        <path d="M78 86V486" stroke="#16a34a" strokeOpacity="0.28" strokeWidth="1.4" />
        <path
          d="M92 392C138 368 168 318 214 292C262 264 304 248 352 214"
          fill="none"
          stroke="#0c7a35"
          strokeOpacity="0.55"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M108 168C156 214 198 248 246 236C292 224 328 176 364 148"
          fill="none"
          stroke="#16a34a"
          strokeOpacity="0.34"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="214" cy="292" r="4.5" fill="#16a34a" />
        <circle cx="246" cy="236" r="4" fill="#21c45a" />
      </svg>

      <div className="founder-card-top">
        <SumFunMark size={68} title="SumFun Academy" />
        <div>
          <p>Founder &amp; tutor</p>
          <strong>Tshepang Matiting</strong>
        </div>
      </div>

      <ul className="founder-credentials">
        {CREDENTIALS.map((item) => (
          <li key={item.label}>
            <span>{item.label}</span>
            <b>{item.detail}</b>
            <small>{item.place}</small>
          </li>
        ))}
      </ul>
    </aside>
  )
}
