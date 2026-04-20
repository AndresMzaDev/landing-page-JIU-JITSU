<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import ProgramCard from './ProgramCard.vue'
import type { Program } from '@/types'
import { splitChars } from '@/composables/useSplitChars'

gsap.registerPlugin(ScrollTrigger)

const section = ref<HTMLElement | null>(null)

const programs: Program[] = [
  {
    num: '01',
    title: 'Adult<br>Programs',
    text: 'Valente Brothers offers comprehensive Self Defense programs to men and women.',
    link: '#cta'
  },
  {
    num: '02',
    title: 'Youth<br>Programs',
    text: 'The Valente Brothers Youth Program focuses on the physical, emotional and mental well-being of our children. It is Education for Life, with defensive skills, discipline, respect, courage, athleticism and patience.',
    link: '#cta'
  },
  {
    num: '03',
    title: 'Military &<br>Law Enforcement',
    text: 'Valente Brothers supports United States troops with realistic hand-to-hand combat training and has worked with virtually every police department in South Florida since 1995.',
    link: '#cta'
  }
]

onMounted(() => {
  if (!section.value) return

  const heading = section.value.querySelector<HTMLElement>('[data-split]')
  if (heading) {
    const chars = splitChars(heading)
    gsap.from(chars, {
      yPercent: 110, rotate: 6, duration: 1, stagger: 0.04, ease: 'power4.out',
      scrollTrigger: { trigger: heading, start: 'top 80%' }
    })
  }

  gsap.from('.program-card', {
    opacity: 0, y: 80, rotate: 1.5, duration: 1, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: section.value, start: 'top 70%' }
  })

  gsap.to('.programs-bg', {
    xPercent: -15, ease: 'none',
    scrollTrigger: { trigger: section.value, start: 'top bottom', end: 'bottom top', scrub: 1 }
  })
})
</script>

<template>
  <section id="programs" ref="section">
    <div class="programs-bg">PROGRAMS</div>
    <div class="section-header">
      <div>
        <div class="section-label">Programs</div>
        <h2 class="section-title" style="color: var(--white)" data-split>PROGRAMS</h2>
      </div>
      <a href="#locations" class="btn-outline btn-outline--light" data-cursor>See Our Schedule</a>
    </div>
    <div class="programs-grid">
      <ProgramCard v-for="p in programs" :key="p.num" :program="p" />
    </div>
  </section>
</template>

<style scoped>
#programs {
  padding: var(--section-pad) 60px;
  background: var(--black);
  position: relative; overflow: hidden;
}
.programs-bg {
  position: absolute; bottom: -0.1em; left: -2%;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(180px, 26vw, 380px);
  line-height: 0.85; white-space: nowrap;
  color: transparent;
  -webkit-text-stroke: 1px rgba(245,243,238,0.04);
  pointer-events: none;
  will-change: transform;
}
.section-header {
  display: flex; align-items: flex-end; justify-content: space-between;
  margin-bottom: 80px; position: relative; z-index: 2;
}
.programs-grid {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 2px; position: relative; z-index: 2;
}
@media (max-width: 960px) {
  #programs { padding: var(--section-pad) 20px; }
  .programs-grid { grid-template-columns: 1fr; }
  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 24px;
    margin-bottom: 48px;
  }
}
@media (max-width: 520px) {
  .programs-bg {
    font-size: 36vw;
  }
}
</style>
