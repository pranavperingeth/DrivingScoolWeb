import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  PiArrowLeftBold,
  PiArrowRightBold,
  PiMouseSimpleBold,
  PiArrowDownBold,
  PiPauseFill,
  PiPlayFill,
} from 'react-icons/pi'
import { page, acts, settings } from './content.js'
import { useStory, useMedia } from './motion.js'
import { Header, Panel, Sheet, Utilities } from './ui.jsx'
import Home from './Home.jsx'
import './style.css'

window.loadedPart('app')
const Stage = lazy(() =>
  import('./scene/Stage.jsx').then((module) => {
    window.loadedPart('world')
    return module
  }),
)
class Boundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch() {
    this.props.failed()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}
function noWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !gl
  } catch {
    return true
  }
}
function App() {
  const mobile = useMedia('(max-width: ' + settings.breakpoint + 'px)')
  const still = useMedia('(prefers-reduced-motion:reduce), (max-height:579px)')
  const [fallback, setFallback] = useState(() => !still && noWebGL())
  const [visible, show] = useState(true),
    [paused, pause] = useState(false),
    [hidden, setHidden] = useState(document.hidden)
  const [index, select] = useState(0),
    [sheet, details] = useState(null),
    [chosen, choose] = useState(0)
  const go = useRef(),
    stamp = useRef()
  const failed = useCallback(() => setFallback(true), [])
  useStory(still, select, show, go)
  useEffect(() => {
    const change = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', change)
    return () => document.removeEventListener('visibilitychange', change)
  }, [])
  useEffect(() => {
    if (!still && !fallback) {
      show(scrollY < (settings.pinScreens + 1) * innerHeight)
      // Safari can suspend painting in covered windows. Only time out when
      // frames are actually being presented and the scene still isn't ready.
      let frame, previous = performance.now(), activeMs = 0
      function check(now) {
        if (!document.querySelector('#boot:not(.peel)')) return
        if (!document.hidden) activeMs += Math.min(100, Math.max(0, now - previous))
        previous = now
        if (activeMs >= 9000) failed()
        else frame = requestAnimationFrame(check)
      }
      frame = requestAnimationFrame(check)
      return () => cancelAnimationFrame(frame)
    }
    window.loadedPart('world')
    const img = new Image()
    img.src = acts[0].poster
    img
      .decode()
      .catch(() => {})
      .finally(() => window.loadedPart('frame'))
  }, [still, fallback, failed])
  const skip = () => go.current(index + 1)
  return (
    <>
      <Header />
      <main id="top" className={still ? 'still' : ''}>
        <div className="scene" aria-hidden="true">
          {!still &&
            (fallback ? (
              <img src={acts[index].poster} alt="" className={'poster ' + acts[index].side} />
            ) : (
              <Boundary failed={failed}>
                <Suspense fallback={null}>
                  <Stage
                    {...{ mobile, index, failed, stamp, paused }}
                    visible={visible && !hidden && sheet === null}
                  />
                </Suspense>
              </Boundary>
            ))}
          {!still && !fallback && (
            <span ref={stamp} className={'stamp ' + acts[index].side}>
              {page.pass}
            </span>
          )}
        </div>
        <section className="story">
          <div className="inside">
            {acts.map((act, i) => (
              <Panel key={act.label} index={i} details={details} poster={still} />
            ))}
            {!still && (
              <div className="dashboard">
                <div className="switcher flex items-center">
                  <button
                    className="circle"
                    aria-label={page.prev}
                    onClick={() => go.current(1 - index)}
                  >
                    <PiArrowLeftBold />
                  </button>
                  <button
                    className="circle"
                    aria-label={page.next}
                    onClick={() => go.current(1 - index)}
                  >
                    <PiArrowRightBold />
                  </button>
                  <span className="counter" aria-live="polite">
                    0{index + 1}
                    <i className={index ? 'second' : ''} />
                    <span>0{acts.length}</span>
                  </span>
                </div>
                <button className="scroll" onClick={skip}>
                  <PiMouseSimpleBold />
                  {page.scroll}
                  <PiArrowDownBold />
                </button>
                {!fallback && (
                  <button
                    className="circle pause"
                    aria-label={paused ? page.play : page.pause}
                    title={paused ? page.play : page.pause}
                    onClick={() => pause(!paused)}
                  >
                    {paused ? <PiPlayFill /> : <PiPauseFill />}
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
        <Home {...{ still, choose, chosen, details }} />
      </main>
      <Utilities />
      {sheet !== null && <Sheet index={sheet} close={() => details(null)} choose={choose} />}
    </>
  )
}
createRoot(document.getElementById('root')).render(<App />)
