import { createRoot } from 'react-dom/client'
import { useCallback, useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Hero, Benefits } from './components/Hero'
import { Destinations, Categories, Stories, Promo, Stats } from './components/Sections'
import { Btn, Img, Modal } from './components/ui'
import { safeUrl } from './lib'

const load = () => { try { return JSON.parse(localStorage.getItem('wayu-saved')) || [] } catch { return [] } }
const go = (id) => document.getElementById(id)?.scrollIntoView()
const INFO = {
  'About Us': 'about', 'Careers': 'We welcome local guides and hosts. Send us a message through Contact Us.',
  'Press': 'For media enquiries, please reach us through Contact Us.',
  'Help Center': 'Pick a destination, choose dates and travelers, then send your enquiry. We confirm availability and price before anything is booked.',
  'FAQ': 'Is a booking confirmed online? No. You send an enquiry and we reply to confirm.\n\nAre prices final? Prices shown are starting prices and are confirmed in our reply.\n\nWhat should I pack? Warm and waterproof layers and good walking shoes.',
  'Terms & Conditions': 'Enquiries are not confirmed bookings. Prices, availability and cancellation terms are agreed in writing before payment. Outdoor activities depend on weather and safety conditions.',
  'Privacy Policy': 'This site does not use tracking cookies. Saved destinations stay in your browser. Details you send by email, WhatsApp or the newsletter form are used only to reply to you.',
}

function Site({ c }) {
  const [query, setQuery] = useState({ where: '', in: '', out: '', people: 2 })
  const [filter, setFilter] = useState({ cat: '', where: '', all: false, saved: false })
  const [saved, setSaved] = useState(load)
  const [modal, setModal] = useState(null)
  const [toast, setToast] = useState('')
  const close = useCallback(() => setModal(null), [])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 3500); return () => clearTimeout(t) }, [toast])
  useEffect(() => { try { localStorage.setItem('wayu-saved', JSON.stringify(saved)) } catch {} }, [saved])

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
  const openDest = (d) => setModal({ title: d.name, body: <><Img src={d.image} alt={d.name} className="h-52 rounded-xl" /><p className="mt-4 text-sm leading-6">{d.description}</p><p className="mt-2 font-semibold text-orange">From {d.price}</p>{contactButtons(d.name)}</> })
  const openStory = (s) => setModal({ title: s.title, body: <><Img src={s.image} alt={s.title} className="h-52 rounded-xl" /><p className="mt-4 whitespace-pre-line text-sm leading-7">{s.body.split('\n').join('\n\n')}</p></> })
  const openPackages = () => setModal({ title: 'Travel Packages', body: <ul className="space-y-4">{c.promo.packages.map((p) => <li key={p.name} className="rounded-xl bg-white p-4"><h3 className="font-semibold text-forest">{p.name}</h3><p className="text-sm">{p.details}</p>{contactButtons(p.name)}</li>)}</ul> })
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
      <Header brand={c.brand} savedCount={saved.length} onSearch={() => { go('search'); document.querySelector('#search select')?.focus({ preventScroll: true }) }}
        onSaved={() => { setFilter({ ...none, saved: true }); go('destinations') }} />
      <main>
        <Hero hero={c.hero} destinations={list} query={query} setQuery={setQuery} onExplore={() => go('destinations')}
          onSearch={() => { setFilter({ ...none, where: query.where, all: !query.where }); go('destinations') }} />
        <Benefits items={c.benefits} />
        <Destinations items={shown} title={filter.saved ? 'Saved Destinations' : filter.cat ? `${filter.cat} Escapes` : 'Popular Destinations'}
          expanded={filtered} onViewAll={() => setFilter(filtered ? none : { ...none, all: true })} onOpen={openDest}
          saved={saved} toggleSaved={(id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))} />
        <Categories active={filter.cat} onPick={(cat) => setFilter({ ...none, cat })} />
        <Stories data={c.stories} onOpen={openStory} />
        <Promo data={c.promo} onDiscover={openPackages} />
        <Stats items={c.stats} social={c.social} onSocial={(u) => safeUrl(u) ? window.open(safeUrl(u), '_blank', 'noopener') : setToast('This page is coming soon.')} />
      </main>
      <Footer brand={c.brand} destinations={list} onInfo={openInfo} onOpen={openDest} onSubscribe={subscribe} />
      {modal && <Modal title={modal.title} onClose={close}>{modal.body}</Modal>}
      {toast && <div role="status" className="fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-deep px-5 py-2.5 text-sm text-white shadow-lg">{toast}</div>}
    </>
  )
}

function App() {
  const [c, setC] = useState(null)
  const [err, setErr] = useState(false)
  useEffect(() => { fetch('content.json', { cache: 'no-cache' }).then((r) => r.json()).then(setC).catch(() => setErr(true)) }, [])
  if (err) return <p className="p-10 text-center">Could not load the site. Please refresh.</p>
  return c ? <Site c={c} /> : null
}
createRoot(document.getElementById('root')).render(<App />)
