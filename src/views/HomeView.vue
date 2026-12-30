<script setup>
import '@fontsource/bowlby-one'
import { onMounted } from 'vue'
import { t } from '../i18n'
import { dev, game, question } from '../content/home'
import { ui } from '../content/shared'
import LandingHalf from '../components/LandingHalf.vue'
import LangToggle from '../components/LangToggle.vue'
import ThemeToggle from '../components/ThemeToggle.vue'

onMounted(() => {
  import('./DevView.vue')
  import('./GameView.vue')
})
</script>

<template>
  <main class="landing split">
    <h1 class="sr-only">Santino Casolati</h1>
    <header v-reveal="'header'" class="landing-bar">
      <p class="halo text-lg leading-tight font-semibold">{{ t(question) }}</p>
      <div class="flex shrink-0 items-center gap-1 rounded-xl bg-ground">
        <LangToggle />
        <ThemeToggle class="grid" />
      </div>
    </header>
    <nav :aria-label="t(ui.profiles)">
      <LandingHalf profile="dev" name="Santino" :content="dev" />
      <LandingHalf profile="game" name="Casolati" :content="game" />
    </nav>
  </main>
</template>

<style>
.landing {
  --gap: clamp(1.25rem, 2.6vw, 2.5rem);
  --name: min(7.4vw, 24vh, 8.5rem);
  position: fixed;
  inset: 0;
  overflow: hidden;
}

.landing-bar {
  position: absolute;
  inset: 0 0 auto;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem clamp(1.25rem, 3vw, 2.5rem);
  pointer-events: none;
}
.landing-bar > div {
  pointer-events: auto;
}

.half {
  isolation: isolate;
  color: var(--ink);
}

.half-body {
  position: absolute;
  display: flex;
  gap: clamp(1rem, 4vh, 2.5rem);
}
.side-dev .half-body {
  right: calc(100% - var(--split) + var(--gap));
  bottom: calc(50% - var(--name) / 2);
  flex-direction: column-reverse;
  align-items: flex-end;
  text-align: right;
}
.side-game .half-body {
  left: calc(var(--split) + var(--gap));
  top: calc(50% - var(--name) / 2);
  flex-direction: column;
  align-items: flex-start;
}
.half-name {
  font-size: var(--name);
  line-height: 1;
  white-space: nowrap;
}
.half-text {
  max-width: 30ch;
  text-wrap: balance;
}
.side-dev .half-text {
  margin-left: auto;
}

.side-dev [data-reveal].half-name {
  --reveal-from: translateX(-30vw);
  --reveal-time: 900ms;
}
.side-game [data-reveal].half-name {
  --reveal-from: translateX(30vw) rotate(8deg);
  --reveal-time: 900ms;
}

.half:focus-visible {
  outline: none;
}
.half:focus-visible .half-enter {
  outline: 2px solid var(--accent-ink);
  outline-offset: 3px;
}

@media (orientation: portrait) {
  .landing {
    --name: min(17vw, 13vh, 9rem);
  }
  .half-body {
    gap: clamp(0.75rem, 2.5vh, 2rem);
  }
  .side-dev .half-body {
    right: auto;
    left: clamp(1.25rem, 5vw, 2.5rem);
    bottom: calc(100% - var(--split) + var(--slant) * 0.3 + 0.25rem);
    align-items: flex-start;
    text-align: left;
  }
  .side-dev .half-text {
    margin-left: 0;
  }
  .side-game .half-body {
    left: auto;
    right: clamp(1.25rem, 5vw, 2.5rem);
    top: calc(var(--split) + var(--slant) * 0.85 + 0.25rem);
    align-items: flex-end;
    text-align: right;
  }
}

@media (max-height: 31rem), (orientation: portrait) and (max-height: 40rem) {
  .half-text {
    display: none;
  }
  .half-enter {
    margin-top: 0.75rem;
  }
}
@media (max-height: 31rem) {
  .landing-bar {
    justify-content: flex-end;
  }
  .landing-bar p {
    display: none;
  }
}
</style>
