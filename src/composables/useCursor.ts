import { ref, onMounted, onUnmounted } from 'vue'

export function useCursor() {
  const x = ref(0)
  const y = ref(0)
  const expanded = ref(false)

  function onMouseMove(e: MouseEvent) {
    x.value = e.clientX
    y.value = e.clientY
  }

  onMounted(() => document.addEventListener('mousemove', onMouseMove))
  onUnmounted(() => document.removeEventListener('mousemove', onMouseMove))

  return { x, y, expanded }
}
