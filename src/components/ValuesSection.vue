<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import chilImage from '@/assets/man-chil.png'

gsap.registerPlugin(ScrollTrigger)

const section = ref<HTMLElement | null>(null)
const textTrack = ref<HTMLElement | null>(null)
const photo = ref<HTMLElement | null>(null)

const words = [
  'DISCIPLINE', 'HONOR', 'FRIENDSHIP', 'POSTURE',
  'COURAGE', 'LOYALTY', 'RESPECT', 'TRADITION',
  'WISDOM', 'DISCIPLINE', 'HONOR', 'FRIENDSHIP',
  'POSTURE', 'COURAGE', 'LOYALTY', 'RESPECT',
]

onMounted(() => {
  if (!section.value || !textTrack.value) return

  /* text column scrolls up while section is in view */
  gsap.fromTo(textTrack.value,
    { yPercent: 0 },
    {
      yPercent: -55,
      ease: 'none',
      scrollTrigger: {
        trigger: section.value,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.8,
      }
    }
  )

  /* photo subtle counter-parallax — moves slightly slower, sells depth */
  gsap.fromTo(photo.value,
    { yPercent: 4 },
    {
      yPercent: -4,
      ease: 'none',
      scrollTrigger: {
        trigger: section.value,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1,
      }
    }
  )

  /* section fade-in on enter */
  gsap.from('.values-label', {
    opacity: 0, y: 24, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: section.value, start: 'top 80%' }
  })
})
</script>

<template>
  <section id="values" ref="section">
    <!-- scrolling word column — behind photo -->
    <div ref="textTrack" class="values-text-track" aria-hidden="true">
      <span v-for="(word, i) in words" :key="i" class="values-word">
        {{ word }}
      </span>
    </div>

    <!-- photo sits on top of text -->
    <div ref="photo" class="values-photo-wrap">
      <img :src="chilImage" alt="Valente Brothers instructor and student" class="values-photo" />
      <div class="values-photo-fade" />
    </div>

    <!-- label overlay -->
    <div class="values-label">
      <span class="section-label">753 Code · Values</span>
      <p class="values-tagline">The path of jūjutsu<br>shapes the whole person.</p>
    </div>
  </section>
</template>

<style scoped>
#values {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  overflow: hidden;
  background: #444444;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ------- word column ------- */
.values-text-track {
  position: absolute;
  inset: auto 0;
  top: -20%;        /* start with some text already visible at top */
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding-left: 0;
  will-change: transform;
  z-index: 1;
  pointer-events: none;
}

.values-word {
  display: block;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(80px, 16vw, 220px);
  line-height: 0.88;
  letter-spacing: -0.01em;
  color: rgba(245,243,238,0.13);
  white-space: nowrap;
  padding-left: 3vw;
  /* alternate indent for visual rhythm */
}

.values-word:nth-child(odd)  { padding-left: 3vw; }
.values-word:nth-child(even) { padding-left: 10vw; color: rgba(245,243,238,0.09); }

/* ------- photo ------- */
.values-photo-wrap {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  will-change: transform;
}

.values-photo {
  height: 100%;
  width: auto;
  max-width: 72vw;
  object-fit: cover;
  object-position: center top;
  display: block;

  /* mask: fade top + bottom into section bg */
  -webkit-mask-image:
    linear-gradient(
      to bottom,
      transparent 0%,
      black 12%,
      black 82%,
      transparent 100%
    );
  mask-image:
    linear-gradient(
      to bottom,
      transparent 0%,
      black 12%,
      black 82%,
      transparent 100%
    );
}

.values-photo-fade {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 90% 70% at center, transparent 40%, #1e1e1e 100%);
  pointer-events: none;
}

/* ------- label overlay ------- */
.values-label {
  position: absolute;
  bottom: 60px;
  left: 60px;
  z-index: 4;
  pointer-events: none;
}

.values-label .section-label {
  margin-bottom: 12px;
}

.values-tagline {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(26px, 3.5vw, 46px);
  line-height: 1.05;
  color: var(--white);
  letter-spacing: 0.04em;
}

@media (max-width: 720px) {
  .values-photo {
    width: 100vw;
    max-width: 100vw;
    height: 100%;
    object-fit: cover;
  }
  .values-label {
    left: 20px; bottom: 40px;
    right: 20px;
  }
  .values-word {
    font-size: clamp(64px, 22vw, 120px);
  }
  .values-tagline {
    font-size: clamp(26px, 10vw, 40px);
  }
}
@media (max-width: 420px) {
  .values-label .section-label {
    letter-spacing: 0.16em;
  }
}
</style>
