/** Follower ring for fine pointers. The native cursor stays visible (text fields, accessibility). */
export function startCursor(): () => void {
  if (!window.matchMedia('(pointer: fine)').matches) return () => {}
  const ring = document.createElement('div')
  ring.className = 'cursor'
  ring.setAttribute('aria-hidden', 'true')
  document.body.append(ring)
  const p = { x: -100, y: -100, tx: -100, ty: -100 }
  let raf = 0
  const move = (e: PointerEvent) => {
    p.tx = e.clientX
    p.ty = e.clientY
  }
  const over = (e: PointerEvent) => {
    const target = e.target as Element | null
    ring.classList.toggle('hover', !!target?.closest('a, button, [role="button"]'))
  }
  const loop = () => {
    p.x += (p.tx - p.x) * 0.22
    p.y += (p.ty - p.y) * 0.22
    ring.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`
    raf = requestAnimationFrame(loop)
  }
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerover', over, { passive: true })
  raf = requestAnimationFrame(loop)
  return () => {
    cancelAnimationFrame(raf)
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerover', over)
    ring.remove()
  }
}
