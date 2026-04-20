<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import gsap from 'gsap'
import { useMagnetic } from '@/composables/useMagnetic'
import logoWhite from '@/assets/Valente_Brothers_Logo_Blanco.png'

const navEl = ref<HTMLElement | null>(null)
const ctaEl = ref<HTMLElement | null>(null)
const isMenuOpen = ref(false)
useMagnetic(ctaEl, { strength: 0.3, radius: 100 })

let lastScroll = 0

const navLinks = [
  { href: '#philosophy', label: 'Tradition' },
  { href: '#programs', label: 'Programs' },
  { href: '#history', label: 'Our Story' },
  { href: '#code753', label: '753 Code' },
  { href: '#locations', label: 'Location' }
]

function closeMenu() {
  isMenuOpen.value = false
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function handleScroll() {
  const curr = window.scrollY
  const scrolled = curr > 60
  if (navEl.value) navEl.value.classList.toggle('is-scrolled', scrolled)

  if (isMenuOpen.value) {
    gsap.to(navEl.value, { yPercent: 0, duration: 0.25, ease: 'power3.out' })
    lastScroll = curr
    return
  }

  if (curr > lastScroll && curr > 200) {
    gsap.to(navEl.value, { yPercent: -100, duration: 0.45, ease: 'power3.in' })
  } else {
    gsap.to(navEl.value, { yPercent: 0, duration: 0.45, ease: 'power3.out' })
  }
  lastScroll = curr
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') closeMenu()
}

watch(isMenuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('keydown', handleKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <nav ref="navEl" class="navbar" :class="{ 'menu-open': isMenuOpen }">
    <a href="#" class="nav-logo" data-cursor @click="closeMenu">
      <img :src="logoWhite" alt="Valente Brothers" class="nav-logo__img">
    </a>
    <ul class="nav-links">
      <li v-for="link in navLinks" :key="link.href">
        <a :href="link.href" data-cursor><span>{{ link.label }}</span></a>
      </li>
    </ul>
    <a ref="ctaEl" href="#cta" class="nav-cta" data-cursor>
      <span>Free Class</span>
    </a>
    <button
      class="nav-toggle"
      type="button"
      :aria-expanded="isMenuOpen"
      aria-controls="mobile-menu"
      :aria-label="isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'"
      data-cursor
      @click="toggleMenu"
    >
      <span />
      <span />
    </button>
    <div id="mobile-menu" class="mobile-menu">
      <a
        v-for="link in navLinks"
        :key="`mobile-${link.href}`"
        :href="link.href"
        data-cursor
        @click="closeMenu"
      >
        {{ link.label }}
      </a>
      <a href="#cta" class="mobile-menu__cta" data-cursor @click="closeMenu">Free Class</a>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed; top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex; align-items: center; justify-content: space-between;
  padding: 24px clamp(20px, 5vw, 60px);
  transition: padding 0.4s, background 0.4s, backdrop-filter 0.4s, border-color 0.4s;
  border-bottom: 1px solid transparent;
}
.navbar.is-scrolled {
  padding: 16px clamp(20px, 5vw, 60px);
  background: rgba(10, 10, 10, 0.65);
  backdrop-filter: blur(14px) saturate(1.2);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  border-bottom-color: rgba(245,243,238,0.06);
}
.navbar:not(.is-scrolled) { mix-blend-mode: difference; }
.nav-logo {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  text-decoration: none;
  line-height: 0;
}
.nav-logo__img {
  display: block;
  width: auto;
  height: 42px;
  object-fit: contain;
}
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
.nav-toggle,
.mobile-menu {
  display: none;
}

@media (max-width: 900px) {
  .navbar {
    padding: 16px 20px;
    background: rgba(10, 10, 10, 0.62);
    backdrop-filter: blur(12px) saturate(1.2);
    -webkit-backdrop-filter: blur(12px) saturate(1.2);
    border-bottom-color: rgba(245,243,238,0.08);
    mix-blend-mode: normal;
  }
  .navbar.is-scrolled { padding: 14px 20px; }
  .navbar:not(.is-scrolled) { mix-blend-mode: normal; }
  .nav-logo {
    max-width: calc(100vw - 92px);
  }
  .nav-logo__img {
    max-width: 210px;
    height: 36px;
  }
  .nav-links,
  .nav-cta {
    display: none;
  }
  .nav-toggle {
    width: 44px;
    height: 44px;
    border: 1px solid rgba(245,243,238,0.26);
    background: rgba(245,243,238,0.04);
    color: var(--white);
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7px;
    padding: 0;
    flex: 0 0 auto;
  }
  .nav-toggle span {
    width: 18px;
    height: 1px;
    background: currentColor;
    transform-origin: center;
    transition: transform 0.35s var(--ease-out-quart), opacity 0.35s;
  }
  .navbar.menu-open .nav-toggle span:first-child {
    transform: translateY(4px) rotate(45deg);
  }
  .navbar.menu-open .nav-toggle span:last-child {
    transform: translateY(-4px) rotate(-45deg);
  }
  .mobile-menu {
    position: absolute;
    top: calc(100% + 1px);
    left: 0;
    right: 0;
    display: grid;
    gap: 2px;
    padding: 12px 20px 24px;
    background: rgba(10, 10, 10, 0.94);
    border-bottom: 1px solid rgba(245,243,238,0.08);
    box-shadow: 0 24px 80px rgba(0,0,0,0.34);
    opacity: 0;
    pointer-events: none;
    transform: translateY(-12px);
    transition: opacity 0.3s, transform 0.3s;
    max-height: calc(100dvh - 74px);
    overflow-y: auto;
  }
  .navbar.menu-open .mobile-menu {
    opacity: 1;
    pointer-events: auto;
    transform: translateY(0);
  }
  .mobile-menu a {
    color: var(--white);
    text-decoration: none;
    font-family: 'Bebas Neue', sans-serif;
    font-size: clamp(2.1rem, 12vw, 4.2rem);
    line-height: 0.95;
    letter-spacing: 0.04em;
    padding: 14px 0;
    border-bottom: 1px solid rgba(245,243,238,0.08);
  }
  .mobile-menu__cta {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    min-height: 52px;
    margin-top: 12px;
    background: var(--gold);
    font-family: 'Barlow', sans-serif !important;
    font-size: 0.75rem !important;
    line-height: 1.2 !important;
    letter-spacing: 0.2em !important;
    text-transform: uppercase;
    border-bottom: 0 !important;
  }
}
</style>
