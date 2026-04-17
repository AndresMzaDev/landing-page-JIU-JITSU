<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'
import gsap from 'gsap'

const dot = ref<HTMLElement | null>(null)
const ring = ref<HTMLElement | null>(null)

let dotX: ((v: number) => void) | null = null
let dotY: ((v: number) => void) | null = null
let ringX: ((v: number) => void) | null = null
let ringY: ((v: number) => void) | null = null

function onMove(e: MouseEvent) {
  dotX?.(e.clientX); dotY?.(e.clientY)
  ringX?.(e.clientX); ringY?.(e.clientY)
}

function expand() { ring.value?.classList.add('expand') }
function shrink() { ring.value?.classList.remove('expand') }

function bindTargets() {
  const sel = 'a, button, .program-card, .location-item, .review-card, .timeline-item, [data-cursor]'
  document.querySelectorAll<HTMLElement>(sel).forEach(el => {
    el.addEventListener('mouseenter', expand)
    el.addEventListener('mouseleave', shrink)
  })
}

onMounted(() => {
  if (!dot.value || !ring.value) return
  dotX = gsap.quickTo(dot.value, 'x', { duration: 0.15, ease: 'power3' })
  dotY = gsap.quickTo(dot.value, 'y', { duration: 0.15, ease: 'power3' })
  ringX = gsap.quickTo(ring.value, 'x', { duration: 0.55, ease: 'power3' })
  ringY = gsap.quickTo(ring.value, 'y', { duration: 0.55, ease: 'power3' })
  window.addEventListener('mousemove', onMove)
  setTimeout(bindTargets, 400)
})

onBeforeUnmount(() => window.removeEventListener('mousemove', onMove))
</script>

<template>
  <div ref="ring" class="cursor-ring" />
  <div ref="dot" class="cursor-dot" />
</template>

<style scoped>
.cursor-dot,
.cursor-ring {
  position: fixed;
  top: 0; left: 0;
  pointer-events: none;
  z-index: 9999;
  border-radius: 50%;
  will-change: transform;
  transform: translate3d(-50%, -50%, 0);
}
.cursor-dot {
  width: 6px; height: 6px;
  background: var(--gold);
  margin: -3px 0 0 -3px;
  mix-blend-mode: difference;
}
.cursor-ring {
  width: 36px; height: 36px;
  border: 1px solid rgba(184, 150, 62, 0.55);
  margin: -18px 0 0 -18px;
  transition: width 0.35s cubic-bezier(0.2, 1, 0.3, 1),
              height 0.35s cubic-bezier(0.2, 1, 0.3, 1),
              background 0.35s,
              border-color 0.35s;
  backdrop-filter: invert(0.02);
}
.cursor-ring.expand {
  width: 72px; height: 72px;
  margin: -36px 0 0 -36px;
  background: rgba(184, 150, 62, 0.08);
  border-color: var(--gold);
}
@media (max-width: 960px) {
  .cursor-dot, .cursor-ring { display: none; }
}
</style>
