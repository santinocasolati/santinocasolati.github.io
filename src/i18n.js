import { ref, watchEffect } from 'vue'

export const LANGS = ['es', 'en']
const STORAGE_KEY = 'lang'

function stored() {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    return null
  }
}

function initialLang() {
  const candidates = [new URLSearchParams(location.search).get('lang'), stored()]
  return (
    candidates.find((lang) => LANGS.includes(lang)) ??
    (navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en')
  )
}

export const lang = ref(initialLang())

export function setLang(value) {
  lang.value = value
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
  }
}

export const t = (text) => (typeof text === 'string' ? text : text[lang.value])

watchEffect(() => {
  document.documentElement.lang = lang.value
})
