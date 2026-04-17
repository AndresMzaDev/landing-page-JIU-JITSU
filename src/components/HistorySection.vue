<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import type { TimelineItem } from '@/types'
import { splitChars } from '@/composables/useSplitChars'

gsap.registerPlugin(ScrollTrigger)

const section = ref<HTMLElement | null>(null)

const timeline: TimelineItem[] = [
  {
    year: '1953',
    title: 'The Beginning',
    text: 'Dr. Syllo Valente registered his son Pedro Sr., then 14 years old, at Academia Gracie in Rio de Janeiro after the family was deeply impressed by Hélio Gracie.'
  },
  {
    year: '1993',
    title: 'Pedro In Miami',
    text: 'Pedro Jr. received his Instructor Certification from the Gracie Academy and started teaching classes in Miami before opening his first full-time academy in Florida.'
  },
  {
    year: '1999',
    title: 'Gui In Miami',
    text: 'Gui Valente moved to South Florida to attend Barry University and help his brother with the Academy.'
  },
  {
    year: '2007',
    title: 'Joaquim In Miami',
    text: 'Joaquim, the youngest, moved to Miami to study criminology at Barry University and join Pedro and Gui in the academy.'
  }
]

onMounted(() => {
  if (!section.value) return

  section.value.querySelectorAll<HTMLElement>('[data-split]').forEach(h => {
    const chars = splitChars(h)
    gsap.from(chars, {
      yPercent: 110, duration: 0.9, stagger: 0.02, ease: 'power4.out',
      scrollTrigger: { trigger: h, start: 'top 80%' }
    })
  })

  gsap.from('.history-fade', {
    opacity: 0, y: 28, duration: 0.8, stagger: 0.08, ease: 'power3.out',
    scrollTrigger: { trigger: section.value, start: 'top 70%' }
  })

  gsap.fromTo('.timeline-progress',
    { scaleY: 0 },
    {
      scaleY: 1, ease: 'none', transformOrigin: 'top',
      scrollTrigger: {
        trigger: '.timeline',
        start: 'top 70%', end: 'bottom 75%', scrub: 0.6
      }
    }
  )

  const items = gsap.utils.toArray<HTMLElement>('.timeline-item')
  items.forEach((item) => {
    const year = item.querySelector('.t-year')
    const body = item.querySelector('.t-body')
    const dot = item.querySelector('.t-dot')

    gsap.from(dot, {
      scale: 0, opacity: 0, duration: 0.5, ease: 'back.out(2)',
      scrollTrigger: { trigger: item, start: 'top 78%' }
    })
    gsap.from(year, {
      xPercent: -30, opacity: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: item, start: 'top 78%' }
    })
    gsap.from(body, {
      xPercent: 20, opacity: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: item, start: 'top 78%' }
    })
  })

  gsap.to('.history-bg-digits', {
    yPercent: -14, ease: 'none',
    scrollTrigger: { trigger: section.value, start: 'top bottom', end: 'bottom top', scrub: true }
  })
})
</script>

<template>
  <section id="history" ref="section">
    <div class="history-bg-digits">1953 · 1993 · 1999 · 2007</div>
    <div class="history-inner">
      <div class="history-left">
        <div class="section-label history-fade">Our Story</div>
        <h2 class="section-title" style="color: var(--white)" data-split>65 YEARS, 3 GENERATIONS</h2>
        <p class="history-sub history-fade">From Grandfather to Father to Sons, the Valente family story runs through direct tutelage under Grandmaster Hélio Gracie and continues daily in North Miami Beach.</p>
      </div>
      <div class="timeline">
        <div class="timeline-line">
          <div class="timeline-progress" />
        </div>
        <div v-for="item in timeline" :key="item.year" class="timeline-item" data-cursor>
          <span class="t-dot" />
          <div class="t-year">{{ item.year }}</div>
          <div class="t-body">
            <strong>{{ item.title }}</strong>
            {{ item.text }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#history {
  position: relative;
  background: var(--black);
  padding: var(--section-pad) 60px;
  overflow: hidden;
}
.history-bg-digits {
  position: absolute; inset: auto 0 8% 0;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(100px, 14vw, 220px);
  line-height: 0.9;
  color: transparent;
  -webkit-text-stroke: 1px rgba(184,150,62,0.07);
  text-align: right;
  padding-right: 40px;
  pointer-events: none;
  will-change: transform;
  white-space: nowrap;
  overflow: hidden;
}
.history-inner { display: flex; gap: 80px; align-items: stretch; position: relative; z-index: 2; }
.history-left { flex: 0 0 380px; }
.history-sub {
  color: rgba(245,243,238,0.5); font-size: 0.9rem;
  line-height: 1.8; margin-top: 32px;
}
.timeline {
  flex: 1; position: relative; padding-left: 60px;
}
.timeline-line {
  position: absolute; left: 0; top: 0; bottom: 0;
  width: 1px; background: rgba(245,243,238,0.08);
}
.timeline-progress {
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, var(--gold), rgba(184,150,62,0.1));
  transform-origin: top;
}
.timeline-item {
  display: grid; grid-template-columns: 110px 1fr;
  gap: 32px; padding: 40px 0;
  border-bottom: 1px solid rgba(245,243,238,0.06);
  position: relative;
  transition: background 0.4s;
}
.timeline-item:hover { background: rgba(184,150,62,0.03); }
.t-dot {
  position: absolute;
  left: -65px; top: 52px;
  width: 10px; height: 10px; border-radius: 50%;
  background: var(--gold);
  box-shadow: 0 0 0 4px rgba(10,10,10,1), 0 0 0 5px rgba(184,150,62,0.3);
  z-index: 2;
}
.t-year {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2rem; color: var(--gold); opacity: 0.9; line-height: 1.2;
}
.t-body { font-size: 0.88rem; line-height: 1.8; color: rgba(245,243,238,0.6); }
.t-body strong {
  font-weight: 600; color: var(--white);
  display: block; font-size: 0.95rem; margin-bottom: 8px;
}
@media (max-width: 960px) {
  .history-inner { flex-direction: column; gap: 48px; }
  .history-left { flex-basis: auto; }
  .timeline { padding-left: 36px; }
  .timeline-item { grid-template-columns: 88px 1fr; gap: 24px; }
  .t-dot { left: -41px; top: 48px; }
}
@media (max-width: 640px) {
  #history { padding-inline: 20px; }
  .timeline { padding-left: 24px; }
  .timeline-item { grid-template-columns: 1fr; gap: 12px; }
  .t-dot { left: -29px; top: 49px; }
}
</style>
