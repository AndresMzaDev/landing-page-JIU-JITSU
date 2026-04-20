<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { splitChars } from '@/composables/useSplitChars'
import { useMagnetic } from '@/composables/useMagnetic'

gsap.registerPlugin(ScrollTrigger)

const section = ref<HTMLElement | null>(null)
const btn = ref<HTMLElement | null>(null)
useMagnetic(btn, { strength: 0.5, radius: 160 })

onMounted(() => {
  if (!section.value) return

  const title = section.value.querySelector<HTMLElement>('[data-split]')
  if (title) {
    const chars = splitChars(title)
    gsap.set(chars, { yPercent: 120, rotate: 10 })
    gsap.to(chars, {
      yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.035, ease: 'power4.out',
      scrollTrigger: { trigger: section.value, start: 'top 75%' }
    })
  }

  gsap.from('.cta-fade', {
    opacity: 0, y: 30, duration: 0.8, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: section.value, start: 'top 70%' }
  })

  gsap.fromTo('.cta-bg',
    { xPercent: -20, scale: 1.1 },
    {
      xPercent: 20, scale: 1, ease: 'none',
      scrollTrigger: { trigger: section.value, start: 'top bottom', end: 'bottom top', scrub: 1 }
    }
  )

  gsap.fromTo('.cta-ring',
    { rotate: 0 },
    {
      rotate: 360, ease: 'none',
      scrollTrigger: { trigger: section.value, start: 'top bottom', end: 'bottom top', scrub: 2 }
    }
  )
})
</script>

<template>
  <section id="cta" ref="section">
    <div class="cta-bg">FREE CLASS · FREE CLASS · FREE CLASS</div>
    <svg class="cta-ring" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id="cta-circle" d="M 100 100 m -85 0 a 85 85 0 1 1 170 0 a 85 85 0 1 1 -170 0" />
      </defs>
      <text fill="currentColor" font-size="10" letter-spacing="6">
        <textPath href="#cta-circle">BEGIN · TRAIN · EVOLVE · BEGIN · TRAIN · EVOLVE · </textPath>
      </text>
    </svg>
    <div class="cta-inner">
      <p class="cta-sub cta-fade">Begin Your Valente Brothers Experience</p>
      <h2 class="cta-title" data-split>TRY A FREE CLASS.</h2>
      <a ref="btn" href="#cta" class="cta-btn cta-fade" data-cursor>
        <span class="cta-btn-text">Sign Up For A Free Class</span>
        <span class="cta-btn-arrow">↗</span>
        <span class="cta-btn-fill" />
      </a>
    </div>
  </section>
</template>

<style scoped>
#cta {
  background: var(--gold);
  padding: clamp(120px, 18vw, 220px) 60px;
  text-align: center; position: relative; overflow: hidden;
}
.cta-bg {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(120px, 18vw, 260px);
  color: rgba(245,243,238,0.06); white-space: nowrap; pointer-events: none;
  letter-spacing: -0.02em; will-change: transform;
}
.cta-ring {
  position: absolute; top: 12%; right: 8%;
  width: 160px; height: 160px;
  color: rgba(245,243,238,0.45);
  will-change: transform;
  pointer-events: none;
}
.cta-inner { position: relative; z-index: 2; display: inline-block; }
.cta-sub {
  font-size: 0.7rem; letter-spacing: 0.3em; text-transform: uppercase;
  color: rgba(245,243,238,0.65); margin-bottom: 24px;
}
.cta-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(56px, 9vw, 140px);
  line-height: 0.9; color: var(--white); margin-bottom: 48px;
}
.cta-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  padding: 20px 44px;
  background: var(--black);
  color: var(--white);
  text-decoration: none;
  font-size: 0.78rem;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  overflow: hidden;
  will-change: transform;
  isolation: isolate;
  transition: color 0.45s cubic-bezier(0.4, 0, 0.2, 1);
}
.cta-btn-fill {
  position: absolute; inset: 0;
  background: var(--white);
  transform: translateX(-101%);
  transition: transform 0.55s cubic-bezier(0.7, 0, 0.2, 1);
  z-index: 0;
}
.cta-btn-text,
.cta-btn-arrow {
  position: relative; z-index: 1;
}
.cta-btn-arrow {
  font-size: 1rem;
  transition: transform 0.4s cubic-bezier(0.2, 1, 0.3, 1);
  display: inline-block;
}
.cta-btn:hover { color: var(--black); }
.cta-btn:hover .cta-btn-fill { transform: translateX(0); }
.cta-btn:hover .cta-btn-arrow { transform: translate(4px, -4px); }

@media (max-width: 900px) {
  .cta-ring { width: 110px; height: 110px; right: 4%; }
  #cta { padding-inline: 20px; }
}
@media (max-width: 520px) {
  #cta {
    padding-block: 96px;
  }
  .cta-ring {
    width: 86px;
    height: 86px;
    opacity: 0.7;
  }
  .cta-sub {
    font-size: 0.64rem;
    letter-spacing: 0.18em;
    line-height: 1.5;
  }
  .cta-title {
    font-size: clamp(48px, 15vw, 64px);
    margin-bottom: 34px;
  }
  .cta-inner {
    width: 100%;
  }
  .cta-btn {
    width: 100%;
    justify-content: center;
    padding: 18px 20px;
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    line-height: 1.35;
  }
}
</style>
