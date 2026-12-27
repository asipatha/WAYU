import { LuMapPin, LuCalendarDays, LuUser, LuSearch, LuCompass, LuTag, LuShieldCheck, LuHeadphones } from 'react-icons/lu'
import { Btn, Img, Leaf } from './ui'

export function Hero({ hero, destinations, query, setQuery, onSearch, onExplore }) {
  const today = new Date().toLocaleDateString('en-CA')
  const set = (k) => (e) => setQuery({ ...query, [k]: e.target.value })
  const field = (Icon, label, control) => (
    <label className="flex flex-1 items-center gap-3 border-b border-neutral-200 px-4 py-2 md:border-b-0 md:border-r">
      <Icon className="shrink-0 text-xl text-forest" />
      <span className="min-w-0 flex-1"><span className="block text-[12px] font-semibold">{label}</span>{control}</span>
    </label>
  )
  const input = 'w-full bg-transparent text-[12px] text-neutral-500'
  return (
    <section id="home" className="relative lg:h-[790px]">
      <Img src={hero.image} alt="Misty mountains of Sri Lanka's Central Province" eager className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-ivory/95 via-ivory/65 to-transparent lg:via-ivory/30" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ivory via-ivory/80 to-transparent" />
      <svg className="pointer-events-none absolute left-0 top-[80px] hidden h-[710px] w-[240px] lg:block" viewBox="0 0 240 710" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0C60 25 20 90 0 150ZM0 330C40 420 20 500 110 560S130 660 210 710H0Z" fill="#faf9f4" opacity=".75" />
        <path d="M0 450C55 480 30 570 110 610S150 690 130 710H0Z" fill="#123524" opacity=".85" />
      </svg>
      <svg className="pointer-events-none absolute bottom-0 right-0 hidden h-[640px] w-[190px] lg:block" viewBox="0 0 190 640" preserveAspectRatio="none" aria-hidden="true">
        <path d="M190 0C120 70 190 150 150 240S110 330 165 390 130 500 60 510 40 600 0 640H190Z" fill="#faf9f4" opacity=".65" />
        <path d="M190 180C150 250 200 330 175 420S90 530 80 640H190Z" fill="#faf9f4" />
      </svg>
      <Leaf className="left-2 top-[180px] hidden h-24 w-16 -rotate-12 lg:block" />
      <div aria-hidden="true" className="absolute right-10 top-[105px] hidden h-6 w-6 bg-[radial-gradient(#174a32_2px,transparent_2px)] [background-size:9px_9px] lg:block" />

      <div className="relative mx-auto max-w-[1280px] px-5 pb-20 pt-32 lg:px-[104px] lg:pb-0 lg:pt-[218px]">
        <p className="text-[12px] font-semibold tracking-[0.2em] text-forest">{hero.eyebrow}</p>
        <h1 className="mt-3 text-[38px] font-bold leading-[1.18] tracking-tight sm:text-[54px]">
          {hero.line1}<br />
          <span className="relative inline-block text-forest">{hero.line2}
            <svg className="absolute -bottom-2 right-0 h-3 w-[40%]" viewBox="0 0 160 12" preserveAspectRatio="none" aria-hidden="true"><path d="M2 10C45 2 105 1 158 6" stroke="#f7931e" strokeWidth="4" fill="none" strokeLinecap="round" /></svg>
          </span>
        </h1>
        <p className="mt-6 max-w-[290px] text-[15px] leading-7">{hero.text}</p>
        <Btn onClick={onExplore} className="mt-5 min-w-[188px]">{hero.button}</Btn>

        <form id="search" onSubmit={(e) => { e.preventDefault(); onSearch() }} aria-label="Search and booking"
          className="mt-8 flex flex-col rounded-2xl bg-white/95 p-3 shadow-xl md:flex-row md:items-center lg:mt-[62px] lg:h-[76px] lg:w-[957px]">
          {field(LuMapPin, 'Where to?', (
            <select value={query.where} onChange={set('where')} className={input}>
              <option value="">Any destination</option>
              {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>))}
          {field(LuCalendarDays, 'Check in', <input type="date" min={today} value={query.in} onChange={(e) => setQuery({ ...query, in: e.target.value, out: query.out > e.target.value ? query.out : '' })} className={input} />)}
          {field(LuCalendarDays, 'Check out', <input type="date" min={query.in || today} value={query.out} onChange={set('out')} className={input} />)}
          {field(LuUser, 'Travelers', (
            <select value={query.people} onChange={set('people')} className={input}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} Traveler{n > 1 ? 's' : ''}</option>)}
            </select>))}
          <button className="mt-3 flex items-center justify-center gap-3 rounded-xl bg-deep px-6 py-3 text-[13px] font-medium text-white hover:bg-forest md:ml-4 md:mt-0">Search <LuSearch /></button>
        </form>
      </div>
    </section>
  )
}

export function Benefits({ items }) {
  const icons = [LuCompass, LuTag, LuShieldCheck, LuHeadphones]
  return (
    <section aria-label="Why travel with us" className="relative z-10 mx-auto -mt-10 max-w-[944px] px-5 lg:-mt-[2px] lg:px-5">
      <ul className="grid grid-cols-2 gap-5 rounded-3xl bg-white p-6 shadow-[0_8px_30px_rgba(20,50,30,.08)] lg:grid-cols-4 lg:px-8">
        {items.map((b, i) => { const Icon = icons[i % 4]; return (
          <li key={i} className="flex flex-col gap-2 sm:flex-row sm:gap-3">
            <Icon className="shrink-0 text-[34px] text-forest" strokeWidth={1.5} />
            <div><h2 className="text-[13px] font-semibold leading-5">{b.title}</h2><p className="mt-2 text-[11px] leading-5 text-neutral-500">{b.text}</p></div>
          </li>) })}
      </ul>
    </section>
  )
}
