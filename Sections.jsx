import { LuArrowRight, LuHeart, LuMountain, LuTent, LuLeaf, LuLandmark, LuUsers, LuStar, LuClock, LuWaves, LuMapPin } from 'react-icons/lu'
import { FaStar, FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa6'
import { Btn, Img, Leaf } from './ui'
const wrap = 'mx-auto max-w-[1146px] px-5'

export function Destinations({ items, title, onViewAll, expanded, onOpen, saved, toggleSaved }) {
  return (
    <section id="destinations" className={`${wrap} pt-10`}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-semibold text-forest sm:text-2xl">{title} <LuLeaf className="text-base text-[#8a9a3a]" /></h2>
        <button onClick={onViewAll} className="flex items-center gap-3 text-[12px] font-medium text-forest">
          {expanded ? 'Show Popular' : 'View All Destinations'}<span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white shadow"><LuArrowRight /></span>
        </button>
      </div>
      {!items.length && <p className="rounded-2xl bg-sage p-8 text-center text-sm">No destinations in this category yet. Choose “View All Destinations”.</p>}
      <ul className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2 lg:grid-cols-4">
        {items.map((d) => (
          <li key={d.id} className="group relative h-[306px] overflow-hidden rounded-2xl text-white shadow-md">
            <button onClick={() => onOpen(d)} className="block h-full w-full text-left" aria-label={`View ${d.name}`}>
              <Img src={d.image} alt={`${d.name}, Sri Lanka`} sizes="(min-width:1024px) 270px, 50vw" className="absolute inset-0 transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-deep/95 via-deep/25 to-transparent" />
              <span className="absolute left-3 top-3 flex items-center gap-1 rounded-md bg-deep/85 px-2.5 py-1 text-[12px] font-semibold"><FaStar className="text-amber-400" />{d.rating}</span>
              <span className="absolute inset-x-4 bottom-3">
                <span className="block text-[15px] font-semibold">{d.name}</span>
                <span className="mt-1 block text-[11px] opacity-90">{d.tagline}</span>
                <span className="block text-right text-[17px] font-semibold text-orange">{d.price}</span>
              </span>
            </button>
            <button onClick={() => toggleSaved(d.id)} aria-label={`Save ${d.name}`} aria-pressed={saved.includes(d.id)} className="absolute right-3 top-3 rounded-full bg-black/35 p-2">
              <LuHeart className={saved.includes(d.id) ? 'fill-orange text-orange' : ''} />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

const CATS = [['Adventure', LuMountain], ['Camping', LuTent], ['Nature', LuLeaf], ['Culture', LuLandmark], ['Honeymoon', LuHeart], ['Family', LuUsers]]
export const Categories = ({ active, onPick }) => (
  <nav aria-label="Travel categories" className={`${wrap} pt-6`}>
    <ul className="grid grid-cols-3 gap-4 sm:grid-cols-6 lg:px-12">
      {CATS.map(([name, Icon]) => (
        <li key={name}>
          <button aria-pressed={active === name} onClick={() => onPick(active === name ? '' : name)} className="group flex w-full flex-col items-center gap-2 text-[12px] font-medium lg:flex-row lg:gap-4">
            <span className={`grid h-[54px] w-[54px] place-items-center rounded-full text-2xl transition group-hover:scale-110 ${active === name ? 'bg-forest text-white' : 'bg-sage text-forest'}`}><Icon strokeWidth={1.5} /></span>{name}
          </button>
        </li>
      ))}
    </ul>
  </nav>
)

export function Stories({ data, onOpen }) {
  return (
    <section id="stories" className={`${wrap} pt-9`}>
      <div id="guide" className="relative grid gap-5 overflow-hidden rounded-3xl bg-sage p-6 md:grid-cols-[1fr_1fr_1fr] lg:grid-cols-[370px_1fr_1fr] lg:px-10 lg:py-6">
        <div className="self-center">
          <p className="text-[13px] font-semibold text-forest">{data.eyebrow}</p>
          <h2 className="mt-2 text-[25px] font-semibold leading-tight text-deep">{data.title}</h2>
          <p className="mt-4 max-w-[280px] text-[13px] leading-6">{data.text}</p>
          <Btn green onClick={() => onOpen(data.items[0])} className="mt-5">{data.button}</Btn>
        </div>
        {data.items.map((s, i) => (
          <article key={i} className="relative z-10 overflow-hidden rounded-xl bg-white shadow-sm">
            <button onClick={() => onOpen(s)} className="group block h-full w-full text-left">
              <Img src={s.image} alt={s.title} sizes="(min-width:768px) 340px, 100vw" className="h-[140px]" />
              <span className="block p-3.5">
                <h3 className="text-[13px] font-semibold group-hover:text-forest">{s.title}</h3>
                <span className="mt-1.5 block text-[11px] text-neutral-500">{s.readTime}</span>
              </span>
            </button>
          </article>
        ))}
        <Leaf className="-bottom-3 right-0 h-24 w-16 rotate-12" />
      </div>
    </section>
  )
}

const Flower = () => (
  <svg viewBox="-70 -70 140 140" className="pointer-events-none absolute -right-2 bottom-1 h-28 w-28 lg:h-40 lg:w-40" aria-hidden="true">
    {[30, 140, 215, 285].map((r) => <path key={r} d="M0 0C-16 -20 -14 -48 0 -66C14 -48 16 -20 0 0Z" transform={`rotate(${r + 45})`} fill="#6f9160" />)}
    {[0, 60, 120, 180, 240, 300].map((r) => <path key={r} d="M0 0C-17 -13 -13 -36 0 -50C13 -36 17 -13 0 0Z" transform={`rotate(${r})`} fill={r % 120 ? '#f7931e' : '#ee7a12'} />)}
    <circle r="7" fill="#8a3d0a" />
  </svg>
)

export function Promo({ data, onDiscover }) {
  return (
    <section id="tours" className={`mx-auto max-w-[1170px] px-5 pt-5`}>
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-forest to-deep text-white lg:h-[294px]">
        <Img src={data.image} alt="Sri Lankan highland landscape" sizes="(min-width:1024px) 660px, 100vw" className="h-48 lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-[58%] lg:[clip-path:ellipse(100%_115%_at_0%_50%)]" />
        <div className="relative p-7 lg:ml-[58%] lg:pl-6 lg:pt-10">
          <p className="flex items-center gap-2 text-[11px] font-medium tracking-[0.2em]">{data.eyebrow} <LuLeaf className="text-orange" /></p>
          <h2 className="mt-3 text-[27px] font-semibold leading-[1.2]">{data.line1}<br />{data.line2}</h2>
          <p className="mt-3 whitespace-pre-line text-[13px] leading-6 opacity-90">{data.text}</p>
          <Btn onClick={onDiscover} className="relative z-10 mt-4">{data.button}</Btn>
        </div>
        <Flower />
      </div>
    </section>
  )
}

export function Stats({ items, social, onSocial }) {
  const icons = [LuWaves, LuMapPin, LuStar, LuClock]
  const socials = [['facebook', FaFacebookF], ['instagram', FaInstagram], ['twitter', FaTwitter], ['youtube', FaYoutube]]
  return (
    <section aria-label="Highlights" className={`${wrap} pt-5`}>
      <div className="flex flex-col gap-6 border-b border-neutral-200 pb-4 lg:flex-row lg:items-center">
        <ul className="grid flex-1 grid-cols-2 gap-5 sm:grid-cols-4 lg:px-7">
          {items.map((s, i) => { const Icon = icons[i % 4]; return (
            <li key={i} className="flex items-center gap-3">
              <Icon className="shrink-0 text-[30px] text-forest" strokeWidth={1.4} />
              <span><b className="block text-lg font-semibold leading-6">{s.value}</b><span className="text-[11px] font-medium">{s.label}</span></span>
            </li>) })}
        </ul>
        <div className="border-neutral-200 lg:border-l lg:pl-7 lg:pr-12">
          <p className="mb-2 text-[11px] font-semibold">Follow Us</p>
          <div className="flex gap-3">
            {socials.map(([key, Icon]) => <button key={key} aria-label={key} onClick={() => onSocial(social[key])} className="grid h-7 w-7 place-items-center rounded-full bg-deep text-sm text-white hover:bg-orange"><Icon /></button>)}
          </div>
        </div>
      </div>
    </section>
  )
}
