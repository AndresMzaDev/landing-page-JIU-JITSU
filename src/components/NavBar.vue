<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import gsap from 'gsap'
import { useMagnetic } from '@/composables/useMagnetic'

const navEl = ref<HTMLElement | null>(null)
const ctaEl = ref<HTMLElement | null>(null)
useMagnetic(ctaEl, { strength: 0.3, radius: 100 })

let lastScroll = 0

function handleScroll() {
  const curr = window.scrollY
  const scrolled = curr > 60
  if (navEl.value) navEl.value.classList.toggle('is-scrolled', scrolled)

  if (curr > lastScroll && curr > 200) {
    gsap.to(navEl.value, { yPercent: -100, duration: 0.45, ease: 'power3.in' })
  } else {
    gsap.to(navEl.value, { yPercent: 0, duration: 0.45, ease: 'power3.out' })
  }
  lastScroll = curr
}

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<template>
  <nav ref="navEl" class="navbar">
    <a href="#" class="nav-logo" data-cursor>
      <span class="logo-v">V</span><span class="logo-rest">alente Brothers</span>
    </a>
    <ul class="nav-links">
      <li><a href="#philosophy" data-cursor><span>Tradition</span></a></li>
      <li><a href="#programs" data-cursor><span>Programs</span></a></li>
      <li><a href="#history" data-cursor><span>Our Story</span></a></li>
      <li><a href="#code753" data-cursor><span>753 Code</span></a></li>
      <li><a href="#locations" data-cursor><span>Location</span></a></li>
    </ul>
    <a ref="ctaEl" href="#cta" class="nav-cta" data-cursor>
      <span>Free Class</span>
    </a>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed; top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 24px 60px;
  transition: padding 0.4s, background 0.4s, backdrop-filter 0.4s, border-color 0.4s;
  border-bottom: 1px solid transparent;
}
.navbar.is-scrolled {
  padding: 16px 60px;
  background: rgba(10, 10, 10, 0.65);
  backdrop-filter: blur(14px) saturate(1.2);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  border-bottom-color: rgba(245,243,238,0.06);
}
.navbar:not(.is-scrolled) { mix-blend-mode: difference; }
.nav-logo {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.4rem; letter-spacing: 0.15em;
  color: var(--white); text-decoration: none;
  display: inline-flex; align-items: baseline;
}
.logo-v { color: var(--gold); }
.nav-links {
  display: flex; gap: 40px; list-style: none;
}
.nav-links a {
  position: relative;
  font-size: 0.72rem; letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--white); text-decoration: none;
  display: inline-block; overflow: hidden; line-height: 1.4;
}
.nav-links a span {
  display: inline-block;
  transition: transform 0.5s cubic-bezier(0.7, 0, 0.2, 1);
}
.nav-links a::before {
  content: attr(data-hover, '');
  position: absolute; inset: 100% 0 auto 0;
  color: var(--gold);
  transition: transform 0.5s cubic-bezier(0.7, 0, 0.2, 1);
}
.nav-links a::after {
  content: ''; position: absolute;
  bottom: -4px; left: 0; right: 0; height: 1px;
  background: var(--gold); transform: scaleX(0); transform-origin: right;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}
.nav-links a:hover::after { transform: scaleX(1); transform-origin: left; }
.nav-links a:hover span { transform: translateY(-2px); color: var(--gold); }
.nav-cta {
  position: relative;
  font-size: 0.72rem; letter-spacing: 0.22em; text-transform: uppercase;
  color: var(--white); border: 1px solid rgba(245,243,238,0.35);
  padding: 10px 22px; text-decoration: none;
  overflow: hidden; will-change: transform;
  transition: color 0.4s, border-color 0.4s;
}
.nav-cta::before {
  content: ''; position: absolute; inset: 0;
  background: var(--gold);
  transform: translateY(100%);
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 0;
}
.nav-cta:hover { color: var(--black); border-color: var(--gold); }
.nav-cta:hover::before { transform: translateY(0); }
.nav-cta span { position: relative; z-index: 1; }

@media (max-width: 900px) {
  .navbar { padding: 20px 20px; }
  .navbar.is-scrolled { padding: 14px 20px; }
  .nav-links { display: none; }
}
</style>
