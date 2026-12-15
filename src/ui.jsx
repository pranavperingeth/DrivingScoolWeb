import { useEffect, useState, useRef } from 'react'
import {
  PiCarProfileBold,
  PiMotorcycleBold,
  PiSpeakerHighBold,
  PiSpeakerSlashBold,
  PiArrowUpRightBold,
  PiXBold,
  PiListBold,
  PiSteeringWheelFill,
  PiWhatsappLogoFill,
} from 'react-icons/pi'
import { acts, brand, page, courses, school, filled } from './content.js'
import { useMedia } from './motion.js'

export const motors = [PiCarProfileBold, PiMotorcycleBold]
export const chat = (message) =>
  filled(school.whatsapp)
    ? page.chatUrl + school.whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(message)
    : '#contact'
export function Words({ text, as: Tag = 'h2', copy = false }) {
  const lines = Array.isArray(text) ? text : [text]
  return (
    <Tag className={copy ? 'copy' : 'heading'} aria-label={lines.join(' ')}>
      {lines.map((line) => (
        <span className="line" key={line} aria-hidden="true">
          {line.split(' ').map((word, i) => (
            <span key={i}>
              <span className={copy ? 'phrase' : 'mask'}>
                <b>{word}</b>
              </span>{' '}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  )
}
function horn(secret) {
  const Audio = window.AudioContext || window.webkitAudioContext
  if (!Audio) return
  const ctx = new Audio()
  const notes = secret ? [392, 523, 659, 784, 659, 784] : [391, 523]
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator(),
      gain = ctx.createGain(),
      t = ctx.currentTime + i * 0.115
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, t)
    osc.frequency.exponentialRampToValueAtTime(freq * 0.91, t + 0.16)
    gain.gain.setValueAtTime(0.001, t)
    gain.gain.exponentialRampToValueAtTime(0.24, t + 0.014)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.205)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.22)
  })
  setTimeout(() => ctx.close(), 1200)
}

export function Header() {
  const [sound, toggle] = useState(false),
    [opened, open] = useState(false),
    [egg, setEgg] = useState(false)
  const taps = useRef(0),
    menu = useRef(),
    timer = useRef()
  useEffect(() => {
    const close = (e) => {
      if (e.key === 'Escape') {
        open(false)
        menu.current?.focus()
      }
    }
    if (opened) window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [opened])
  useEffect(() => () => clearTimeout(timer.current), [])
  function honk() {
    const secret = ++taps.current % 5 === 0
    if (sound) horn(secret)
    if (secret) {
      setEgg(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setEgg(false), 2300)
    }
    open(false)
  }
  return (
    <header>
      <a className="skip" href="#courses">
        {page.skip}
      </a>
      <a className="logo" href="#top" onClick={honk} aria-label={brand + ' · ' + page.home}>
        <img alt="" src="./mark.svg" />
        <span>{brand}</span>
      </a>
      <nav className={opened ? 'open' : ''} id="links">
        {page.nav.map(([label, id]) => (
          <a key={id} href={'#' + id} onClick={() => open(false)}>
            {label}
          </a>
        ))}
      </nav>
      <div className="tools flex items-center">
        <button
          className="circle sound"
          aria-pressed={sound}
          title={page.sound}
          aria-label={page.sound}
          onClick={() => toggle(!sound)}
        >
          {sound ? <PiSpeakerHighBold /> : <PiSpeakerSlashBold />}
        </button>
        <a className="button top-cta" href="#contact" onClick={() => open(false)}>
          {page.contact}
          <PiArrowUpRightBold />
        </a>
        <button
          className="menu circle"
          ref={menu}
          aria-label={page.menu}
          aria-controls="links"
          aria-expanded={opened}
          onClick={() => open(!opened)}
        >
          {opened ? <PiXBold /> : <PiListBold />}
        </button>
      </div>
      {egg && <output className="egg">{page.egg}</output>}
    </header>
  )
}
export function Panel({ index, details, poster }) {
  const { title, label, intro, side, alt, poster: src } = acts[index],
    Icon = motors[index]
  return (
    <article className={'panel ' + side}>
      {poster && <img className="poster" src={src} alt={alt} />}
      <div className="panel-copy">
        {!poster && <span className="sr-only">{alt}</span>}
        <div className="tag">
          <Icon />
          {label}
        </div>
        <Words as={index ? 'h2' : 'h1'} text={title} />
        <Words as="p" copy text={intro} />
        <div className="action">
          <button className="button" onClick={() => details(index)}>
            {page.view}
            <PiArrowUpRightBold />
          </button>
        </div>
      </div>
    </article>
  )
}
export function Sheet({ index, close, choose }) {
  const dialog = useRef(),
    act = acts[index],
    course = courses[index]
  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])
  return (
    <dialog
      ref={dialog}
      aria-labelledby="sheet-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
      data-lenis-prevent=""
    >
      <div className="sheet">
        <button className="circle float-right" onClick={close} aria-label={page.close}>
          <PiXBold />
        </button>
        <h2 id="sheet-title">{course.name}</h2>
        <div className="chips">
          {act.facts.map(([label, value]) => (
            <span key={label}>
              {label} <strong>{value}</strong>
            </span>
          ))}
        </div>
        <ol>
          {act.steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
        <dl>
          {act.extras.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <a
          className="button"
          href="#contact"
          onClick={() => {
            dialog.current.close()
            choose(index)
            close()
          }}
        >
          {page.enquire}
          <PiArrowUpRightBold />
        </a>
      </div>
    </dialog>
  )
}
export function Utilities() {
  const fine = useMedia(
    '(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none) and (prefers-reduced-transparency:no-preference)',
  )
  const cursor = useRef(),
    meter = useRef()
  useEffect(() => {
    const update = () => {
      const pct = Math.max(
        0,
        Math.min(
          100,
          Math.round(
            (scrollY * 100) / Math.max(1, document.documentElement.scrollHeight - innerHeight),
          ),
        ),
      )
      meter.current.textContent = String(pct).padStart(3, '0') + '%'
      meter.current.parentElement.style.setProperty('--pct', pct + '%')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  useEffect(() => {
    if (!fine) return
    const node = cursor.current
    const hide = () => {
      node.hidden = true
      document.body.classList.remove('steer')
    }
    const move = (e) => {
      if (
        e.pointerType !== 'mouse' ||
        !e.target.closest('a,button,summary') ||
        e.target.closest('dialog')
      )
        return hide()
      node.hidden = false
      document.body.classList.add('steer')
      node.style.transform =
        'translate3d(' + e.clientX + 'px,' + e.clientY + 'px,0) rotate(' + e.clientX * 0.28 + 'deg)'
    }
    const events = [
      [window, 'pointermove', move],
      [document, 'pointerleave', hide],
      [window, 'blur', hide],
      [window, 'scroll', hide],
      [document, 'visibilitychange', hide],
    ]
    events.forEach(([target, event, fn]) => target.addEventListener(event, fn))
    return () => {
      hide()
      events.forEach(([target, event, fn]) => target.removeEventListener(event, fn))
    }
  }, [fine])
  return (
    <>
      <span hidden className="cursor" ref={cursor} aria-hidden="true">
        <PiSteeringWheelFill />
      </span>
      <a className="whatsapp" href={chat(page.message)} aria-label={page.chat}>
        <PiWhatsappLogoFill />
      </a>
      <a className="odo" aria-label={page.back} title={page.odometer} href="#top">
        <span ref={meter} />
      </a>
    </>
  )
}
