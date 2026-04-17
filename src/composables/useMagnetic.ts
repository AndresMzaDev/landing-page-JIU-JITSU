import { onMounted, onBeforeUnmount, type Ref } from 'vue'
import gsap from 'gsap'

type Options = { strength?: number; radius?: number }

export function useMagnetic(target: Ref<HTMLElement | null>, opts: Options = {}) {
  const strength = opts.strength ?? 0.35
  const radius = opts.radius ?? 120

  let xTo: ((v: number) => void) | null = null
  let yTo: ((v: number) => void) | null = null

  function onMove(e: MouseEvent) {
    const el = target.value
    if (!el || !xTo || !yTo) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.hypot(dx, dy)
    if (dist > radius) {
      xTo(0); yTo(0)
      return
    }
    xTo(dx * strength)
    yTo(dy * strength)
  }

  function onLeave() {
    if (xTo && yTo) { xTo(0); yTo(0) }
  }

  onMounted(() => {
    const el = target.value
    if (!el) return
    xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' })
    yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' })
    window.addEventListener('mousemove', onMove)
    el.addEventListener('mouseleave', onLeave)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('mousemove', onMove)
    target.value?.removeEventListener('mouseleave', onLeave)
  })
}
