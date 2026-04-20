<script setup lang="ts">
import { onMounted, ref } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import heroBackground from '@/assets/home-bg.png'
import { splitChars } from '@/composables/useSplitChars'
import { useMagnetic } from '@/composables/useMagnetic'

gsap.registerPlugin(ScrollTrigger)

const ctaBtn = ref<HTMLElement | null>(null)
useMagnetic(ctaBtn, { strength: 0.4, radius: 140 })

onMounted(() => {
  const lines = document.querySelectorAll<HTMLElement>('.hero-title .hero-line')
  const allChars: HTMLElement[] = []
  lines.forEach(line => {
    const chars = splitChars(line)
    allChars.push(...chars)
  })

  gsap.set(allChars, { yPercent: 120, rotate: 8 })
  gsap.set('.hero-right, .hero-scroll', { opacity: 0, y: 30 })
  gsap.set('.hero-bg', { scale: 1.2 })

  const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.15 })
  tl.to('.hero-bg', { scale: 1, duration: 2.2, ease: 'expo.out' }, 0)
    .to(allChars, {
      yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.025,
    }, 0.25)
    .from('.hero-bg-text', { xPercent: -8, opacity: 0, duration: 1.6 }, 0.3)
    .to('.hero-right', { opacity: 1, y: 0, duration: 0.8 }, '-=0.9')
    .to('.hero-scroll', { opacity: 1, y: 0, duration: 0.6 }, '-=0.5')

  gsap.to('.hero-bg-text', {
    xPercent: -18, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.6 }
  })

  gsap.to('.hero-bg', {
    yPercent: 14, scale: 1.08, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.4 }
  })

  gsap.to('.hero-content', {
    yPercent: -12, opacity: 0.15, ease: 'none',
    scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  })
})
</script>

<template>
  <section id="hero">
    <div class="hero-bg" :style="{ backgroundImage: `url(${heroBackground})` }">
      <div class="hero-grain" />
    </div>
    <div class="hero-overlay" />
    <div class="hero-bg-text">VALENTE</div>

    <div class="hero-content">
      <h1 class="hero-title">
        <span class="hero-line">SIGN UP FOR</span>
        <span class="hero-line">A FREE <em>JIU-JITSU</em></span>
        <span class="hero-line">CLASS.</span>
      </h1>
      <div class="hero-right">
        <p class="hero-sub">North Miami Beach Headquarters<br>Aerial view of the main academy building</p>
        <a ref="ctaBtn" href="#cta" class="btn-primary hero-cta" data-cursor>
          <span class="btn-label">Learn More</span>
          <span class="btn-arrow">→</span>
        </a>
      </div>
    </div>

    <div class="hero-scroll">
      <span>Scroll</span>
      <div class="scroll-line" />
    </div>

    <div class="hero-corner hero-corner--tl">
      <span>VB / 2026</span>
    </div>
    <div class="hero-corner hero-corner--tr">
      <span>EST. 1953</span>
    </div>
  </section>
</template>

<style scoped>
#hero {
  min-height: 100vh;
  min-height: 100svh;
  position: relative;
  display: flex; align-items: flex-end;
  background: var(--black); overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0;
  background-color: #111;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  will-change: transform;
}
.hero-bg::after {
  content: '';
  position: absolute; inset: 0;
  background:
    linear-gradient(160deg, rgba(10,10,10,0.2) 0%, rgba(10,10,10,0.45) 60%, rgba(10,10,10,0.68) 100%);
}
.hero-grain {
  position: absolute; inset: 0;
  background-image:
    radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px);
  background-size: 3px 3px;
  opacity: 0.5;
  pointer-events: none;
  mix-blend-mode: overlay;
}
.hero-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to bottom, transparent 40%, var(--black) 100%);
}
.hero-bg-text {
  position: absolute; bottom: -0.05em; left: -0.02em;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(160px, 22vw, 340px);
  line-height: 0.85; color: transparent;
  -webkit-text-stroke: 1px rgba(16,36,74,0.22);
  pointer-events: none; white-space: nowrap; overflow: hidden; width: 100%;
  will-change: transform;
}
.hero-content {
  position: relative; z-index: 2;
  padding: 0 60px 80px; width: 100%;
  display: flex; align-items: flex-end; justify-content: space-between;
}
.hero-title {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(72px, 10vw, 140px);
  line-height: 0.9; color: var(--white); letter-spacing: 0.02em;
  display: flex; flex-direction: column;
}
.hero-line { display: block; overflow: hidden; padding-bottom: 0.08em; }
em { color: var(--gold); font-style: normal; }
.hero-right { text-align: right; max-width: 320px; }
.hero-sub {
  font-size: 0.85rem; letter-spacing: 0.15em; text-transform: uppercase;
  color: rgba(245,243,238,0.55); margin-bottom: 32px; line-height: 1.8;
}
.hero-cta {
  position: relative; overflow: hidden; display: inline-flex; gap: 12px;
  align-items: center; will-change: transform;
  transition: background 0.4s, color 0.4s;
}
.hero-cta .btn-arrow {
  display: inline-block;
  transition: transform 0.4s cubic-bezier(0.2, 1, 0.3, 1);
}
.hero-cta:hover .btn-arrow { transform: translateX(6px); }
.hero-scroll {
  position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%);
  display: flex; flex-direction: column; align-items: center; gap: 12px; z-index: 3;
}
.hero-scroll span {
  font-size: 0.65rem; letter-spacing: 0.3em; text-transform: uppercase;
  color: rgba(245,243,238,0.4);
}
.scroll-line {
  width: 1px; height: 60px;
  background: linear-gradient(to bottom, rgba(16,36,74,0.8), transparent);
  position: relative; overflow: hidden;
}
.scroll-line::after {
  content: '';
  position: absolute; top: -30%; left: 0; right: 0; height: 40%;
  background: linear-gradient(to bottom, transparent, var(--gold), transparent);
  animation: scrollPulse 1.8s cubic-bezier(0.6, 0, 0.4, 1) infinite;
}
@keyframes scrollPulse {
  0% { transform: translateY(0); }
  100% { transform: translateY(250%); }
}
.hero-corner {
  position: absolute; z-index: 3;
  font-size: 0.65rem; letter-spacing: 0.3em;
  text-transform: uppercase; color: rgba(245,243,238,0.35);
}
.hero-corner--tl { top: 110px; left: 60px; }
.hero-corner--tr { top: 110px; right: 60px; }

@media (max-width: 720px) {
  .hero-bg {
    background-position: 56% center;
  }
  .hero-bg::after {
    background:
      linear-gradient(180deg, rgba(10,10,10,0.25) 0%, rgba(10,10,10,0.32) 38%, rgba(10,10,10,0.88) 100%);
  }
  .hero-content {
    flex-direction: column;
    gap: 28px;
    align-items: flex-start;
    padding: 0 20px 74px;
  }
  .hero-title {
    width: 100%;
    font-size: clamp(48px, 15.5vw, 64px);
    line-height: 0.96;
    letter-spacing: 0.01em;
  }
  .hero-right {
    width: 100%;
    max-width: none;
    text-align: left;
  }
  .hero-sub {
    max-width: 30rem;
    margin-bottom: 22px;
    font-size: 0.78rem;
    letter-spacing: 0.11em;
    line-height: 1.7;
  }
  .hero-bg-text {
    font-size: clamp(112px, 36vw, 160px);
    bottom: 0.08em;
  }
  .hero-scroll,
  .hero-corner {
    display: none;
  }
}

@media (max-width: 380px) {
  .hero-title {
    font-size: clamp(42px, 14vw, 52px);
  }
  .hero-sub {
    font-size: 0.73rem;
    letter-spacing: 0.08em;
  }
}
</style>
