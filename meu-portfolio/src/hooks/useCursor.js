import { useEffect, useRef } from 'react'

export function useCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ x:0, y:0 })
  const ring    = useRef({ x:0, y:0 })

  useEffect(() => {
    const dot = dotRef.current, rng = ringRef.current
    if (!dot || !rng) return

    const move = e => {
      pos.current = { x: e.clientX, y: e.clientY }
      dot.style.left = e.clientX + 'px'
      dot.style.top  = e.clientY + 'px'
    }

    const lerp = (a,b,t) => a + (b-a)*t
    let raf
    const tick = () => {
      ring.current.x = lerp(ring.current.x, pos.current.x, 0.1)
      ring.current.y = lerp(ring.current.y, pos.current.y, 0.1)
      rng.style.left = ring.current.x + 'px'
      rng.style.top  = ring.current.y + 'px'
      raf = requestAnimationFrame(tick)
    }

    const over = () => rng.classList.add('big')
    const out  = () => rng.classList.remove('big')
    document.querySelectorAll('a,button,.project-card').forEach(el => {
      el.addEventListener('mouseenter', over)
      el.addEventListener('mouseleave', out)
    })

    window.addEventListener('mousemove', move)
    raf = requestAnimationFrame(tick)
    return () => { window.removeEventListener('mousemove', move); cancelAnimationFrame(raf) }
  }, [])

  return { dotRef, ringRef }
}
