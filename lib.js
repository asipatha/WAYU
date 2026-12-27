// "commons:File name.jpg" = Wikimedia Commons, anything else = URL or path inside the site
const commons = (name, w) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}?width=${w}`
export function imgProps(src = '', base = '') {
  if (src.startsWith('commons:')) {
    const n = src.slice(8)
    return { src: commons(n, 960), srcSet: [500, 960, 1280, 1920].map((w) => `${commons(n, w)} ${w}w`).join(', ') }
  }
  return { src: /^https:\/\//.test(src) ? src : base + src }
}
export const safeUrl = (u = '') => (/^(https?:|mailto:|tel:)/i.test(u.trim()) ? u.trim() : '')

import DEFAULTS from '../public/content.json'
export { DEFAULTS }

export const TEMPLATES = {
  destinations: ['id', 'name', 'name_si', 'tagline', 'tagline_si', 'image', 'price', 'rating', 'categories', 'description', 'description_si', 'howToGet', 'howToGet_si', 'bestTime', 'bestTime_si', 'lat', 'lng'],
  gallery: ['image', 'caption', 'caption_si', 'video'],
  stays: ['name', 'type', 'area', 'description', 'price', 'phone', 'whatsapp', 'image'],
  reviews: ['name', 'from', 'rating', 'text'],
}

// Adds fields introduced by newer versions without overwriting what the owner edited.
function fill(user, def) {
  if (Array.isArray(def)) {
    if (!Array.isArray(user)) return user ?? def
    return user.map((item, i) => {
      const match = item?.id ? def.find((d) => d.id === item.id) : def[i]
      const key = item && ['title', 'name', 'label'].find((k) => k in item)
      return match && (item.id || item[key] === match[key]) ? fill(item, match) : item
    })
  }
  if (!def || typeof def !== 'object') return user ?? def
  const out = { ...user }
  for (const [k, v] of Object.entries(def)) {
    const base = k.replace(/_si$/, '')
    if (k in out) out[k] = fill(out[k], v)
    else if (k === base || out[base] === def[base]) out[k] = v
  }
  return out
}
export function withDefaults(user) {
  const out = fill(user, DEFAULTS)
  for (const [name, keys] of Object.entries(TEMPLATES)) {
    out[name] = (out[name] || []).map((item) => ({ ...Object.fromEntries(keys.map((k) => [k, ''])), ...item }))
  }
  out.brand.logo ??= ''
  return out
}
export function localize(value, lang) {
  if (lang !== 'si') return value
  if (Array.isArray(value)) return value.map((v) => localize(v, lang))
  if (!value || typeof value !== 'object') return value
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, value[k + '_si'] || localize(v, lang)]))
}
