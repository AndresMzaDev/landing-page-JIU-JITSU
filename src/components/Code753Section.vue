<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import codeImage from '@/assets/man-2.jpg'
import { splitChars } from '@/composables/useSplitChars'

gsap.registerPlugin(ScrollTrigger)

const section = ref<HTMLElement | null>(null)
const titleEl = ref<HTMLElement | null>(null)

onMounted(() => {
  if (!section.value) return

  const headings = section.value.querySelectorAll<HTMLElement>('[data-split]')
  headings.forEach(h => {
    const chars = splitChars(h)
    gsap.from(chars, {
      yPercent: 110, rotate: 6, duration: 1, stagger: 0.025, ease: 'power4.out',
      scrollTrigger: { trigger: h, start: 'top 80%' }
    })
  })

  gsap.from('.code-fade', {
    opacity: 0, y: 30, duration: 0.8, stagger: 0.08, ease: 'power3.out',
    scrollTrigger: { trigger: section.value, start: 'top 65%' }
  })

  gsap.fromTo('.code-visual',
    { clipPath: 'inset(100% 0 0 0)', scale: 1.15 },
    {
      clipPath: 'inset(0% 0 0 0)', scale: 1,
      duration: 1.4, ease: 'expo.out',
      scrollTrigger: { trigger: '.code-visual', start: 'top 80%' }
    }
  )

  gsap.fromTo('.code-number',
    { xPercent: -10, scale: 0.9, opacity: 0 },
    {
      xPercent: 0, scale: 1, opacity: 1, ease: 'none',
      scrollTrigger: {
        trigger: section.value, start: 'top bottom', end: 'bottom top', scrub: 0.8
      }
    }
  )

  gsap.to('.code-number', {
    xPercent: -30, ease: 'none',
    scrollTrigger: {
      trigger: section.value, start: 'top bottom', end: 'bottom top', scrub: 1
    }
  })

  gsap.to('.code-visual-img', {
    yPercent: -12, ease: 'none',
    scrollTrigger: {
      trigger: '.code-visual', start: 'top bottom', end: 'bottom top', scrub: true
    }
  })
})
</script>

<template>
  <section id="code753" ref="section">
    <div class="code-number">753</div>
    <div class="code-content">
      <div class="section-label code-fade">753 Code</div>
      <h2 class="phil-title" ref="titleEl" data-split>THE 753 CODE</h2>
      <p class="code-text code-fade">
        The practice of jūjutsu transcends the execution of chokes, joint locks,
        immobilizations, throws, and strikes. A true understanding of the jūjutsu
        philosophy prepares men, women, and children for life.
      </p>
      <p class="code-text code-fade">
        The Valente Brothers created the 753 Code in order to preserve and properly
        disseminate the original philosophy of jūjutsu. Private philosophy lessons are
        available through video conference to students around the world.
      </p>
      <a href="#cta" class="btn-outline code-fade" data-cursor>Learn More</a>

      <ul class="code-digits code-fade">
        <li><span>7</span><b>Virtues</b></li>
        <li><span>5</span><b>Principles</b></li>
        <li><span>3</span><b>Pillars</b></li>
      </ul>
    </div>
    <div class="code-visual">
      <div class="code-visual-img" :style="{ backgroundImage: `url(${codeImage})` }" />
      <div class="code-visual-tag">柔術 · CODE</div>
    </div>
  </section>
</template>

<style scoped>
#code753 {
  padding: var(--section-pad) 60px;
  display: grid; grid-template-columns: 1fr 1fr;
  gap: 80px; align-items: center; position: relative; overflow: hidden;
}
.code-number {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(160px, 25vw, 340px); line-height: 0.85;
  color: transparent; -webkit-text-stroke: 2px rgba(16,36,74,0.14);
  position: absolute; left: -20px; top: 50%; transform: translateY(-50%);
  pointer-events: none; will-change: transform;
}
.phil-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(48px, 6vw, 80px);
  line-height: 0.95; margin-bottom: 32px;
}
.code-content { position: relative; z-index: 2; }
.code-text {
  font-size: 1rem; line-height: 1.9; color: rgba(10,10,10,0.65); margin-bottom: 24px;
}
.code-digits {
  list-style: none; display: flex; gap: 40px; margin-top: 56px;
  border-top: 1px solid rgba(10,10,10,0.1); padding-top: 32px;
}
.code-digits li { display: flex; align-items: baseline; gap: 10px; }
.code-digits span {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2.6rem; color: var(--gold); line-height: 1;
}
.code-digits b {
  font-weight: 500; font-size: 0.72rem; letter-spacing: 0.22em;
  text-transform: uppercase; color: rgba(10,10,10,0.55);
}
.code-visual {
  position: relative; z-index: 2; aspect-ratio: 1; overflow: hidden;
  background: #111;
  will-change: clip-path;
}
.code-visual-img {
  position: absolute; inset: -12% 0;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  will-change: transform;
}
.code-visual::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(160deg, rgba(10,10,10,0.12), rgba(10,10,10,0.45)),
    linear-gradient(to top, rgba(16,36,74,0.12), rgba(16,36,74,0));
  pointer-events: none;
}
.code-visual-tag {
  position: absolute; bottom: 20px; left: 20px;
  font-size: 0.65rem; letter-spacing: 0.3em;
  color: var(--gold); z-index: 2; text-transform: uppercase;
}

@media (max-width: 960px) {
  #code753 { grid-template-columns: 1fr; gap: 60px; padding: var(--section-pad) 20px; }
  .code-digits { gap: 24px; }
}
@media (max-width: 560px) {
  #code753 {
    gap: 42px;
  }
  .phil-title {
    font-size: clamp(42px, 14vw, 58px);
    margin-bottom: 24px;
  }
  .code-text {
    font-size: 0.92rem;
    line-height: 1.78;
  }
  .code-digits {
    flex-direction: column;
    gap: 14px;
    margin-top: 40px;
    padding-top: 24px;
  }
  .code-digits li {
    justify-content: space-between;
    padding-bottom: 14px;
    border-bottom: 1px solid rgba(10,10,10,0.08);
  }
  .code-digits b {
    letter-spacing: 0.16em;
  }
  .code-visual {
    aspect-ratio: 4 / 5;
  }
  .code-visual-tag {
    left: 16px;
    bottom: 16px;
    letter-spacing: 0.2em;
  }
}
</style>
