<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { splitChars } from '@/composables/useSplitChars'

gsap.registerPlugin(ScrollTrigger)

const TOTAL_FRAMES = 160

const section = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const phrases = ref<HTMLElement[]>([])
const progressBar = ref<HTMLElement | null>(null)

const PHRASES = [
  { text: 'DISCIPLINE\nFORGES\nCHARACTER', start: 0.05, peak: 0.18, end: 0.32 },
  { text: 'TECHNIQUE\nOVERCOMES\nSTRENGTH', start: 0.30, peak: 0.43, end: 0.57 },
  { text: 'THE MAT IS\nYOUR\nTEACHER', start: 0.55, peak: 0.68, end: 0.82 },
  { text: '753\nTHE CODE OF\nJŪJUTSU', start: 0.80, peak: 0.90, end: 1.0 },
]

let images: HTMLImageElement[] = []
let ctx: CanvasRenderingContext2D | null = null
let currentFrame = 0
let raf: number | null = null
let trigger: ScrollTrigger | null = null

function drawFrame(index: number) {
  const img = images[index]
  if (!canvas.value || !ctx || !img?.complete) return
  ctx.drawImage(img, 0, 0, canvas.value.width, canvas.value.height)
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t
}

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
}

function phraseOpacity(p: { start: number; peak: number; end: number }, progress: number): number {
  if (progress < p.start || progress > p.end) return 0
  if (progress <= p.peak) {
    return easeInOut((progress - p.start) / (p.peak - p.start))
  }
  return easeInOut(1 - (progress - p.peak) / (p.end - p.peak))
}

function phraseY(p: { start: number; peak: number; end: number }, progress: number): number {
  if (progress < p.start) return 40
  if (progress > p.end) return -40
  if (progress <= p.peak) {
    return lerp(40, 0, easeInOut((progress - p.start) / (p.peak - p.start)))
  }
  return lerp(0, -40, easeInOut((progress - p.peak) / (p.end - p.peak)))
}

onMounted(() => {
  if (!canvas.value || !section.value) return

  ctx = canvas.value.getContext('2d')

  // preload frames
  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const img = new Image()
    img.src = `/video-frames/frame_${String(i).padStart(4, '0')}.jpg`
    images.push(img)
  }

  // draw first frame once loaded
  images[0].onload = () => drawFrame(0)

  const phraseEls = section.value.querySelectorAll<HTMLElement>('.svs-phrase')

  trigger = ScrollTrigger.create({
    trigger: section.value,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate(self) {
      const progress = self.progress
      const targetFrame = Math.round(progress * (TOTAL_FRAMES - 1))

      if (targetFrame !== currentFrame) {
        currentFrame = targetFrame
        drawFrame(currentFrame)
      }

      if (progressBar.value) {
        progressBar.value.style.transform = `scaleX(${progress})`
      }

      phraseEls.forEach((el, i) => {
        const p = PHRASES[i]
        const opacity = phraseOpacity(p, progress)
        const y = phraseY(p, progress)
        el.style.opacity = String(opacity)
        el.style.transform = `translateY(${y}px)`
      })
    },
  })

  // animate label on enter
  gsap.from('.svs-label', {
    opacity: 0, y: 20, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: section.value, start: 'top 80%' },
  })
})

onUnmounted(() => {
  trigger?.kill()
  images = []
  ctx = null
})
</script>

<template>
  <section id="scroll-video" ref="section">
    <div class="svs-sticky">
      <canvas ref="canvas" width="1280" height="720" class="svs-canvas" />

      <div class="svs-overlay" />

      <div class="svs-label">VALENTE BROTHERS · JIU-JITSU</div>

      <div
        v-for="(phrase, i) in PHRASES"
        :key="i"
        class="svs-phrase"
        :class="`svs-phrase--${i}`"
      >
        <span v-for="(line, li) in phrase.text.split('\n')" :key="li" class="svs-line">
          {{ line }}
        </span>
      </div>

      <div class="svs-progress-track">
        <div ref="progressBar" class="svs-progress-fill" />
      </div>

      <div class="svs-scroll-hint">
        <span>SCROLL</span>
        <div class="svs-scroll-dot" />
      </div>
    </div>
  </section>
</template>

<style scoped>
#scroll-video {
  height: 500vh;
  position: relative;
}

.svs-sticky {
  position: sticky;
  top: 0;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: #000;
}

.svs-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.svs-overlay {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.5) 100%),
    linear-gradient(to right, rgba(0,0,0,0.2) 0%, transparent 60%);
  pointer-events: none;
  z-index: 1;
}

.svs-label {
  position: absolute;
  top: 40px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.6rem;
  letter-spacing: 0.4em;
  text-transform: uppercase;
  color: rgba(255,255,255,0.45);
  z-index: 2;
  white-space: nowrap;
}

.svs-phrase {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 0 8vw;
  z-index: 2;
  pointer-events: none;
  opacity: 0;
  will-change: opacity, transform;
}

.svs-line {
  display: block;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(64px, 10vw, 148px);
  line-height: 0.9;
  color: #fff;
  letter-spacing: 0.02em;
  text-shadow: 0 4px 40px rgba(0,0,0,0.5);
}

.svs-phrase--1 { align-items: flex-end; text-align: right; }
.svs-phrase--2 { align-items: center; text-align: center; }
.svs-phrase--3 {
  align-items: flex-start;
  text-align: left;
}
.svs-phrase--3 .svs-line:last-child {
  color: rgb(16, 36, 74);
  -webkit-text-stroke: 1px rgba(255,255,255,0.5);
}

.svs-progress-track {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: rgba(255,255,255,0.1);
  z-index: 3;
}

.svs-progress-fill {
  position: absolute;
  inset: 0;
  background: rgba(255,255,255,0.6);
  transform: scaleX(0);
  transform-origin: left center;
  will-change: transform;
}

.svs-scroll-hint {
  position: absolute;
  bottom: 40px;
  right: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  z-index: 2;
}

.svs-scroll-hint span {
  font-size: 0.5rem;
  letter-spacing: 0.4em;
  color: rgba(255,255,255,0.4);
  writing-mode: vertical-rl;
  text-transform: uppercase;
}

.svs-scroll-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: rgba(255,255,255,0.4);
  animation: blink 1.6s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

@media (max-width: 768px) {
  #scroll-video {
    height: 420vh;
  }
  .svs-sticky {
    height: 100vh;
    height: 100svh;
  }
  .svs-label {
    top: 24px;
    left: 20px;
    right: 20px;
    transform: none;
    white-space: normal;
    text-align: center;
    line-height: 1.5;
    letter-spacing: 0.22em;
  }
  .svs-phrase { padding: 0 20px; }
  .svs-line {
    font-size: clamp(48px, 16vw, 82px);
    line-height: 0.95;
  }
  .svs-phrase--1, .svs-phrase--2 {
    align-items: flex-start;
    text-align: left;
  }
  .svs-scroll-hint {
    display: none;
  }
}
</style>
