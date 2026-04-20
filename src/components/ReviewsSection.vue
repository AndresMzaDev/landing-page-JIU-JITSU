<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import type { Review } from '@/types'
import { splitChars } from '@/composables/useSplitChars'

gsap.registerPlugin(ScrollTrigger)

const section = ref<HTMLElement | null>(null)
const track = ref<HTMLElement | null>(null)

const reviews: Review[] = [
  {
    author: 'Andrew Grigoriev',
    source: 'Google Reviews · Trustindex',
    text: 'Amazing service, amazing staff, amazing prices, you will not find anything better. Thank you.'
  },
  {
    author: 'UNDISPUTED BOXING CHAMPIONSHIP',
    source: 'Google Reviews · Trustindex',
    text: 'Valente Brothers is one of the best jiu-jitsu schools in the world. Their facility is amazing and the coaches are first class.'
  },
  {
    author: 'Great Academy Reviewer',
    source: 'Google Reviews · Trustindex',
    text: 'Great academy. Their facility is truly beautiful and first class in every aspect. Everyone there is very nice and accommodating.'
  },
  {
    author: 'breadshticks',
    source: 'Google Reviews · Trustindex',
    text: 'I have been attending this facility since I was six years old and my experience has been nothing short of amazing. The staff has been like family to me.'
  },
  {
    author: 'Daniel Fernandez',
    source: 'Google Reviews · Trustindex',
    text: 'I have been privileged to be a part of Valente Brothers Jujutsu for 11 years. The culture of this school reaches past the facility through its strong community and philosophy.'
  }
]

const reviewThemes = ['Facilities', 'Staff', 'Philosophy', 'Community']

let isDragging = false
let startX = 0
let scrollLeft = 0

function onMouseDown(e: MouseEvent) {
  if (!track.value) return
  isDragging = true
  startX = e.pageX - track.value.offsetLeft
  scrollLeft = track.value.scrollLeft
  track.value.style.cursor = 'grabbing'
}
function onMouseUp() {
  isDragging = false
  if (track.value) track.value.style.cursor = 'grab'
}
function onMouseMove(e: MouseEvent) {
  if (!isDragging || !track.value) return
  e.preventDefault()
  const x = e.pageX - track.value.offsetLeft
  track.value.scrollLeft = scrollLeft - (x - startX) * 1.5
}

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

  gsap.from('.review-card', {
    opacity: 0, y: 60, rotate: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out',
    scrollTrigger: { trigger: section.value, start: 'top 75%' }
  })

  gsap.to('.reviews-ghost', {
    xPercent: -10, ease: 'none',
    scrollTrigger: { trigger: section.value, start: 'top bottom', end: 'bottom top', scrub: 1 }
  })

  document.addEventListener('mouseup', onMouseUp)
})

onUnmounted(() => {
  document.removeEventListener('mouseup', onMouseUp)
})
</script>

<template>
  <section id="reviews" ref="section">
    <div class="reviews-ghost">GOOGLE REVIEWS</div>

    <div class="reviews-shell">
      <div class="reviews-panel">
        <div class="reviews-header">
          <div class="section-label">Google Reviews</div>
          <h2 class="section-title" data-split>GOOGLE REVIEWS</h2>
        </div>

        <p class="reviews-intro">
          Verified feedback centered on the academy experience: first-class facilities,
          close attention from staff, strong instruction, and a family-like culture.
        </p>

        <div class="reviews-score">
          <div class="reviews-score__stars">★★★★★</div>
          <div class="reviews-score__copy">
            <strong>Verified Google feedback</strong>
            <span>Drag across the cards to explore the selected reviews.</span>
          </div>
        </div>

        <div class="reviews-themes">
          <span v-for="theme in reviewThemes" :key="theme" class="reviews-theme">
            {{ theme }}
          </span>
        </div>
      </div>

      <div class="reviews-stage">
        <div class="reviews-stage__line" />
        <div class="reviews-stage__hint">Scroll or drag</div>

        <div
          class="reviews-track"
          ref="track"
          @mousedown="onMouseDown"
          @mousemove="onMouseMove"
          @mouseleave="onMouseUp"
        >
          <article
            v-for="(r, i) in reviews"
            :key="r.author"
            :class="['review-card', { 'review-card--featured': i === 0 }]"
            data-cursor
          >
            <div class="review-card__top">
              <div class="review-index">0{{ i + 1 }}</div>
              <div class="review-badge">Trustindex</div>
            </div>

            <div class="stars">★★★★★</div>
            <p class="review-text">“{{ r.text }}”</p>

            <div class="review-meta">
              <div class="review-author">{{ r.author }}</div>
              <div class="review-source">{{ r.source }}</div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
#reviews {
  position: relative;
  padding: var(--section-pad) 0 var(--section-pad) 60px;
  overflow-x: hidden;
  overflow-y: visible;
  background:
    radial-gradient(circle at top left, rgba(16,36,74,0.08), transparent 28%),
    linear-gradient(to bottom, rgba(16,36,74,0.03), transparent 20%);
}

.reviews-ghost {
  position: absolute; top: 18px; right: -4%;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(96px, 15vw, 220px);
  color: rgba(16,36,74,0.06);
  pointer-events: none; white-space: nowrap;
  will-change: transform;
}

.reviews-shell {
  position: relative;
  z-index: 2;
  display: grid;
  grid-template-columns: minmax(280px, 360px) minmax(0, 1fr);
  gap: 44px;
  align-items: start;
}

.reviews-panel {
  padding: 36px 34px;
  border: 1px solid rgba(10,10,10,0.08);
  background:
    linear-gradient(180deg, rgba(16,36,74,0.08), rgba(16,36,74,0.02) 46%, transparent),
    var(--white);
  box-shadow: 0 20px 60px rgba(10,10,10,0.06);
}

.reviews-header {
  margin-bottom: 28px;
}

.reviews-intro {
  font-size: 0.94rem;
  line-height: 1.9;
  color: rgba(10,10,10,0.68);
}

.reviews-score {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid rgba(10,10,10,0.08);
  display: grid;
  gap: 12px;
}

.reviews-score__stars {
  font-size: 1rem;
  letter-spacing: 0.28em;
  color: var(--gold-bright);
}

.reviews-score__copy {
  display: grid;
  gap: 8px;
}

.reviews-score__copy strong {
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.reviews-score__copy span {
  font-size: 0.82rem;
  line-height: 1.7;
  color: var(--gray);
}

.reviews-themes {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}

.reviews-theme {
  display: inline-flex;
  align-items: center;
  min-height: 34px;
  padding: 0 14px;
  border: 1px solid rgba(10,10,10,0.08);
  border-radius: 999px;
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: rgba(10,10,10,0.72);
}

.reviews-stage {
  position: relative;
  min-width: 0;
  padding-top: 64px;
  padding-bottom: 20px;
}

.reviews-stage__line {
  position: absolute;
  top: 38px;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(to right, rgba(16,36,74,0.6), rgba(10,10,10,0.08));
}

.reviews-stage__hint {
  position: absolute;
  top: 0;
  right: 24px;
  font-size: 0.68rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: rgba(10,10,10,0.38);
}

.reviews-track {
  display: flex;
  gap: 24px;
  overflow-x: auto;
  width: max-content;
  max-width: 100%;
  cursor: grab;
  user-select: none;
  padding: 8px 24px 22px 0;
  position: relative;
  z-index: 2;
  scroll-snap-type: x proximity;
}

.reviews-track::-webkit-scrollbar { display: none; }

.review-card {
  width: 340px;
  min-height: 360px;
  flex-shrink: 0;
  padding: 34px 34px 30px;
  border: 1px solid rgba(10,10,10,0.08);
  position: relative;
  overflow: hidden;
  background: var(--white);
  scroll-snap-align: start;
  display: flex;
  flex-direction: column;
  transition: border-color 0.4s, transform 0.5s cubic-bezier(0.2, 1, 0.3, 1), box-shadow 0.4s;
  will-change: transform;
  box-shadow: 0 18px 46px rgba(10,10,10,0.04);
}

.review-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle at top right, rgba(16,36,74,0.14), transparent 38%),
    linear-gradient(160deg, rgba(16,36,74,0.03), transparent 60%);
  opacity: 0;
  transition: opacity 0.5s;
}

.review-card:hover {
  border-color: var(--gold);
  transform: translateY(-6px);
  box-shadow: 0 24px 60px rgba(10,10,10,0.09);
}

.review-card:hover::before { opacity: 1; }

.review-card--featured {
  width: 420px;
  min-height: 400px;
}

.review-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 26px;
  position: relative;
  z-index: 1;
}

.review-index {
  font-family: 'Bebas Neue', sans-serif;
  font-size: 1rem;
  letter-spacing: 0.18em;
  color: var(--gold);
}

.review-badge {
  display: inline-flex;
  align-items: center;
  min-height: 30px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(10,10,10,0.04);
  font-size: 0.68rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: rgba(10,10,10,0.58);
}

.stars {
  color: var(--gold-bright);
  font-size: 0.82rem;
  letter-spacing: 0.24em;
  margin-bottom: 22px;
  position: relative;
  z-index: 1;
}

.review-text {
  font-size: 1rem;
  line-height: 1.9;
  color: rgba(10,10,10,0.78);
  margin-bottom: 34px;
  font-style: italic;
  position: relative; z-index: 1;
  flex: 1;
}

.review-author {
  font-size: 0.76rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--black);
  font-weight: 600;
}

.review-source {
  font-size: 0.68rem;
  color: var(--gray);
  margin-top: 6px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

@media (max-width: 1080px) {
  .reviews-shell {
    grid-template-columns: 1fr;
    gap: 32px;
  }

  .reviews-stage {
    padding-top: 52px;
  }
}

@media (max-width: 640px) {
  #reviews {
    padding-inline: 0;
    padding-left: 20px;
  }

  .reviews-ghost {
    top: 32px;
    font-size: 72px;
  }

  .reviews-panel {
    margin-right: 20px;
    padding: 28px 24px;
  }

  .reviews-score__stars,
  .stars {
    letter-spacing: 0.16em;
  }

  .reviews-theme,
  .review-badge,
  .review-author,
  .review-source {
    letter-spacing: 0.12em;
  }

  .reviews-stage__hint {
    right: 20px;
  }

  .reviews-track {
    gap: 16px;
    padding-right: 20px;
    scroll-snap-type: x mandatory;
  }

  .review-card,
  .review-card--featured {
    width: 84vw;
    min-height: 320px;
    padding: 28px 24px;
  }

  .review-card__top {
    align-items: flex-start;
  }

  .review-text {
    font-size: 0.92rem;
    line-height: 1.75;
  }
}
</style>
