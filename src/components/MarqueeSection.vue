<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const items = [
  'Evolution With Tradition', 'Meet The Valente Brothers', 'Programs',
  '753 Code', 'Location And Place', '65 Years, 3 Generations'
]
const track = [...items, ...items, ...items]

const root = ref<HTMLElement | null>(null)
const trackEl = ref<HTMLElement | null>(null)
let tween: gsap.core.Tween | null = null
let st: ScrollTrigger | null = null

onMounted(() => {
  if (!trackEl.value) return
  const totalWidth = trackEl.value.scrollWidth / 3

  tween = gsap.to(trackEl.value, {
    x: -totalWidth,
    duration: 22,
    ease: 'none',
    repeat: -1,
    modifiers: {
      x: (x: string) => {
        const n = parseFloat(x)
        return `${n % -totalWidth}px`
      }
    }
  })

  st = ScrollTrigger.create({
    trigger: root.value,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate(self) {
      const v = self.getVelocity()
      const factor = gsap.utils.clamp(-6, 6, v / 300)
      gsap.to(tween!, {
        timeScale: factor >= 0 ? 1 + factor : -(1 + Math.abs(factor)),
        duration: 0.4, overwrite: true
      })
      gsap.to('.marquee-item', {
        skewX: gsap.utils.clamp(-14, 14, -v / 80),
        duration: 0.4, overwrite: true
      })
    },
    onLeave() { gsap.to(tween!, { timeScale: 1, duration: 0.6 }) },
    onLeaveBack() { gsap.to(tween!, { timeScale: 1, duration: 0.6 }) }
  })
})

onBeforeUnmount(() => {
  tween?.kill()
  st?.kill()
})
</script>

<template>
  <div ref="root" class="marquee-section">
    <div ref="trackEl" class="marquee-track">
      <span v-for="(item, i) in track" :key="i" class="marquee-item">
        {{ item }} <span class="dot">◆</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.marquee-section { background: var(--gold); padding: 18px 0; overflow: hidden; }
.marquee-track {
  display: flex; gap: 80px; white-space: nowrap;
  width: max-content; will-change: transform;
}
.marquee-item {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.1rem; letter-spacing: 0.2em; color: var(--white); flex-shrink: 0;
  display: inline-flex; gap: 80px; align-items: center;
  will-change: transform;
}
.dot { color: rgba(245,243,238,0.25); }

@media (max-width: 640px) {
  .marquee-section {
    padding: 14px 0;
  }
  .marquee-track {
    gap: 42px;
  }
  .marquee-item {
    gap: 42px;
    font-size: 0.95rem;
    letter-spacing: 0.14em;
  }
}
</style>
