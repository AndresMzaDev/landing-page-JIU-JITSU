import { ref } from 'vue'
import gsap from 'gsap'

export function useCounter(target: number, duration = 1.8) {
  const value = ref(0)

  function start() {
    gsap.to(value, {
      value: target,
      duration,
      ease: 'power2.out',
      onUpdate() { value.value = Math.round(value.value) }
    })
  }

  return { value, start }
}
