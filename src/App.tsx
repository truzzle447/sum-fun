import { FAQ } from './components/FAQ'
import { FounderCard } from './components/FounderCard'
import { Header } from './components/Header'
import { HeroGraph } from './components/HeroGraph'
import { LessonPlayer } from './components/LessonPlayer'
import { BrandLockup } from './components/Logo'
import { ProgressChart } from './components/ProgressChart'
import { WhatsAppEnquiry } from './components/WhatsAppEnquiry'
import {
  AnalyticalDiagram,
  FunctionDiagram,
  GeometryDiagram,
  ParabolaDiagram,
  TangentDiagram,
  TrigDiagram,
} from './components/Diagrams'
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, whatsappUrl } from './lib/site'

const GRADES = [
  {
    grade: '08',
    title: 'Grade 8 Mathematics',
    copy: 'Foundations · Algebra · Geometry',
    diagram: <GeometryDiagram />,
  },
  {
    grade: '09',
    title: 'Grade 9 Mathematics',
    copy: 'Functions · Algebra · Geometry',
    diagram: <FunctionDiagram />,
  },
  {
    grade: '10',
    title: 'Grade 10 Mathematics',
    copy: 'Functions · Trigonometry · Finance',
    diagram: <ParabolaDiagram />,
  },
  {
    grade: '11',
    title: 'Grade 11 Mathematics',
    copy: 'Analytical geometry · Trigonometry',
    diagram: (
      <>
        <AnalyticalDiagram />
        <TrigDiagram />
      </>
    ),
  },
  {
    grade: '12',
    title: 'Grade 12 Mathematics',
    copy: 'Calculus · Probability · Exam prep',
    diagram: <TangentDiagram />,
  },
]

export default function App() {
  return (
    <>
      <a className="skip-link" href="#home">
        Skip to content
      </a>
      <Header />
      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <div className="hero-logo">
              <BrandLockup large />
            </div>
            <p className="eyebrow">
              <span></span> CAPS mathematics tutoring
            </p>
            <h1>
              Maths makes more sense when you can <em>see why</em> it works.
            </h1>
            <p className="hero-intro">
              Personal Grade 8–12 and Matric mathematics tutoring in Johannesburg and online, built around understanding, confidence and problem-solving.
            </p>
            <div className="button-row">
              <a className="button button--green" href="#enquire">
                Book a First Lesson
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4 10h11M11 5l5 5-5 5" />
                </svg>
              </a>
              <a className="button button--ghost" href="#how-we-teach">
                See how we teach
              </a>
            </div>
            <p className="hero-proof">
              <b>CAPS Grade 8–12</b>
              <span></span> Online tutoring
              <span></span> Johannesburg
              <span></span> Matric / Grade 12
            </p>
          </div>
          <HeroGraph />
        </section>

        <section className="idea section-shell section-block" id="tutoring">
          <div className="section-heading">
            <p className="eyebrow">
              <span></span> The SumFun idea
            </p>
            <h2>
              Don&apos;t just remember it.
              <br />
              <em>Understand it.</em>
            </h2>
            <p>
              Maths becomes much easier when equations stop looking like arbitrary rules. At SumFun, CAPS concepts are broken down from first principles, connected to diagrams and examples, and rebuilt step by step until they make sense.
            </p>
          </div>
          <div className="teaching-flow">
            <article className="teaching-card">
              <div className="teaching-visual">
                <FunctionDiagram />
              </div>
              <p className="card-label">01</p>
              <h3>See it</h3>
              <p>Use diagrams, graphs and visual explanations to make abstract ideas concrete.</p>
            </article>
            <span className="flow-arrow" aria-hidden="true">
              →
            </span>
            <article className="teaching-card">
              <div className="teaching-visual">
                <div className="logic-visual" aria-hidden="true">
                  <span>change in y</span>
                  <i>÷</i>
                  <span>change in x</span>
                  <b>= gradient</b>
                </div>
              </div>
              <p className="card-label">02</p>
              <h3>Understand it</h3>
              <p>Build concepts logically instead of memorising unexplained procedures.</p>
            </article>
            <span className="flow-arrow" aria-hidden="true">
              →
            </span>
            <article className="teaching-card">
              <div className="teaching-visual">
                <div className="apply-visual" aria-hidden="true">
                  <span>m =</span>
                  <span className="fraction">
                    <b>7 − 3</b>
                    <b>5 − 1</b>
                  </span>
                  <span>= 1</span>
                  <i>✓</i>
                </div>
              </div>
              <p className="card-label">03</p>
              <h3>Use it</h3>
              <p>Practise until the learner can independently apply the idea to unfamiliar problems.</p>
            </article>
          </div>
        </section>

        <section className="video-section section-block" id="how-we-teach">
          <div className="section-shell">
            <div className="section-heading section-heading--split">
              <div>
                <p className="eyebrow eyebrow--light">
                  <span></span> See how we teach
                </p>
                <h2>
                  Watch maths
                  <br />
                  <em>come alive.</em>
                </h2>
              </div>
              <p>
                Some ideas are easier to understand when you can actually see them happen. Play the lesson, jump between chapters, and watch where y = mx + c comes from.
              </p>
            </div>
            <LessonPlayer />
            <p className="video-statement">
              <span>This is not just content.</span> It is how we teach.
            </p>
            <div className="instagram-bridge">
              <div className="instagram-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4.25" />
                  <circle className="instagram-dot" cx="17.4" cy="6.7" r="1" />
                </svg>
              </div>
              <div className="instagram-copy">
                <small>SHORT VISUAL EXPLAINERS</small>
                <strong>More maths, made visible.</strong>
                <p>Follow SumFun Academy for quick visual breakdowns between lessons.</p>
              </div>
              <a
                className="instagram-link"
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer noopener"
              >
                View {INSTAGRAM_HANDLE}
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4 10h11M11 5l5 5-5 5" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <section className="personal section-shell section-block">
          <div className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">
                <span></span> Personal tutoring
              </p>
              <h2>
                Built around
                <br />
                <em>the learner.</em>
              </h2>
            </div>
            <p>
              Every learner brings a different mix of strengths, gaps and goals. One-on-one CAPS lessons adapt to the person in front of us, not a rigid script.
            </p>
          </div>
          <div className="personal-grid">
            <article className="personal-card">
              <span>01</span>
              <div>
                <h3>Concept gaps</h3>
                <p>Identify the small misunderstandings that cause bigger problems later.</p>
              </div>
            </article>
            <article className="personal-card">
              <span>02</span>
              <div>
                <h3>Current schoolwork</h3>
                <p>Work directly with what the learner is currently doing in class.</p>
              </div>
            </article>
            <article className="personal-card">
              <span>03</span>
              <div>
                <h3>Test preparation</h3>
                <p>Practise the reasoning and problem-solving needed under assessment conditions.</p>
              </div>
            </article>
            <article className="personal-card">
              <span>04</span>
              <div>
                <h3>Confidence</h3>
                <p>Help learners become comfortable attempting problems independently.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="subjects section-block" id="grades">
          <div className="section-shell">
            <div className="section-heading section-heading--split section-heading--compact">
              <div>
                <p className="eyebrow">
                  <span></span> CAPS Mathematics
                </p>
                <h2>
                  Grade 8–12 <em>support.</em>
                </h2>
              </div>
              <p>
                Focused help for the concepts, schoolwork and assessments that matter right now, including Matric / Grade 12 Mathematics.
              </p>
            </div>
            <div className="grade-grid">
              {GRADES.map((item) => (
                <article className="grade-card" key={item.grade}>
                  <div className="grade-diagram">{item.diagram}</div>
                  <div>
                    <span>{item.grade}</span>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="availability">
              <i></i> Online tutoring and selected in-person lessons in Johannesburg.
            </p>
          </div>
        </section>

        <section className="results section-shell section-block">
          <div className="results-card">
            <div className="result-copy">
              <p className="eyebrow eyebrow--light">
                <span></span> A learner&apos;s progress
              </p>
              <h2>
                Progress you
                <br />
                can <em>see.</em>
              </h2>
              <p>
                One SumFun learner progressed from marks in the 30% range to marks in the 70% range with consistent weekly tutoring and practice.
              </p>
              <div className="score-jump" aria-label="Marks improved from the thirties to the seventies">
                <span>30s</span>
                <i>→</i>
                <strong>70s</strong>
              </div>
            </div>
            <ProgressChart />
            <p className="disclaimer">
              Every learner progresses differently. SumFun focuses on building the understanding and habits that make improvement possible.
            </p>
          </div>
        </section>

        <section className="about section-shell section-block" id="about">
          <FounderCard />
          <div className="about-copy">
            <p className="eyebrow">
              <span></span> About the tutor
            </p>
            <h2>
              Meet <em>Tshepang.</em>
            </h2>
            <p className="about-lead">I&apos;m Tshepang Matiting, the founder and tutor behind SumFun Academy.</p>
            <p>
              I hold a Bachelor of Military Science (Technology) from Stellenbosch University&apos;s Military Academy, where my studies focused on Mathematics and Aerodynamics. I am entering my final year (2027) of a BEng in Mechanical Engineering Science at the University of Johannesburg.
            </p>
            <p>
              That background has taught me that mathematics is not simply a collection of rules. It is a way of understanding how real systems move, change and behave.
            </p>
            <p>
              At SumFun, I bring that same thinking into every lesson. I prepare around the learner&apos;s current schoolwork, identify the gaps underneath the immediate problem, and use diagrams, examples and carefully chosen practice to rebuild understanding.
            </p>
            <p>Parents can expect structured lessons, honest feedback and a tutor who takes their child&apos;s progress seriously.</p>
            <p className="about-goal">
              The goal is not to make learners dependent on tutoring.{' '}
              <strong>It is to help them become confident enough to approach unfamiliar problems on their own.</strong>
            </p>
            <div className="tag-row">
              <span>Military Academy · Mathematics &amp; Aerodynamics</span>
              <span>UJ Mechanical Engineering Science</span>
              <span>Visual Learning</span>
              <span>Structured Tutoring</span>
            </div>
          </div>
        </section>

        <section className="process section-block">
          <div className="section-shell">
            <div className="section-heading section-heading--center">
              <p className="eyebrow">
                <span></span> How it works
              </p>
              <h2>
                Getting started is <em>simple.</em>
              </h2>
            </div>
            <div className="process-grid">
              <article>
                <span>01</span>
                <div className="process-dot"></div>
                <h3>Get in touch</h3>
                <p>Tell SumFun the learner&apos;s grade, current challenges and goals.</p>
              </article>
              <article>
                <span>02</span>
                <div className="process-dot"></div>
                <h3>Start the first lesson</h3>
                <p>The first session looks at current schoolwork, the topics that feel stuck, and where regular lessons should begin.</p>
              </article>
              <article>
                <span>03</span>
                <div className="process-dot"></div>
                <h3>Build momentum</h3>
                <p>Use regular lessons and practice to progressively improve understanding and confidence.</p>
              </article>
            </div>
          </div>
        </section>

        <FAQ />
        <WhatsAppEnquiry />

        <section className="final-cta section-shell" id="contact">
          <span className="cta-watermark" aria-hidden="true">
            +
          </span>
          <p className="eyebrow">
            <span></span> Ready when you are
          </p>
          <h2>
            Let&apos;s make maths
            <br />
            <em>make sense.</em>
          </h2>
          <p>
            Whether the goal is catching up, preparing for a test or pushing toward higher Matric marks, let&apos;s figure out where the learner is and start from there.
          </p>
          <div className="button-row">
            <a className="button button--light" href="#enquire">
              Book a First Lesson
            </a>
            <a
              className="button button--outline-light"
              href={whatsappUrl(
                'Hi Tshepang, I found SumFun Academy through the website and would like to ask about CAPS maths tutoring.',
              )}
              target="_blank"
              rel="noreferrer noopener"
            >
              Enquire on WhatsApp
            </a>
          </div>
          <small>
            WhatsApp {PHONE_DISPLAY}. Opens with a ready-to-send message you can edit before sending.
          </small>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <BrandLockup />
          <p>Maths made clear.</p>
        </div>
        <div className="footer-location">
          <span>Johannesburg</span>
          <span>South Africa</span>
          <span>{PHONE_DISPLAY}</span>
        </div>
        <nav aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#tutoring">Tutoring</a>
          <a href="#how-we-teach">How we teach</a>
          <a href="#grades">Grades</a>
          <a href="#about">About</a>
          <a href="#faq">FAQ</a>
          <a href="#enquire">Enquire</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer noopener">
            Instagram
          </a>
        </nav>
        <p className="copyright">© 2026 SumFun Academy. All rights reserved.</p>
      </footer>
    </>
  )
}
