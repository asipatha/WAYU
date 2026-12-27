import { createRoot } from 'react-dom/client'
import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Hero, Benefits } from './components/Hero'
import { Destinations, Categories, Stories, Promo, Stats } from './components/Sections'
import { Btn, Img, Modal } from './components/ui'
import { imgProps, safeUrl, DEFAULTS, withDefaults, localize } from './lib'
import { t, setLang } from './i18n'
import { Book, Destination, Gallery, MapPage, Stays, Reviews, WhatsAppFloat } from './components/Pages'

const load = () => { try { return JSON.parse(localStorage.getItem('wayu-saved')) || [] } catch { return [] } }
const go = (id) => document.getElementById(id)?.scrollIntoView()
const INFO = {
  'About Us': 'about', 'Careers': 'We welcome local guides and hosts. Send us a message through Contact Us.',
  'Press': 'For media enquiries, please reach us through Contact Us.',
  'Help Center': 'Pick a destination, choose dates and travelers, then send your enquiry. We confirm availability and price before anything is booked.',
  'FAQ': 'Is a booking confirmed online? No. You send an enquiry and we reply to confirm.\n\nAre prices final? Prices shown are starting prices and are confirmed in our reply.\n\nWhat should I pack? Warm and waterproof layers and good walking shoes.',
  'Terms & Conditions': 'Enquiries are not confirmed bookings. Prices, availability and cancellation terms are agreed in writing before payment. Outdoor activities depend on weather and safety conditions.',
  'Privacy Policy': 'This site does not use tracking cookies. Booking and review forms are sent to the site owner and stored to reply to you. Weather and map pages load data from Open-Meteo, OpenStreetMap and Google. Saved destinations stay in your browser. Details you send by email, WhatsApp or the newsletter form are used only to reply to you.',
}

function Site({ c, lang, toggleLang }) {
  const params = new URLSearchParams(location.search)
  const page = params.get('page')
  const dest = c.destinations.find((d) => d.id === params.get('d'))
  const home = !dest && !['gallery', 'map', 'stays', 'book'].includes(page)
  const [query, setQuery] = useState({ where: '', in: '', out: '', people: 2 })
  const [filter, setFilter] = useState({ cat: '', where: '', all: false, saved: params.has('saved') })
  const [saved, setSaved] = useState(load)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')
  const close = useCallback(() => setModal(null), [])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 3500); return () => clearTimeout(t) }, [toast])
  useEffect(() => { try { localStorage.setItem('wayu-saved', JSON.stringify(saved)) } catch {} }, [saved])

  useEffect(() => {
    const name = dest?.name || (!home && t({ gallery: 'Gallery', map: 'Map', stays: 'Stays', book: 'Book Now' }[page]))
    document.title = name ? `${name} | ${c.brand.name}` : c.seo.title
    document.documentElement.lang = lang
    if (location.hash) setTimeout(() => go(location.hash.slice(1)), 100)
    if (c.brand.logo) document.querySelector('link[rel="icon"]')?.setAttribute('href', imgProps(c.brand.logo).src)
    document.querySelector('meta[name="description"]')?.setAttribute('content', dest?.description || c.seo.description)
  }, [c, lang])

  const list = c.destinations
  let shown = list
  if (filter.saved) shown = list.filter((d) => saved.includes(d.id))
  else if (filter.where) shown = list.filter((d) => d.id === filter.where)
  else if (filter.cat) shown = list.filter((d) => d.categories.split(',').map((s) => s.trim()).includes(filter.cat))
  else if (!filter.all) shown = list.slice(0, 4)
  const none = { cat: '', where: '', all: false, saved: false }
  const filtered = filter.cat || filter.where || filter.all || filter.saved

  const enquiry = (subject) => [`Hello ${c.brand.name}, I'm interested in ${subject}.`, query.in && `Check in: ${query.in}`, query.out && `Check out: ${query.out}`, `Travelers: ${query.people}`].filter(Boolean).join('\n')
  const contactButtons = (subject) => {
    const text = enquiry(subject)
    const wa = c.contact.whatsapp.replace(/\D/g, '')
    const cls = 'rounded-lg px-4 py-2.5 text-sm font-medium text-white'
    return (
      <div className="mt-5 flex flex-wrap gap-3">
        {wa && <a className={`${cls} bg-forest`} target="_blank" rel="noreferrer" href={`https://wa.me/${wa}?text=${encodeURIComponent(text)}`}>WhatsApp</a>}
        {c.contact.email && <a className={`${cls} bg-orange`} href={`mailto:${c.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`}>Email us</a>}
        {c.contact.phone && <a className={`${cls} bg-deep`} href={`tel:${c.contact.phone}`}>Call {c.contact.phone}</a>}
        {!wa && !c.contact.email && !c.contact.phone && <button className={`${cls} bg-forest`} onClick={() => navigator.clipboard.writeText(text).then(() => setToast('Enquiry copied'), () => setToast('Could not copy'))}>Copy enquiry</button>}
      </div>
    )
  }
  const openDest = (d) => { location.href = `?d=${encodeURIComponent(d.id)}` }
  const openStory = (s) => setModal({ title: s.title, body: <><Img src={s.image} alt={s.title} className="h-52 rounded-xl" /><p className="mt-4 whitespace-pre-line text-sm leading-7">{s.body.split('\n').join('\n\n')}</p></> })
  const bookUrl = (item) => `?${new URLSearchParams({ page: 'book', item, in: query.in, out: query.out, people: query.people })}`
  const openPackages = () => setModal({ title: t('Tours'), body: <ul className="space-y-4">{c.promo.packages.map((p, i) => <li key={i} className="rounded-xl bg-white p-4"><h3 className="font-semibold text-forest">{p.name}</h3><p className="text-sm">{p.details}</p><a href={bookUrl(p.name)} className="mt-3 inline-block rounded-lg bg-orange px-4 py-2 text-sm font-medium text-white">{t('Book Now')}</a></li>)}</ul> })
  const openInfo = (title) => {
    if (title === 'Contact Us') return setModal({ title, body: <><p className="text-sm">Tell us where you would like to go.</p>{contactButtons('a trip')}</> })
    if (title === 'Photo Credits') {
      const imgs = [c.hero.image, c.promo.image, ...list.map((d) => d.image), ...c.stories.items.map((s) => s.image)].filter((s) => s.startsWith('commons:'))
      return setModal({ title, body: <><p className="mb-3 text-sm">Photos from Wikimedia Commons. Each link gives the author and licence. Images may be cropped.</p><ul className="space-y-1 text-xs">{[...new Set(imgs)].map((s) => <li key={s}><a className="underline" target="_blank" rel="noreferrer" href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(s.slice(8))}>{s.slice(8)}</a></li>)}</ul></> })
    }
    setModal({ title, body: <p className="whitespace-pre-line text-sm leading-7">{INFO[title] === 'about' ? c.brand.about : INFO[title]}</p> })
  }
  const subscribe = async (email) => {
    const url = safeUrl(c.contact.newsletterEndpoint)
    if (!url) { setToast('Newsletter sign-up is not open yet.'); return false }
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ email }) })
      if (!r.ok) throw new Error()
      setToast('Thank you for subscribing!'); return true
    } catch { setToast('Sign-up failed. Please try again.'); return false }
  }

  return (
    <>
      <Header brand={c.brand} home={home} lang={lang} toggleLang={toggleLang} savedCount={saved.length}
        onSearch={() => { if (!home) { location.href = './#search'; return } go('search'); document.querySelector('#search select')?.focus({ preventScroll: true }) }}
        onSaved={() => { if (!home) { location.href = './?saved=1#destinations'; return } setFilter({ ...none, saved: true }); go('destinations') }} />
      <main>
        {dest ? <Destination c={c} d={dest} />
          : page === 'gallery' ? <Gallery c={c} onZoom={(g) => setModal({ title: g.caption || t('Gallery'), body: <img {...imgProps(g.image)} sizes="480px" alt={g.caption} className="w-full rounded-xl" /> })} />
          : page === 'map' ? <MapPage c={c} />
          : page === 'stays' ? <Stays c={c} />
          : page === 'book' ? <Book c={c} params={params} />
          : <>
            <Hero hero={c.hero} destinations={list} query={query} setQuery={setQuery} onExplore={() => go('destinations')}
              onSearch={() => { if (query.where && query.in) { location.href = bookUrl(list.find((d) => d.id === query.where)?.name || ''); return } setFilter({ ...none, where: query.where, all: !query.where }); go('destinations') }} />
            <Benefits items={c.benefits} />
            <Destinations items={shown} title={filter.saved ? t('Saved Destinations') : filter.cat ? t(filter.cat) : t('Popular Destinations')}
              expanded={filtered} onViewAll={() => setFilter(filtered ? none : { ...none, all: true })} onOpen={openDest}
              saved={saved} toggleSaved={(id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))} />
            <Categories active={filter.cat} onPick={(cat) => setFilter({ ...none, cat })} />
            <Stories data={c.stories} onOpen={openStory} />
            <Promo data={c.promo} onDiscover={openPackages} />
            {c.reviews.some((r) => r.name && r.text) && <div className="px-5"><Reviews c={c} /></div>}
            <Stats items={c.stats} social={c.social} onSocial={(u) => safeUrl(u) ? window.open(safeUrl(u), '_blank', 'noopener') : setToast('This page is coming soon.')} />
          </>}
      </main>
      <Footer brand={c.brand} destinations={list} onInfo={openInfo} onOpen={openDest} onSubscribe={subscribe} />
      <WhatsAppFloat number={c.contact.whatsapp} />
      {modal && <Modal title={modal.title} onClose={close}>{modal.body}</Modal>}
      {toast && <div role="status" className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-deep px-5 py-2.5 text-sm text-white shadow-lg">{toast}</div>}
    </>
  )
}

function App() {
  const [c, setC] = useState(null)
  const [lang, set] = useState(() => { try { return new URLSearchParams(location.search).get('lang') || localStorage.getItem('wayu-lang') || 'en' } catch { return 'en' } })
  useEffect(() => { fetch('content.json', { cache: 'no-cache' }).then((r) => r.json()).then((j) => setC(withDefaults(j))).catch(() => setC(withDefaults(DEFAULTS))) }, [])
  setLang(lang)
  const toggleLang = () => { const next = lang === 'si' ? 'en' : 'si'; try { localStorage.setItem('wayu-lang', next) } catch {} set(next) }
  return c ? <Site c={localize(c, lang)} lang={lang} toggleLang={toggleLang} /> : null
}
createRoot(document.getElementById('root')).render(<App />)
