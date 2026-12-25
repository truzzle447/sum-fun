import { useMemo, useState, type FormEvent } from 'react'
import {
  FORMATS,
  GOALS,
  GRADES,
  buildEnquiryMessage,
  whatsappUrl,
  type Grade,
} from '../lib/site'

export function WhatsAppEnquiry() {
  const [grade, setGrade] = useState<Grade | ''>('')
  const [goal, setGoal] = useState('')
  const [format, setFormat] = useState('')
  const [message, setMessage] = useState('')

  const href = useMemo(
    () => whatsappUrl(buildEnquiryMessage({ grade, goal, format, message })),
    [grade, goal, format, message],
  )

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="enquiry section-block" id="enquire">
      <div className="section-shell enquiry-grid">
        <div className="section-heading">
          <p className="eyebrow">
            <span></span> WhatsApp enquiry
          </p>
          <h2>
            Tell us the learner’s
            <br />
            <em>grade and goals.</em>
          </h2>
          <p>
            Share the learner’s grade, the goal and whether you prefer online tutoring or selected in-person lessons in Johannesburg. WhatsApp opens with a ready-to-send parent enquiry.
          </p>
        </div>

        <form className="enquiry-form" onSubmit={onSubmit}>
          <fieldset>
            <legend>Learner grade</legend>
            <div className="chip-row">
              {GRADES.map((value) => (
                <label key={value} className={grade === value ? 'chip is-active' : 'chip'}>
                  <input
                    type="radio"
                    name="grade"
                    value={value}
                    checked={grade === value}
                    onChange={() => setGrade(value)}
                  />
                  Grade {value}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Goal / focus</legend>
            <div className="chip-row">
              {GOALS.map((value) => (
                <label key={value} className={goal === value ? 'chip is-active' : 'chip'}>
                  <input
                    type="radio"
                    name="goal"
                    value={value}
                    checked={goal === value}
                    onChange={() => setGoal(value)}
                  />
                  {value}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Online vs in-person</legend>
            <div className="chip-row">
              {FORMATS.map((value) => (
                <label key={value} className={format === value ? 'chip is-active' : 'chip'}>
                  <input
                    type="radio"
                    name="format"
                    value={value}
                    checked={format === value}
                    onChange={() => setFormat(value)}
                  />
                  {value}
                </label>
              ))}
            </div>
          </fieldset>

          <label className="enquiry-message">
            Optional message
            <textarea
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Topics, school, or anything else we should know."
            />
          </label>

          <button className="button button--green" type="submit">
            Enquire on WhatsApp
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11M11 5l5 5-5 5" />
            </svg>
          </button>
          <p className="enquiry-note">Opens WhatsApp with a clean pre-filled message. You can edit it before sending.</p>
        </form>
      </div>
    </section>
  )
}
