import { useState } from 'react'
import { LuSearch, LuHeart, LuMenu, LuX } from 'react-icons/lu'
import { Logo } from './ui'

export const NAV = [['Home', 'home'], ['Destinations', 'destinations'], ['Tours', 'tours'], ['Travel Guide', 'guide'], ['Blog', 'stories'], ['About Us', 'about']]

export default function Header({ brand, onSearch, onSaved, savedCount }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const icon = 'relative grid h-10 w-10 place-items-center rounded-xl bg-white text-lg shadow-sm hover:text-orange'
  const links = (cls) => NAV.map(([label, id]) => (
    <a key={id} href={'#' + id} onClick={() => { setActive(id); setOpen(false) }}
      className={`${cls} ${active === id ? 'text-orange' : 'hover:text-forest'}`}>
      {label}{active === id && <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded bg-orange" />}
    </a>
  ))
  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex h-[88px] max-w-[1280px] items-center justify-between px-5 lg:h-[100px] lg:px-10">
        <Logo brand={brand} />
        <nav aria-label="Main" className="hidden gap-9 text-sm font-medium lg:flex">{links('relative py-1')}</nav>
        <div className="flex gap-2 sm:gap-3">
          <button aria-label="Search destinations" onClick={onSearch} className={icon}><LuSearch /></button>
          <button aria-label="Saved destinations" onClick={onSaved} className={icon}>
            <LuHeart />{savedCount > 0 && <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-orange text-[10px] text-white">{savedCount}</span>}
          </button>
          <button aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className={icon}>{open ? <LuX /> : <LuMenu />}</button>
        </div>
      </div>
      {open && <nav aria-label="Menu" className="mx-5 ml-auto flex max-w-xs flex-col items-start gap-3 rounded-2xl bg-white p-5 text-sm font-medium shadow-xl lg:mr-10">{links('relative py-1')}</nav>}
    </header>
  )
}
