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
