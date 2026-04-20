<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import type { Location } from '@/types'
import locationImage from '@/assets/man-3.jpg'
import { splitChars } from '@/composables/useSplitChars'

gsap.registerPlugin(ScrollTrigger)

const section = ref<HTMLElement | null>(null)

const locations: Location[] = [
  { name: 'HEAD-QUARTERS', detail: 'North Miami Beach', tag: 'Main Academy', isHQ: true },
  { name: 'Pembroke Pines', detail: 'Independent affiliate location', tag: 'Affiliate', isHQ: false },
  { name: 'Coral Gables', detail: 'Independent affiliate location', tag: 'Affiliate', isHQ: false }
]

onMounted(() => {
  if (!section.value) return

  const heading = section.value.querySelector<HTMLElement>('[data-split]')
  if (heading) {
    const chars = splitChars(heading)
    gsap.from(chars, {
      yPercent: 110, duration: 0.9, stagger: 0.03, ease: 'power4.out',
      scrollTrigger: { trigger: heading, start: 'top 80%' }
    })
  }

  gsap.from('.loc-fade', {
    opacity: 0, y: 30, duration: 0.8, stagger: 0.08, ease: 'power3.out',
    scrollTrigger: { trigger: section.value, start: 'top 70%' }
  })

  gsap.from('.location-item', {
    opacity: 0, x: -40, duration: 0.7, stagger: 0.12, ease: 'power3.out',
    scrollTrigger: { trigger: '.location-list', start: 'top 80%' }
  })

  gsap.fromTo('.map-placeholder',
    { clipPath: 'inset(0 100% 0 0)' },
    {
      clipPath: 'inset(0 0% 0 0)', duration: 1.4, ease: 'expo.out',
      scrollTrigger: { trigger: '.map-placeholder', start: 'top 80%' }
    }
  )

  gsap.to('.map-img', {
    yPercent: -10, scale: 1.06, ease: 'none',
    scrollTrigger: { trigger: '.map-placeholder', start: 'top bottom', end: 'bottom top', scrub: true }
  })
})
</script>

<template>
  <section id="locations" ref="section">
    <div class="loc-content">
      <div class="section-label loc-fade">Location And Place</div>
      <h2 class="section-title" style="color: var(--white)" data-split>LOCATION AND PLACE</h2>
      <p class="loc-intro loc-fade">
        All three brothers Pedro, Gui and Joaquim Valente teach daily at the headquarters in North Miami Beach. Affiliated locations in Pembroke Pines and Coral Gables are independently owned and operated by world class VB Black Belt Professors.
      </p>
      <div class="location-list">
        <div v-for="loc in locations" :key="loc.name" class="location-item" data-cursor>
          <div class="loc-arrow">↗</div>
          <div class="loc-info">
            <div class="loc-name">{{ loc.name }}</div>
            <div class="loc-detail">{{ loc.detail }}</div>
          </div>
          <span class="loc-tag" :class="{ hq: loc.isHQ }">{{ loc.tag }}</span>
        </div>
      </div>
      <div class="loc-contact loc-fade">
        <a href="tel:+13053542060" data-cursor>(305) 354 2060</a>
        <a href="mailto:info@valentebrothers.com" data-cursor>info@valentebrothers.com</a>
      </div>
    </div>
    <div class="map-placeholder">
      <div class="map-img" :style="{ backgroundImage: `url(${locationImage})` }" />
      <div class="map-tag">HQ · NMB</div>
    </div>
  </section>
</template>

<style scoped>
#locations {
  background: var(--black); padding: var(--section-pad) 60px;
  display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center;
}
.loc-intro {
  color: rgba(245,243,238,0.55);
  font-size: 0.92rem;
  line-height: 1.9;
  max-width: 560px;
  margin-top: 28px;
}
.location-list { margin-top: 48px; }
.location-item {
  padding: 28px 0; border-bottom: 1px solid rgba(245,243,238,0.08);
  display: grid; grid-template-columns: 32px 1fr auto;
  align-items: center; gap: 20px;
  cursor: pointer; position: relative;
  transition: padding 0.4s cubic-bezier(0.2, 1, 0.3, 1);
}
.location-item::after {
  content: ''; position: absolute;
  inset: auto 0 0 0; height: 1px;
  background: var(--gold);
  transform: scaleX(0); transform-origin: right;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.location-item:hover { padding-left: 20px; }
.location-item:hover::after { transform: scaleX(1); transform-origin: left; }
.loc-arrow {
  color: var(--gold); font-size: 1.2rem;
  opacity: 0; transform: translateX(-10px);
  transition: opacity 0.4s, transform 0.5s cubic-bezier(0.2, 1, 0.3, 1);
}
.location-item:hover .loc-arrow { opacity: 1; transform: translateX(0); }
.loc-name {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: 1.2rem; letter-spacing: 0.08em;
  text-transform: uppercase; color: var(--white);
  transition: color 0.4s;
}
.location-item:hover .loc-name { color: var(--gold); }
.loc-detail { font-size: 0.75rem; color: rgba(245,243,238,0.4); margin-top: 4px; }
.loc-tag {
  font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase;
  color: var(--gold); border: 1px solid rgba(16,36,74,0.3); padding: 4px 12px;
  transition: background 0.4s, color 0.4s;
}
.location-item:hover .loc-tag { background: var(--gold); color: var(--black); }
.loc-contact { margin-top: 40px; display: flex; flex-direction: column; gap: 8px; }
.loc-contact a {
  font-size: 0.8rem; letter-spacing: 0.15em;
  color: rgba(245,243,238,0.5); text-decoration: none; transition: color 0.3s;
}
.loc-contact a:hover { color: var(--gold); }
.map-placeholder {
  aspect-ratio: 4/3;
  background-color: #111;
  position: relative; overflow: hidden;
  will-change: clip-path;
}
.map-img {
  position: absolute; inset: -6% 0;
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  will-change: transform;
}
.map-placeholder::after {
  content: '';
  position: absolute;
  inset: 0;
  background:
    linear-gradient(160deg, rgba(10,10,10,0.16), rgba(10,10,10,0.54)),
    linear-gradient(to top, rgba(16,36,74,0.12), rgba(16,36,74,0));
  pointer-events: none;
}
.map-tag {
  position: absolute; bottom: 20px; left: 20px; z-index: 2;
  font-size: 0.7rem; letter-spacing: 0.3em;
  color: var(--gold); text-transform: uppercase;
}

@media (max-width: 960px) {
  #locations { grid-template-columns: 1fr; gap: 48px; padding: var(--section-pad) 20px; }
}
@media (max-width: 600px) {
  .loc-intro {
    font-size: 0.88rem;
    line-height: 1.75;
  }
  .location-list {
    margin-top: 36px;
  }
  .location-item {
    grid-template-columns: 1fr;
    gap: 10px;
    padding: 22px 0;
  }
  .location-item:hover {
    padding-left: 0;
  }
  .loc-arrow {
    display: none;
  }
  .loc-name {
    font-size: 1.05rem;
  }
  .loc-tag {
    justify-self: start;
    letter-spacing: 0.14em;
  }
  .loc-contact a {
    display: inline-block;
    max-width: 100%;
    overflow-wrap: anywhere;
    letter-spacing: 0.08em;
  }
  .map-placeholder {
    aspect-ratio: 4 / 5;
  }
  .map-tag {
    left: 16px;
    bottom: 16px;
    letter-spacing: 0.2em;
  }
}
</style>
