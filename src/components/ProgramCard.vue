<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import gsap from 'gsap'
import type { Program } from '@/types'

defineProps<{ program: Program }>()

const card = ref<HTMLElement | null>(null)
let rX: ((v: number) => void) | null = null
let rY: ((v: number) => void) | null = null
let gX: ((v: number) => void) | null = null
let gY: ((v: number) => void) | null = null

function init() {
  const el = card.value
  if (!el) return
  rX = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' })
  rY = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' })
  const glow = el.querySelector<HTMLElement>('.prog-glow')
  if (glow) {
    gX = gsap.quickTo(glow, 'xPercent', { duration: 0.4, ease: 'power3' })
    gY = gsap.quickTo(glow, 'yPercent', { duration: 0.4, ease: 'power3' })
  }
  gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' })
}

function onMove(e: MouseEvent) {
  if (!rX || !rY) init()
  const el = card.value
  if (!el || !rX || !rY) return
  const r = el.getBoundingClientRect()
  const px = (e.clientX - r.left) / r.width
  const py = (e.clientY - r.top) / r.height
  rX(gsap.utils.mapRange(0, 1, -7, 7, px))
  rY(gsap.utils.mapRange(0, 1, 6, -6, py))
  gX?.((px - 0.5) * 100)
  gY?.((py - 0.5) * 100)
}

function onLeave() {
  if (!rX || !rY) return
  rX(0); rY(0); gX?.(0); gY?.(0)
}

onBeforeUnmount(() => {
  card.value?.removeEventListener('mousemove', onMove)
  card.value?.removeEventListener('mouseleave', onLeave)
})
</script>

<template>
  <div
    ref="card"
    class="program-card"
    data-cursor
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <div class="prog-glow" />
    <div class="prog-num">{{ program.num }}</div>
    <div class="prog-icon"><span>◈</span></div>
    <h3 class="prog-title" v-html="program.title" />
    <p class="prog-text">{{ program.text }}</p>
    <a :href="program.link" class="prog-link">
      <span>Learn More</span>
      <span class="prog-link-arrow">→</span>
    </a>
  </div>
</template>

<style scoped>
.program-card {
  background: #111; padding: 60px 40px;
  position: relative; overflow: hidden;
  transition: background 0.5s;
  will-change: transform;
}
.prog-glow {
  position: absolute; inset: -40%; z-index: 0;
  background: radial-gradient(circle at center, rgba(16,36,74,0.15), transparent 55%);
  opacity: 0; transition: opacity 0.4s;
  pointer-events: none;
}
.program-card:hover .prog-glow { opacity: 1; }
.program-card > * { position: relative; z-index: 1; transform: translateZ(20px); }
.program-card:hover { background: #161616; }
.program-card::before {
  content: ''; position: absolute;
  bottom: 0; left: 0; right: 0; height: 2px;
  background: var(--gold); transform: scaleX(0); transform-origin: left;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  z-index: 2;
}
.program-card:hover::before { transform: scaleX(1); }
.prog-num {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 5rem; color: rgba(245,243,238,0.05);
  position: absolute; top: 20px; right: 20px; line-height: 1;
  transition: color 0.4s, transform 0.5s;
}
.program-card:hover .prog-num { color: rgba(16,36,74,0.25); transform: translateZ(30px) translateY(-4px); }
.prog-icon {
  width: 56px; height: 56px;
  border: 1px solid rgba(16,36,74,0.35); border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 32px; font-size: 1.2rem; color: var(--gold);
  position: relative; overflow: hidden;
}
.prog-icon::after {
  content: ''; position: absolute; inset: 0;
  background: var(--gold);
  transform: scale(0);
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 50%;
}
.program-card:hover .prog-icon::after { transform: scale(1); }
.prog-icon span {
  position: relative; z-index: 2;
  transition: color 0.4s, transform 0.5s;
}
.program-card:hover .prog-icon span { color: var(--black); transform: rotate(90deg); }
.prog-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2.2rem; letter-spacing: 0.05em;
  color: var(--white); margin-bottom: 20px; line-height: 1.1;
}
.prog-text {
  font-size: 0.88rem; line-height: 1.8;
  color: rgba(245,243,238,0.5); margin-bottom: 40px;
}
.prog-link {
  font-size: 0.7rem; letter-spacing: 0.25em; text-transform: uppercase;
  color: var(--gold); text-decoration: none;
  display: inline-flex; align-items: center; gap: 12px;
  position: relative;
}
.prog-link::before {
  content: ''; position: absolute;
  bottom: -6px; left: 0; right: 0; height: 1px;
  background: var(--gold); transform: scaleX(0); transform-origin: right;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.prog-link:hover::before { transform: scaleX(1); transform-origin: left; }
.prog-link-arrow {
  display: inline-block;
  transition: transform 0.4s cubic-bezier(0.2, 1, 0.3, 1);
}
.prog-link:hover .prog-link-arrow { transform: translateX(8px); }

@media (max-width: 640px) {
  .program-card {
    padding: 42px 24px 36px;
  }
  .prog-num {
    font-size: 4rem;
    top: 16px;
    right: 16px;
  }
  .prog-icon {
    width: 48px;
    height: 48px;
    margin-bottom: 24px;
  }
  .prog-title {
    font-size: 2rem;
  }
  .prog-text {
    margin-bottom: 30px;
  }
  .prog-link {
    letter-spacing: 0.16em;
    line-height: 1.35;
  }
}
</style>
