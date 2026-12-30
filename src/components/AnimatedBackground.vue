<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { theme } from '../theme'

const props = defineProps({
  variant: { type: String, required: true }, // 'dots' | 'liquid'
  active: { type: Boolean, default: true },
})

const PARALLAX = { dots: 0.55, liquid: 0.35 }
const FRAME_MS = 1000 / 60
const MAX_WAVES = 4
const WAVE_SECONDS = 1.8
const FOREGROUND = 'a:not([data-background]), button, img, header, footer, .bg-surface'
const listeners = new AbortController()
const loading = Boolean(document.getElementById('splash'))
const canvas = ref(null)
let gl
let frame
let observer
let stopWatching

const VERTEX = `
attribute vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`

const COMMON = `
precision highp float;
uniform vec2 size;
uniform float ratio, time;
uniform float scroll;
uniform float lag;
uniform vec3 pointer;  // x, y, presence
uniform vec3 waves[${MAX_WAVES}];  // x, y, age in seconds (-1 = free)
uniform vec3 accent;
uniform float light;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
vec2 pixel() { return vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / ratio; }

vec3 ripple(vec2 p, float width) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${MAX_WAVES}; i++) {
    float age = waves[i].z / ${WAVE_SECONDS.toFixed(1)};
    if (age < 0.0 || age > 1.0) continue;
    vec2 away = p - waves[i].xy;
    float reach = length(away);
    float front = (reach - (1.0 - (1.0 - age) * (1.0 - age)) * 620.0) / width;
    float strength = exp(-front * front) * (1.0 - age) * (1.0 - age);
    sum += vec3(away / max(reach, 1.0), 1.0) * strength;
  }
  return sum;
}`

const SCENES = {
  dots: {
    color: '--dots',
    parallax: PARALLAX.dots,
    scale: () => Math.min(window.devicePixelRatio || 1, 2),
    source: `${COMMON}
const float CELL = 22.0;
void main() {
  vec2 shift = vec2(0.0, scroll * ${PARALLAX.dots});
  vec2 p = pixel() + shift;
  vec2 cell = floor(p / CELL);
  vec2 center = (cell + 0.5) * CELL;

  float phase = time * 2.2 + scroll * 0.012;
  vec2 q = cell * 0.075;
  float drift = noise(q + vec2(phase * 0.16, phase * 0.07));
  float swell = noise(q * 1.7 + drift * 2.4 - vec2(phase * 0.12, phase * -0.1));
  swell = smoothstep(0.42, 0.86, swell);

  float breath = 0.5 + 0.5 * sin(cell.x * 0.32 + cell.y * 0.21 + drift * 5.0 - time * 1.5);

  vec2 away = center - (pointer.xy + shift);
  float reach = length(away);
  float touch = exp(-reach * reach / 22000.0) * pointer.z;
  vec2 push = away / max(reach, 1.0) * touch * 5.0;

  vec3 ring = ripple(center, 55.0);
  touch = min(max(touch, ring.z * 1.5), 1.0);
  push += ring.xy * 7.0;
  push *= min(1.0, 5.0 / max(length(push), 0.001));

  float radius = mix(mix(0.9 + breath * 1.1, 3.9 + breath * 0.7, swell), 5.2, touch);
  float streak = min(abs(lag) * 0.05, 10.6 - radius - abs(push.y));
  vec2 d = p - center - push;
  d.y = max(abs(d.y) - streak, 0.0);
  float dot_ = 1.0 - smoothstep(radius - 0.6, radius + 0.6, length(d));
  float alpha = dot_ * max(mix(0.18 + breath * 0.16, 0.48 + breath * 0.1, swell), touch * 0.9);
  gl_FragColor = vec4(accent * alpha, alpha);
}`,
  },
  liquid: {
    color: '--accent',
    parallax: PARALLAX.liquid,
    scale: () => 0.5,
    source: `${COMMON}
float fbm(vec2 p) {
  float sum = 0.0, amp = 0.5;
  for (int i = 0; i < 4; i++) { sum += amp * noise(p); p = p * 2.03 + 17.0; amp *= 0.5; }
  return sum;
}
void main() {
  vec2 away = pixel() - pointer.xy;
  float touch = exp(-dot(away, away) / 32000.0) * pointer.z;
  vec2 at = pixel() - away * touch * 0.75;
  float middle = size.y / ratio * 0.5;
  at.y = middle + (at.y - middle) / (1.0 + min(abs(lag) * 0.0008, 0.22));
  vec2 page = at + vec2(0.0, scroll * ${PARALLAX.liquid});
  vec2 p = (page - ripple(page, 80.0).xy * 170.0) / 420.0;
  float t = time * 0.15;
  vec2 fold = vec2(fbm(p + vec2(t, -t)), fbm(p + vec2(5.2 - t, 1.3 + t)));
  float height = fbm(p + fold * 2.6 + t * 0.5);
  float body = smoothstep(0.3, 0.75, height);
  float sheen = pow(1.0 - abs(height - 0.5) * 2.0, 14.0) * smoothstep(0.35, 0.7, fold.x);
  sheen *= 0.75 + 0.45 * sin(p.x * 2.6 + p.y * 1.7 - time * 0.9);
  float rim = min(ripple(page, 24.0).z, 1.0) * (0.45 + body * 0.55 + sheen);
  vec3 glow = vec3(0.24, 0.15, 0.38) * body * 0.42 + accent * (sheen * 0.55 + touch * (sheen * 0.6 + 0.14) + rim * 1.3);
  float ink = body * 0.13 + sheen * 0.3 + touch * (sheen * 0.35 + 0.08) + rim * 0.55;
  float grain = (hash(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = mix(vec4(glow + grain, 0.0), vec4(accent * ink + grain, ink), light);
}`,
  },
}

function compile(type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader))
  }
  return shader
}

function cssColor(name) {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim().slice(1)
  return [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
}

onMounted(() => {
  const el = canvas.value
  gl = el.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false })
  if (!gl) return

  const scene = SCENES[props.variant]
  const program = gl.createProgram()
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX))
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, scene.source))
  gl.linkProgram(program)
  gl.useProgram(program)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const corner = gl.getAttribLocation(program, 'corner')
  gl.enableVertexAttribArray(corner)
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0)

  const at = (name) => gl.getUniformLocation(program, name)
  const uniforms = { size: at('size'), ratio: at('ratio'), time: at('time'), scroll: at('scroll'), lag: at('lag'), pointer: at('pointer'), waves: at('waves') }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const state = { scroll: window.scrollY, x: 0, y: 0, presence: 0 }
  const target = { x: 0, y: 0, presence: 0 }

  const waves = []
  const waveData = new Float32Array(MAX_WAVES * 3)

  const draw = (now) => {
    for (let i = 0; i < MAX_WAVES; i++) {
      const wave = waves[i]
      waveData.set(wave ? [wave.x, wave.y, Math.max(0, now - wave.start) / 1000] : [0, 0, -1], i * 3)
    }
    gl.uniform3fv(uniforms.waves, waveData)
    gl.uniform1f(uniforms.time, now / 1000)
    gl.uniform1f(uniforms.scroll, state.scroll)
    gl.uniform1f(uniforms.lag, reduced ? 0 : window.scrollY - state.scroll)
    gl.uniform3f(uniforms.pointer, state.x, state.y, state.presence)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const paint = () => {
    gl.uniform3fv(at('accent'), cssColor(scene.color))
    gl.uniform1f(at('light'), theme.value === 'light' ? 1 : 0)
  }
  paint()
  stopWatching = watch(theme, () => {
    paint()
    draw(performance.now())
  })

  observer = new ResizeObserver(() => {
    const ratio = scene.scale()
    el.width = Math.max(1, Math.round(el.clientWidth * ratio))
    el.height = Math.max(1, Math.round(el.clientHeight * ratio))
    gl.viewport(0, 0, el.width, el.height)
    gl.uniform2f(uniforms.size, el.width, el.height)
    gl.uniform1f(uniforms.ratio, ratio)
    draw(performance.now())
  })
  observer.observe(el)

  if (reduced) return

  const { signal } = listeners
  const follow = (event) => {
    if (state.presence < 0.02) Object.assign(state, { x: event.clientX, y: event.clientY })
    Object.assign(target, { x: event.clientX, y: event.clientY, presence: 1 })
  }
  const release = () => (target.presence = 0)
  window.addEventListener('pointermove', follow, { passive: true, signal })
  window.addEventListener('pointerdown', follow, { passive: true, signal })
  window.addEventListener('pointercancel', release, { signal })
  window.addEventListener('pointerup', (event) => event.pointerType !== 'mouse' && release(), { signal })
  document.documentElement.addEventListener('pointerleave', release, { signal })

  // iOS doesn't fire click on plain elements
  let press
  const pressed = (event) => {
    const free = event.isPrimary && event.button === 0 && !event.target.closest?.(FOREGROUND)
    press = free ? { x: event.clientX, y: event.clientY } : null
  }
  const released = (event) => {
    if (!press || Math.hypot(event.clientX - press.x, event.clientY - press.y) > 8) return
    waves.unshift({ x: press.x, y: press.y + state.scroll * scene.parallax, start: performance.now() })
    waves.length = Math.min(waves.length, MAX_WAVES)
    press = null
  }
  window.addEventListener('pointerdown', pressed, { passive: true, signal })
  window.addEventListener('pointerup', released, { passive: true, signal })
  window.addEventListener('pointercancel', () => (press = null), { signal })

  let previous = performance.now()
  const tick = (now) => {
    frame = requestAnimationFrame(tick)
    if (!props.active) return
    const elapsed = now - previous
    if (elapsed < FRAME_MS - 2) return
    previous = now
    const ease = (ms) => 1 - Math.exp(-elapsed / ms)
    state.scroll += (window.scrollY - state.scroll) * ease(140)
    state.x += (target.x - state.x) * ease(90)
    state.y += (target.y - state.y) * ease(90)
    state.presence += (target.presence - state.presence) * ease(220)
    draw(now)
  }
  frame = requestAnimationFrame(tick)
})

onBeforeUnmount(() => {
  listeners.abort()
  stopWatching?.()
  cancelAnimationFrame(frame)
  observer?.disconnect()
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
})
</script>

<template>
  <canvas ref="canvas" v-reveal="loading && 'fade'" class="absolute inset-0 h-lvh w-full"></canvas>
</template>
