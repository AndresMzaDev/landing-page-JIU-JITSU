<script setup lang="ts">
import { onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

onMounted(() => {
  gsap.from('.footer-col', {
    opacity: 0, y: 30, duration: 0.6, stagger: 0.1, ease: 'power2.out',
    scrollTrigger: { trigger: 'footer', start: 'top 90%' }
  })
})
</script>

<template>
  <footer>
    <div class="footer-col">
      <div class="footer-logo">Valente<br>Brothers</div>
      <p class="footer-tagline">Jiu-Jitsu Self-Defense Systems, Inc.<br>North Miami Beach, Florida</p>
    </div>

    <div class="footer-col">
      <h4>Navigation</h4>
      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#philosophy">Evolution With Tradition</a></li>
        <li><a href="#programs">Programs</a></li>
        <li><a href="#history">Our Story</a></li>
        <li><a href="#code753">753 Code</a></li>
        <li><a href="#locations">Location And Place</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h4>Contact</h4>
      <ul>
        <li><a href="tel:+13053542060">(305) 354 2060</a></li>
        <li><a href="mailto:info@valentebrothers.com">info@valentebrothers.com</a></li>
        <li><a href="#">16360 26th Avenue</a></li>
        <li><a href="#">North Miami Beach, FL 33160</a></li>
      </ul>
    </div>

    <div class="footer-bottom">
      <span class="copy">Copyright 2026 © Jiu-Jitsu Self-Defense Systems, Inc. · Valente Brothers is a registered trademark of Jiu-Jitsu Self-Defense Systems, Inc.</span>
      <div class="socials">
        <a href="https://www.facebook.com/ValenteBrothers/" target="_blank" rel="noreferrer">Facebook</a>
        <a href="https://www.instagram.com/valentebrothers/" target="_blank" rel="noreferrer">Instagram</a>
        <a href="https://twitter.com/ValenteBrothers" target="_blank" rel="noreferrer">Twitter / X</a>
        <a href="#" target="_blank" rel="noreferrer">YouTube</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
footer {
  background: var(--black); padding: 60px;
  display: grid; grid-template-columns: 1fr 1fr 1fr;
  gap: 40px; align-items: start;
}
.footer-logo {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1.8rem; letter-spacing: 0.1em; color: var(--white); margin-bottom: 16px;
}
.footer-tagline { font-size: 0.8rem; color: rgba(245,243,238,0.3); line-height: 1.6; }
.footer-col h4 {
  font-size: 0.65rem; letter-spacing: 0.25em; text-transform: uppercase;
  color: var(--gold); margin-bottom: 24px;
}
.footer-col ul { list-style: none; }
.footer-col li { margin-bottom: 12px; }
.footer-col a {
  font-size: 0.85rem; color: rgba(245,243,238,0.4);
  text-decoration: none; transition: color 0.3s;
}
.footer-col a:hover { color: var(--white); }
.footer-bottom {
  grid-column: 1 / -1;
  border-top: 1px solid rgba(245,243,238,0.06);
  padding-top: 24px; margin-top: 16px;
  display: flex; justify-content: space-between; align-items: center;
}
.copy { font-size: 0.7rem; color: rgba(245,243,238,0.2); letter-spacing: 0.1em; }
.socials { display: flex; gap: 32px; }
.socials a {
  font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase;
  color: rgba(245,243,238,0.25); text-decoration: none; transition: color 0.3s;
}
.socials a:hover { color: var(--gold); }

@media (max-width: 900px) {
  footer {
    grid-template-columns: 1fr 1fr;
    padding: 52px 20px;
  }
  .footer-bottom {
    flex-direction: column;
    align-items: flex-start;
    gap: 22px;
  }
  .socials {
    flex-wrap: wrap;
    gap: 14px 22px;
  }
}

@media (max-width: 600px) {
  footer {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 44px 20px;
  }
  .footer-col h4 {
    margin-bottom: 16px;
  }
  .footer-col a,
  .copy {
    overflow-wrap: anywhere;
  }
  .copy,
  .socials a {
    letter-spacing: 0.1em;
    line-height: 1.6;
  }
}
</style>
