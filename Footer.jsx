import { useState } from 'react'
import { Leaf, Logo } from './ui'

export default function Footer({ brand, destinations, onInfo, onOpen, onSubscribe }) {
  const [email, setEmail] = useState('')
  const cols = [
    ['Company', ['About Us', 'Careers', 'Press', 'Contact Us'].map((l) => [l, () => onInfo(l)])],
    ['Support', ['Help Center', 'FAQ', 'Terms & Conditions', 'Privacy Policy'].map((l) => [l, () => onInfo(l)])],
    ['Top Destinations', destinations.slice(0, 4).map((d) => [d.name, () => onOpen(d)])],
  ]
  return (
    <footer id="about" className="relative mx-auto max-w-[1146px] overflow-hidden px-5 pb-4 pt-5">
      <div className="grid grid-cols-2 gap-7 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.6fr]">
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <Logo brand={brand} small />
          <p className="mt-3 max-w-[230px] text-[11px] leading-5 text-neutral-600">{brand.about}</p>
        </div>
        {cols.map(([title, links]) => (
          <div key={title}>
            <h2 className="mb-2 text-[12px] font-semibold">{title}</h2>
            <ul className="space-y-1.5 text-[11px] text-neutral-600">{links.map(([l, fn]) => <li key={l}><button onClick={fn} className="hover:text-orange">{l}</button></li>)}</ul>
          </div>
        ))}
        <div className="col-span-2 border-neutral-200 md:col-span-3 lg:col-span-1 lg:border-l lg:pl-6">
          <h2 className="mb-2 text-[12px] font-semibold">Newsletter</h2>
          <p className="text-[11px] leading-5 text-neutral-600">Subscribe for travel inspiration and exclusive deals.</p>
          <form className="mt-3 flex" onSubmit={async (e) => { e.preventDefault(); if (await onSubscribe(email)) setEmail('') }}>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" placeholder="Enter your email" className="min-w-0 flex-1 rounded-l-md border border-neutral-200 bg-white px-3 py-2 text-[11px]" />
            <button className="rounded-r-md bg-forest px-4 text-[11px] font-medium text-white">Subscribe</button>
          </form>
        </div>
      </div>
      <p className="mt-6 text-center text-[11px] text-neutral-500">© {new Date().getFullYear()} {brand.name}. All rights reserved. · <button onClick={() => onInfo('Photo Credits')} className="underline">Photo credits</button></p>
      <Leaf className="-bottom-6 right-1 h-20 w-14 rotate-[25deg]" />
    </footer>
  )
}
