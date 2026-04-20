<script setup lang="ts">
import { ref, onMounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useCounter } from '@/composables/useCounter'
import { splitChars } from '@/composables/useSplitChars'
import philosophyImage from '@/assets/man-1.png'

gsap.registerPlugin(ScrollTrigger)

const section    = ref<HTMLElement | null>(null)
const imageInner = ref<HTMLElement | null>(null)
const { value: yearsValue, start: startCounter } = useCounter(65, 2.4)

onMounted(() => {
  if (!section.value) return

  /* --- title char reveal --- */
  section.value.querySelectorAll<HTMLElement>('[data-split]').forEach(h => {
    const chars = splitChars(h)
    gsap.from(chars, {
      yPercent: 115, rotate: 7, duration: 1, stagger: 0.022, ease: 'power4.out',
      scrollTrigger: { trigger: h, start: 'top 82%' }
    })
  })

  /* --- staggered fades --- */
  gsap.from('.phil-fade', {
    opacity: 0, y: 28, duration: 0.8, stagger: 0.1, ease: 'power2.out',
    scrollTrigger: { trigger: section.value, start: 'top 68%' }
  })

  /* --- image column wipes in from right --- */
  gsap.fromTo('.phil-img-col',
    { clipPath: 'inset(0 100% 0 0)' },
    {
      clipPath: 'inset(0 0% 0 0)', duration: 1.5, ease: 'expo.out',
      scrollTrigger: { trigger: '.phil-img-col', start: 'top 85%' }
    }
  )

  /* --- parallax: image slides up inside column --- */
  gsap.fromTo(imageInner.value,
    { yPercent: 8 },
    {
      yPercent: -14, ease: 'none',
      scrollTrigger: {
        trigger: section.value,
        start: 'top bottom', end: 'bottom top', scrub: 0.7
      }
    }
  )

  /* --- stats count-up --- */
  ScrollTrigger.create({
    trigger: '.phil-stats', start: 'top 82%',
    onEnter: startCounter, once: true
  })

  /* --- quote line draw --- */
  gsap.fromTo('.quote-line',
    { scaleX: 0 },
    {
      scaleX: 1, duration: 1.2, ease: 'expo.out', transformOrigin: 'left',
      scrollTrigger: { trigger: '.phil-quote', start: 'top 80%' }
    }
  )

  /* --- kanji slow drift --- */
  gsap.to('.kanji', {
    yPercent: -30, ease: 'none',
    scrollTrigger: { trigger: section.value, start: 'top bottom', end: 'bottom top', scrub: 1.2 }
  })
})
</script>

<template>
  <section id="philosophy" ref="section">

    <!-- ── left content column ── -->
    <div class="phil-content">

      <div class="section-label phil-fade">Evolution With Tradition</div>

      <h2 class="phil-title">
        <span class="phil-line" data-split>EVOLUTION</span>
        <span class="phil-line phil-line--accent" data-split>WITH</span>
        <span class="phil-line" data-split>TRADITION</span>
      </h2>

      <!-- pull-quote -->
      <blockquote class="phil-quote phil-fade">
        <span class="quote-line" />
        <p>"The practice of jūjutsu builds not just a fighter,<br>but a complete human being."</p>
      </blockquote>

      <p class="phil-text phil-fade">
        The Valente Brothers' mission is to raise the physical confidence and overall
        wellness of students of all ages by teaching a complete and efficient self-defense
        skill set within a safe, clean, positive and respectful environment.
      </p>

      <!-- stats row -->
      <div class="phil-stats phil-fade">
        <div class="stat">
          <span class="stat-num">{{ yearsValue }}</span>
          <span class="stat-label">Years</span>
        </div>
        <span class="stat-divider" />
        <div class="stat">
          <span class="stat-num">3</span>
          <span class="stat-label">Generations</span>
        </div>
        <span class="stat-divider" />
        <div class="stat">
          <span class="stat-num">1</span>
          <span class="stat-label">Lineage</span>
        </div>
      </div>

      <a href="#history" class="btn-outline phil-fade" data-cursor>Explore Our Story</a>
    </div>

    <!-- ── right image column ── -->
    <div class="phil-img-col">
      <div ref="imageInner" class="phil-img-inner"
           :style="{ backgroundImage: `url(${philosophyImage})` }" />

      <!-- left-edge fade to blend with section bg -->
      <div class="phil-img-fade" />

      <!-- floating kanji -->
      <div class="kanji">柔術</div>

      <!-- corner label -->
      <div class="img-label">
        <span>NORTH MIAMI BEACH</span>
        <span>HEADQUARTERS</span>
      </div>
    </div>

  </section>
</template>

<style scoped>
/* ── section shell ── */
#philosophy {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
  background: var(--black);
  overflow: hidden;
  position: relative;
}

/* ── left content ── */
.phil-content {
  padding: clamp(80px, 10vw, 140px) 60px;
  display: flex; flex-direction: column;
  justify-content: center;
  position: relative; z-index: 2;
}

.phil-title {
  margin: 24px 0 40px;
  display: flex; flex-direction: column;
}

.phil-line {
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(52px, 7vw, 100px);
  line-height: 0.92; letter-spacing: 0.02em;
  color: var(--white);
  display: block; overflow: hidden;
  padding-bottom: 0.06em;
}

.phil-line--accent { color: var(--gold); }

/* pull-quote */
.phil-quote {
  display: flex; align-items: flex-start; gap: 20px;
  margin-bottom: 32px;
}
.quote-line {
  display: block; flex-shrink: 0;
  width: 3px; align-self: stretch;
  background: var(--gold);
  transform-origin: left;
}
.phil-quote p {
  font-size: 0.95rem; line-height: 1.85;
  color: rgba(245,243,238,0.55);
  font-style: italic;
}

.phil-text {
  font-size: 0.95rem; line-height: 1.9;
  color: rgba(245,243,238,0.45);
  margin-bottom: 48px; max-width: 480px;
}

/* stats */
.phil-stats {
  display: flex; align-items: center; gap: 28px;
  margin-bottom: 48px;
}
.stat { display: flex; flex-direction: column; gap: 4px; }
.stat-num {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 2.6rem; color: var(--white); line-height: 1;
}
.stat-label {
  font-size: 0.62rem; letter-spacing: 0.28em;
  text-transform: uppercase; color: rgba(245,243,238,0.35);
}
.stat-divider {
  width: 1px; height: 44px;
  background: rgba(245,243,238,0.12); flex-shrink: 0;
}

/* ── right image column ── */
.phil-img-col {
  position: relative;
  overflow: hidden;
  will-change: clip-path;
}

/* image extends beyond column height for parallax travel */
.phil-img-inner {
  position: absolute;
  inset: -20% 0;
  background-position: center top;
  background-repeat: no-repeat;
  background-size: cover;
  will-change: transform;
  filter: grayscale(20%) contrast(1.06);
}

/* left-edge gradient — blends image into black section bg */
.phil-img-fade {
  position: absolute; inset: 0;
  background:
    linear-gradient(to right, var(--black) 0%, rgba(10,10,10,0.3) 22%, transparent 50%),
    linear-gradient(to top,   var(--black) 0%, transparent 18%),
    linear-gradient(to bottom, var(--black) 0%, transparent 12%);
  pointer-events: none; z-index: 2;
}

/* kanji watermark */
.kanji {
  position: absolute; bottom: 4%; left: 6%;
  font-family: serif; font-size: clamp(120px, 18vw, 240px);
  color: rgba(16,36,74,0.1);
  line-height: 1; pointer-events: none;
  will-change: transform; z-index: 3;
}

/* corner label */
.img-label {
  position: absolute; bottom: 32px; right: 28px; z-index: 4;
  text-align: right;
  display: flex; flex-direction: column; gap: 3px;
}
.img-label span {
  font-size: 0.58rem; letter-spacing: 0.3em;
  text-transform: uppercase; color: rgba(245,243,238,0.35);
  display: block;
}

@media (max-width: 960px) {
  #philosophy { grid-template-columns: 1fr; min-height: auto; }
  .phil-content { padding: var(--section-pad) 20px; }
  .phil-img-col {
    height: min(78vw, 420px);
    min-height: 260px;
  }
  .phil-img-fade {
    background:
      linear-gradient(to top, var(--black) 0%, transparent 25%),
      linear-gradient(to bottom, var(--black) 0%, transparent 15%);
  }
  .kanji { font-size: 22vw; }
  .phil-stats { gap: 20px; }
}
@media (max-width: 520px) {
  .phil-title {
    margin-bottom: 30px;
  }
  .phil-line {
    font-size: clamp(44px, 15vw, 58px);
  }
  .phil-quote {
    gap: 14px;
  }
  .phil-quote p,
  .phil-text {
    font-size: 0.88rem;
    line-height: 1.75;
  }
  .phil-stats {
    justify-content: space-between;
    gap: 10px;
    margin-bottom: 40px;
  }
  .stat-num {
    font-size: 2.2rem;
  }
  .stat-label {
    font-size: 0.56rem;
    letter-spacing: 0.18em;
  }
  .stat-divider {
    height: 38px;
  }
  .img-label {
    right: 20px;
    bottom: 20px;
  }
  .img-label span {
    letter-spacing: 0.2em;
  }
}
</style>
