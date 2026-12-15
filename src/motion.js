import { useState, useLayoutEffect, useEffect } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { settings } from './content.js'

gsap.registerPlugin(ScrollTrigger)
export function useMedia(query) {
  const [matches, update] = useState(() => matchMedia(query).matches)
  useEffect(() => {
    const mq = matchMedia(query),
      change = () => update(mq.matches)
    mq.addEventListener('change', change)
    return () => mq.removeEventListener('change', change)
  }, [query])
  return matches
}
export function reveal(el) {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
  const words = el.querySelectorAll('.mask b'),
    copy = el.querySelectorAll('.phrase b'),
    actions = el.querySelectorAll('.action')
  if (words.length)
    tl.fromTo(words, { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.04 }, 0)
  if (copy.length)
    tl.fromTo(copy, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.032 }, 0.16)
  if (actions.length)
    tl.fromTo(actions, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.08 }, 0.48)
  return tl
}
export function useStory(still, select, show, go) {
  useLayoutEffect(() => {
    if (still) {
      show(false)
      go.current = (i) => document.querySelectorAll('.panel')[i]?.scrollIntoView()
      return
    }
    const lenis = new Lenis({
      lerp: 0.098,
      smoothWheel: true,
      anchors: true,
      prevent: (node) => node.tagName === 'DIALOG',
    })
    const tick = (t) => lenis.raf(t * 1000)
    gsap.ticker.lagSmoothing(0)
    gsap.ticker.add(tick)
    lenis.on('scroll', ScrollTrigger.update)
    const story = document.querySelector('.story'),
      scene = document.querySelector('.scene'),
      panels = story.querySelectorAll('.panel')
    let active = 0,
      swap,
      entrance,
      started = false
    const showPanel = (i) => {
      panels.forEach((p, n) => {
        p.inert = n !== i
        p.style.visibility = n === i ? 'visible' : 'hidden'
      })
      select(i)
    }
    showPanel(0)
    const intro = () => {
      if (started) return
      started = true
      entrance = reveal(panels[active])
    }
    window.addEventListener('ignite', intro)
    if (!document.querySelector('#boot')) intro()
    function change(i) {
      if (i === active) return
      active = i
      swap?.kill()
      entrance?.kill()
      swap = gsap
        .timeline()
        .to([scene, ...panels], { opacity: 0, duration: 0.22, ease: 'power2.in' })
        .call(() => {
          showPanel(i)
          entrance = reveal(panels[i])
        })
        .to([scene, ...panels], { opacity: 1, duration: 0.35, ease: 'power2.out' })
    }
    const ctx = gsap.context(() => {
      const pin = ScrollTrigger.create({
        trigger: story,
        start: 'top top',
        end: () => '+=' + innerHeight * settings.pinScreens,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => change(+(self.progress >= settings.changeAt)),
        onRefresh: (self) => change(+(self.progress >= settings.changeAt)),
      })
      go.current = (i) =>
        lenis.scrollTo(
          i === 2 ? '#about' : i ? pin.start + (pin.end - pin.start) * (settings.changeAt + 0.1) : 0,
          { duration: 0.82, force: true },
        )
      ScrollTrigger.create({
        trigger: '.pin-spacer',
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (s) => show(s.isActive),
      })
      gsap.to([story.querySelector('.inside'), scene], {
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: story,
          start: () => pin.end,
          end: () => pin.end + innerHeight * 0.72,
          scrub: true,
        },
      })
    })
    let disposed = false
    const refresh = () => {
      if (disposed) return
      ScrollTrigger.refresh()
      lenis.resize()
    }
    document.fonts.ready.then(refresh)
    const obs = new ResizeObserver(refresh)
    obs.observe(document.querySelector('.home'))
    return () => {
      disposed = true
      window.removeEventListener('ignite', intro)
      obs.disconnect()
      ctx.revert()
      swap?.kill()
      entrance?.kill()
      gsap.set([scene, ...panels], { clearProps: 'opacity,visibility' })
      panels.forEach((p) => {
        p.inert = false
        gsap.set(p.querySelectorAll('b,.action'), { clearProps: 'opacity,transform' })
      })
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [still, select, show, go])
}
export function useHomeMotion(still) {
  useLayoutEffect(() => {
    if (still) return
    const ctx = gsap.context(() => {
      document.querySelectorAll('.home .heading').forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 85%',
          once: true,
          animation: reveal(el).pause(),
        })
      })
      gsap.fromTo(
        '.route-path',
        { strokeDashoffset: 1 },
        {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: { trigger: '#roadmap', start: 'top 65%', end: 'bottom 68%', scrub: 0.45 },
        },
      )
    })
    return () => ctx.revert()
  }, [still])
}
