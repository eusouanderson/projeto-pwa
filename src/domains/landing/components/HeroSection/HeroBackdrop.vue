<script setup lang="ts">
/**
 * Decorative, purely presentational hero visualization:
 * grid → ambient orbs → orbital "neural" rings. Depth is driven by
 * --parallax-x / --parallax-y written by usePointerParallax on the parent.
 */
const ORBITS = [
  { radius: 120, nodes: 3, duration: 40, reverse: false },
  { radius: 190, nodes: 4, duration: 64, reverse: true },
  { radius: 260, nodes: 5, duration: 90, reverse: false },
] as const

function nodePosition(index: number, total: number, radius: number) {
  const angle = (index / total) * Math.PI * 2
  return { x: 300 + Math.cos(angle) * radius, y: 300 + Math.sin(angle) * radius }
}
</script>

<template>
  <div class="backdrop" aria-hidden="true">
    <div class="backdrop__grid" />
    <div class="backdrop__orb backdrop__orb--primary" />
    <div class="backdrop__orb backdrop__orb--secondary" />

    <svg class="backdrop__orbits" viewBox="0 0 600 600" fill="none">
      <defs>
        <radialGradient id="core-glow">
          <stop offset="0" stop-color="#8c8fff" stop-opacity="0.9" />
          <stop offset="1" stop-color="#8c8fff" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle cx="300" cy="300" r="70" fill="url(#core-glow)" class="backdrop__core" />
      <circle cx="300" cy="300" r="6" fill="#f4f4f1" />
      <g
        v-for="(orbit, orbitIndex) in ORBITS"
        :key="orbit.radius"
        class="backdrop__orbit"
        :class="{ 'backdrop__orbit--reverse': orbit.reverse }"
        :style="{ '--orbit-duration': `${orbit.duration}s` }"
      >
        <circle
          cx="300"
          cy="300"
          :r="orbit.radius"
          stroke="rgb(255 255 255 / 0.12)"
          stroke-dasharray="2 6"
        />
        <template v-for="n in orbit.nodes" :key="n">
          <line
            x1="300"
            y1="300"
            :x2="nodePosition(n, orbit.nodes, orbit.radius).x"
            :y2="nodePosition(n, orbit.nodes, orbit.radius).y"
            stroke="rgb(140 143 255 / 0.12)"
          />
          <circle
            :cx="nodePosition(n, orbit.nodes, orbit.radius).x"
            :cy="nodePosition(n, orbit.nodes, orbit.radius).y"
            :r="3 + ((n + orbitIndex) % 3)"
            class="backdrop__node"
            :style="{ animationDelay: `${(n + orbitIndex) * 0.7}s` }"
          />
        </template>
      </g>
    </svg>

    <div class="backdrop__vignette" />
  </div>
</template>

<style scoped>
.backdrop {
  position: absolute;
  inset: 0;
  z-index: var(--z-backdrop);
  overflow: hidden;
  pointer-events: none;
}

.backdrop__grid {
  position: absolute;
  inset: -10%;
  background-image:
    linear-gradient(var(--color-border-subtle) 1px, transparent 1px),
    linear-gradient(90deg, var(--color-border-subtle) 1px, transparent 1px);
  background-size: 4.5rem 4.5rem;
  mask-image: radial-gradient(60% 55% at 60% 40%, #000 20%, transparent 75%);
  transform: translate3d(
    calc(var(--parallax-x, 0) * -6px),
    calc(var(--parallax-y, 0) * -6px + var(--scroll-progress, 0) * 60px),
    0
  );
}

.backdrop__orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  animation: drift 18s var(--ease-in-out) infinite alternate;
}

.backdrop__orb--primary {
  top: -12%;
  right: -8%;
  width: min(60vw, 46rem);
  aspect-ratio: 1;
  background: radial-gradient(circle, rgb(109 124 255 / 0.5), transparent 68%);
  transform: translate3d(
    calc(var(--parallax-x, 0) * -22px),
    calc(var(--parallax-y, 0) * -22px),
    0
  );
}

.backdrop__orb--secondary {
  bottom: -20%;
  left: -12%;
  width: min(55vw, 40rem);
  aspect-ratio: 1;
  background: radial-gradient(circle, rgb(168 120 255 / 0.32), transparent 68%);
  animation-duration: 24s;
  animation-direction: alternate-reverse;
  transform: translate3d(calc(var(--parallax-x, 0) * 16px), calc(var(--parallax-y, 0) * 16px), 0);
}

.backdrop__orbits {
  position: absolute;
  top: 50%;
  right: -30%;
  width: min(150vw, 56rem);
  opacity: 0.55;
  transform: translate3d(
      calc(var(--parallax-x, 0) * 14px),
      calc(-50% + var(--parallax-y, 0) * 14px - var(--scroll-progress, 0) * 80px),
      0
    )
    rotate(calc(var(--scroll-progress, 0) * 25deg));
}

@media (min-width: 64rem) {
  .backdrop__orbits {
    right: -6%;
    opacity: 0.9;
  }
}

.backdrop__orbit {
  transform-origin: 300px 300px;
  animation: spin var(--orbit-duration) linear infinite;
}

.backdrop__orbit--reverse {
  animation-direction: reverse;
}

.backdrop__node {
  fill: var(--color-accent-400);
  animation: pulse 4s var(--ease-in-out) infinite;
}

.backdrop__core {
  animation: pulse 6s var(--ease-in-out) infinite;
  transform-origin: 300px 300px;
}

.backdrop__vignette {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to bottom, transparent 70%, var(--color-surface-0)),
    radial-gradient(90% 70% at 20% 50%, rgb(10 10 13 / 0.65), transparent 70%);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@keyframes drift {
  to {
    margin: 3rem 0 0 -3rem;
  }
}

@keyframes pulse {
  50% {
    opacity: 0.35;
  }
}
</style>
