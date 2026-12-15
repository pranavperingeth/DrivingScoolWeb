import { useState } from 'react'
import {
  PiArrowUpRightBold,
  PiArrowUpBold,
  PiRoadHorizonBold,
  PiIdentificationCardBold,
  PiCameraBold,
  PiWhatsappLogoBold,
  PiMapPinBold,
  PiPlusBold,
} from 'react-icons/pi'
import { page, brand, courses, school, filled } from './content.js'
import { Words, chat, motors } from './ui.jsx'
import { useHomeMotion } from './motion.js'

const icons = [...motors, PiRoadHorizonBold, PiIdentificationCardBold]
function Photo({ src, alt }) {
  const [broken, fail] = useState(false)
  return filled(src) && !broken ? (
    <img src={src} alt={alt} loading="lazy" onError={() => fail(true)} />
  ) : (
    <div className="missing">
      <PiCameraBold />
      {src}
    </div>
  )
}
function Road() {
  const path = 'M 90 66 C 90 140 510 90 510 206 S 90 244 90 346 S 510 375 510 486 S 90 540 90 626'
  return (
    <section id="roadmap" className="block-section split">
      <Words text={page.route} />
      <div className="route">
        <svg viewBox="0 0 600 690" aria-hidden="true" fill="none" strokeLinecap="round">
          <path d={path} stroke="#393e48" strokeWidth="64" />
          <path
            className="route-path"
            d={path}
            stroke="var(--yellow)"
            strokeWidth="64"
            pathLength="1"
            strokeDasharray="1"
          />
          <path d={path} stroke="var(--ink)" strokeWidth="3" strokeDasharray="14 18" />
        </svg>
        <ol>
          {page.steps.map((step, i) => (
            <li key={step} style={{ top: (66 + i * 140) / 6.9 + '%' }}>
              <span>{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
function Contact({ chosen, choose }) {
  const [error, setError] = useState('')
  function send(e) {
    e.preventDefault()
    const data = new FormData(e.currentTarget),
      phone = data.get('phone').trim(),
      name = data.get('name').trim()
    if (!/^\d{7,15}$/.test(phone.replace(/\D/g, ''))) return setError(page.phoneHint)
    if (!filled(school.whatsapp)) return setError(page.unavailable)
    setError('')
    window.open(chat(page.enquiry(name, phone, courses[chosen].name)), '_blank', 'noopener,noreferrer')
  }
  return (
    <section id="contact" className="block-section yellow split">
      <div>
        <Words text={page.contactTitle} />
        <div className="channels">
          <a href={chat(page.message)} aria-label={page.chat}>
            <PiWhatsappLogoBold />
            {page.chat}
          </a>
          {filled(school.phone) ? (
            <a aria-label={page.call} href={'tel:' + school.phone}>
              {school.phone}
            </a>
          ) : (
            <span>{school.phone}</span>
          )}
          {filled(school.email) ? (
            <>
              <a aria-label={page.mail} href={'mailto:' + school.email}>
                {school.email}
              </a>
              <a href={page.gmailUrl + encodeURIComponent(school.email)} aria-label={page.gmail}>
                {page.gmail}
                <PiArrowUpRightBold />
              </a>
            </>
          ) : (
            <span>{school.email}</span>
          )}
        </div>
      </div>
      <form onSubmit={send}>
        <label>
          {page.name}
          <input name="name" autoComplete="name" maxLength={80} required pattern=".*\S.*" />
        </label>
        <label>
          {page.phone}
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={22}
            required
            pattern="[+0-9 ]+"
            title={page.phoneHint}
          />
        </label>
        <label>
          {page.course}
          <select name="course" value={chosen} onChange={(e) => choose(Number(e.target.value))}>
            {courses.map((c, i) => (
              <option value={i} key={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <button className="button dark">
          {page.send}
          <PiWhatsappLogoBold />
        </button>
        {error && <p role="alert">{error}</p>}
      </form>
    </section>
  )
}
export default function Home({ still, choose, chosen, details }) {
  useHomeMotion(still)
  return (
    <div className="home">
      <section className="block-section yellow split" id="about">
        <Words text={page.about} />
        <div>
          {[school.story, school.mission, school.reasons].map((copy, i) => (
            <div className="fact" key={i}>
              <h3>{page.aboutLabels[i]}</h3>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="block-section" id="courses">
        <Words text={page.courses} />
        <div className="cards grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {courses.map(({ name, copy, duration, price }, i) => {
            const Icon = icons[i]
            return (
              <article key={name}>
                <Icon />
                <h3>{name}</h3>
                <p>{copy}</p>
                <small>{duration}</small>
                <strong>{price}</strong>
                <div className="flex items-center justify-between gap-3">
                  <a href="#contact" onClick={() => choose(i)} className="button">
                    {page.enquire}
                    <PiArrowUpRightBold />
                  </a>
                  {i < 2 && (
                    <button
                      aria-label={page.view + ' · ' + name}
                      title={page.view}
                      className="circle"
                      onClick={() => details(i)}
                    >
                      <PiPlusBold />
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>
      <Road />
      <section className="block-section people">
        <Words text={page.people} />
        {school.team.map((person) => (
          <article className="split instructor" key={person.name}>
            <Photo src={person.photo} alt={person.name} />
            <div>
              <h3>{person.name}</h3>
              <p>{person.bio}</p>
            </div>
          </article>
        ))}
        <Words text={page.gallery} />
        <div className="grid md:grid-cols-2 gap-6">
          {school.gallery.map((pic) => (
            <figure key={pic.src}>
              <Photo {...pic} />
              <figcaption>{pic.alt}</figcaption>
            </figure>
          ))}
        </div>
        <div className="split feedback">
          <Words text={page.feedback} />
          <div>
            {school.quotes.map((t) => (
              <blockquote key={t.name}>
                {t.quote}
                <cite>{t.name}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      <section className="block-section split" id="faq">
        <Words text={page.faq} />
        <div>
          {page.questions.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <PiPlusBold />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="block-section split location">
        <div>
          <Words text={page.location} />
          <address>
            {school.address}
            <br />
            {school.city}, {school.region} {school.postcode}
          </address>
          <h3>{page.hours}</h3>
          <p>{school.hours}</p>
        </div>
        {filled(school.map) ? (
          <iframe
            title={page.map}
            src={school.map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="missing">
            <PiMapPinBold />
            {school.map}
          </div>
        )}
      </section>
      <Contact {...{ chosen, choose }} />
      <footer className="block-section">
        <a href="#top" aria-label={page.back}>
          {brand}
          <PiArrowUpBold />
        </a>
        <div className="socials">
          {Object.entries(school.socials).map(([label, url]) =>
            filled(url) ? (
              <a key={label} href={url} aria-label={label}>
                {label}
              </a>
            ) : (
              <span key={label}>{url}</span>
            ),
          )}
        </div>
        <p>{page.signoff}</p>
      </footer>
    </div>
  )
}
