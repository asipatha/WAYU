import { useEffect } from 'react'
import { LuArrowRight, LuX } from 'react-icons/lu'
import { imgProps } from '../lib'

export function Img({ src, alt, className = '', sizes = '100vw', eager }) {
  const p = imgProps(src)
  return (
    <div className={`overflow-hidden bg-gradient-to-br from-[#8fb0a3] via-[#3f735b] to-deep ${className}`}>
      <img key={src} {...p} sizes={p.srcSet ? sizes : undefined} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async"
        fetchPriority={eager ? 'high' : undefined} className="h-full w-full object-cover text-transparent"
        onError={(e) => { e.currentTarget.style.visibility = 'hidden' }} />
    </div>
  )
}

export const Btn = ({ children, green, className = '', ...p }) => (
  <button type="button" {...p} className={`inline-flex items-center justify-center gap-4 rounded-lg px-6 py-3 text-[13px] font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:brightness-110 ${green ? 'bg-forest' : 'bg-orange'} ${className}`}>
    {children}<LuArrowRight className="text-base" />
  </button>
)

export const Logo = ({ brand, small }) => (
  <a href="#home" className="flex items-center gap-3">
    <img src="favicon.svg" alt="" className={small ? 'h-9 w-9' : 'h-11 w-11 lg:h-13 lg:w-13'} />
    <span>
      <span className={`block font-bold leading-none tracking-wide text-deep ${small ? 'text-xl' : 'text-[28px]'}`}>{brand.name}</span>
      <span className="mt-1 block text-[10px] text-neutral-500">{brand.tagline}</span>
    </span>
  </a>
)

export const Leaf = ({ className }) => (
  <svg viewBox="0 0 60 90" className={`pointer-events-none absolute ${className}`} aria-hidden="true">
    <path d="M30 90C28 60 32 30 40 4" stroke="#6f8f5f" strokeWidth="1.5" fill="none" />
    {[[31, 68, -55], [31, 62, 50], [33, 44, -50], [33, 40, 48], [37, 22, -40], [37, 20, 42], [40, 6, 8]].map(([x, y, r], i) => (
      <path key={i} d="M0 0C-9 -8 -7 -20 0 -26C7 -20 9 -8 0 0Z" transform={`translate(${x} ${y}) rotate(${r})`} fill={i % 2 ? '#8fab7a' : '#6f9160'} opacity=".85" />
    ))}
  </svg>
)

export function Modal({ title, onClose, children }) {
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-ivory p-6 shadow-2xl">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 className="text-xl font-semibold text-forest">{title}</h2>
          <button autoFocus onClick={onClose} aria-label="Close" className="rounded-full p-1 text-xl hover:bg-sage"><LuX /></button>
        </div>
        {children}
      </div>
    </div>
  )
}
