import { useEffect, useRef, useState } from 'react'

const PENDING = '[data-reveal]:not([data-shown])'

/**
 * Marks every `[data-reveal]` element with `data-shown` once it scrolls into view.
 * Mount once at the root: it also picks up elements that pages render later, such as
 * after client-side navigation.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !('MutationObserver' in window)) {
      document.documentElement.classList.remove('js')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.setAttribute('data-shown', '')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
    )
    const watch = (root: ParentNode) => {
      root.querySelectorAll<HTMLElement>(PENDING).forEach((el) => observer.observe(el))
    }
    watch(document)

    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (!(node instanceof HTMLElement)) return
          if (node.matches(PENDING)) observer.observe(node)
          watch(node)
        })
      }
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      mutations.disconnect()
      observer.disconnect()
    }
  }, [])
}

const COUNT_MS = 1600

/**
 * Counts a number up from zero the first time it scrolls into view.
 * Renders the final value on the server so it reads correctly without JavaScript.
 */
export function useCountUp(target: number, format: (n: number) => string) {
  const ref = useRef<HTMLSpanElement>(null)
  const [current, setCurrent] = useState(target)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const run = () => {
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / COUNT_MS)
        setCurrent(target * (1 - Math.pow(1 - t, 3)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }

    setCurrent(0)
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      run()
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [target])

  return { ref, display: format(current) }
}
