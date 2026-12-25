import { FAQS } from '../lib/site'

export function FAQ() {
  return (
    <section className="faq section-shell section-block" id="faq">
      <div className="section-heading">
        <p className="eyebrow">
          <span></span> For parents
        </p>
        <h2>
          Questions, answered
          <br />
          <em>clearly.</em>
        </h2>
        <p>
          Straight answers about CAPS alignment, online and Johannesburg lessons, the first lesson, scheduling and parent feedback.
        </p>
      </div>
      <div className="faq-list">
        {FAQS.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
