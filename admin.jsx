import { createRoot } from 'react-dom/client'
import { useEffect, useState } from 'react'
import { imgProps, withDefaults, TEMPLATES } from './lib'

const FILE = __ROOT__ + 'content.json'
const store = { get: () => { try { return JSON.parse(sessionStorage.getItem('wayu-admin')) } catch { return null } }, set: (v) => { try { v ? sessionStorage.setItem('wayu-admin', JSON.stringify(v)) : sessionStorage.removeItem('wayu-admin') } catch {} } }
const toB64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s) }
const fromB64 = (b) => new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g, '')), (ch) => ch.charCodeAt(0)))

async function gh(auth, path, options = {}) {
  const r = await fetch(`https://api.github.com/repos/${auth.owner}/${auth.repo}${path}`, {
    ...options, cache: 'no-store',
    headers: { Authorization: `Bearer ${auth.token}`, Accept: 'application/vnd.github+json' },
  })
  if (!r.ok) {
    const messages = { 401: 'Token එක වැරදියි හෝ කල් ඉකුත් වෙලා.', 403: 'Token එකට අවසර නැහැ (Contents: Read and write ඕන).', 404: 'Repository / branch / file එක හමු වුණේ නැහැ.', 409: 'වෙන කෙනෙක් වෙනස් කරලා. Reload කරලා ආයෙ උත්සාහ කරන්න.' }
    throw new Error(messages[r.status] || `GitHub error ${r.status}`)
  }
  return r.json()
}

// shrink photos in the browser before committing them
async function uploadImage(auth, file) {
  const bmp = await createImageBitmap(file)
  const k = Math.min(1, 1920 / Math.max(bmp.width, bmp.height))
  const canvas = Object.assign(document.createElement('canvas'), { width: Math.round(bmp.width * k), height: Math.round(bmp.height * k) })
  canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise((res) => canvas.toBlob(res, 'image/webp', 0.82))
  const ext = blob.type === 'image/webp' ? 'webp' : 'png'
  const path = `uploads/${Date.now()}.${ext}`
  await gh(auth, `/contents/${__ROOT__}${path}`, { method: 'PUT', body: JSON.stringify({ message: `Upload ${path}`, branch: auth.branch, content: toB64(new Uint8Array(await blob.arrayBuffer())) }) })
  return { path, preview: URL.createObjectURL(blob) }
}

const input = 'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 text-sm'
const small = 'rounded-md border border-neutral-300 bg-white px-2.5 py-1 text-xs disabled:opacity-40'
const label = (k) => k.replace(/_si$/, ' (සිංහල)').replace(/([A-Z])/g, ' $1').replace(/^./, (s) => s.toUpperCase())
const blank = (v) => Array.isArray(v) ? v.map(blank) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === 'id' ? 'item-' + Date.now() : blank(x)])) : ''

function ImageField({ value, onChange, auth, notify }) {
  const [preview, setPreview] = useState('')
  const [busy, setBusy] = useState(false)
  return (
    <div className="space-y-2">
      {value && <img {...(preview ? { src: preview } : imgProps(value, '../'))} sizes="240px" alt="" className="h-32 w-60 rounded-lg bg-sage object-cover" />}
      <input className={input} value={value} onChange={(e) => { setPreview(''); onChange(e.target.value) }} />
      <input type="file" accept="image/*" disabled={busy} className="text-xs" onChange={async (e) => {
        const file = e.target.files[0]; if (!file) return
        setBusy(true)
        try { const up = await uploadImage(auth, file); setPreview(up.preview); onChange(up.path); notify('Photo upload වුණා. දැන් Save කරන්න.') } catch (err) { notify(err.message) }
        setBusy(false); e.target.value = ''
      }} />
      {busy && <span className="text-xs">Uploading…</span>}
    </div>
  )
}

// form is generated from the shape of content.json
function Field({ name, value, onChange, ...ctx }) {
  if (name === 'image' || name === 'logo') return <ImageField value={value} onChange={onChange} {...ctx} />
  if (Array.isArray(value)) {
    const move = (i, d) => { const a = [...value]; [a[i], a[i + d]] = [a[i + d], a[i]]; onChange(a) }
    const keys = TEMPLATES[name]
    const fresh = () => keys ? Object.fromEntries(keys.map((k) => [k, k === 'id' ? 'item-' + Date.now() : ''])) : blank(value[0])
    return (
      <div className="space-y-3">
        {value.map((item, i) => (
          <details key={item.id || i} className="rounded-xl border border-neutral-200 bg-white p-3">
            <summary className="cursor-pointer text-sm font-medium">{item.name || item.title || item.label || item.caption || `Item ${i + 1}`}</summary>
            <div className="my-3 flex gap-2">
              <button type="button" className={small} disabled={!i} onClick={() => move(i, -1)}>↑ Up</button>
              <button type="button" className={small} disabled={i === value.length - 1} onClick={() => move(i, 1)}>↓ Down</button>
              <button type="button" className={`${small} text-red-600`} disabled={!keys && value.length === 1} onClick={() => confirm('මකන්නද?') && onChange(value.filter((_, j) => j !== i))}>Delete</button>
            </div>
            <Field value={item} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} {...ctx} />
          </details>
        ))}
        <button type="button" className={small} onClick={() => onChange([...value, fresh()])}>+ Add new</button>
      </div>
    )
  }
  if (value && typeof value === 'object') return (
    <div className="space-y-4">
      {Object.entries(value).filter(([k]) => k !== 'id').map(([k, v]) => (
        <div key={k}><p className="mb-1 text-xs font-semibold text-forest">{label(k)}</p><Field name={k} value={v} onChange={(x) => onChange({ ...value, [k]: x })} {...ctx} /></div>
      ))}
    </div>
  )
  const long = String(value).length > 60 || ['body', 'text', 'description', 'about', 'details', 'howToGet', 'bestTime'].includes(name?.replace(/_si$/, ''))
  return long ? <textarea rows={4} className={input} value={value} onChange={(e) => onChange(e.target.value)} /> : <input className={input} value={value} onChange={(e) => onChange(e.target.value)} />
}

function Login({ onLogin }) {
  const onPages = location.hostname.endsWith('.github.io')
  const [f, setF] = useState({ owner: onPages ? location.hostname.split('.')[0] : '', repo: onPages ? (location.pathname.split('/')[1] === 'admin' ? location.hostname : location.pathname.split('/')[1]) : '', branch: 'main', token: '' })
  const [msg, setMsg] = useState('')
  return (
    <form className="mx-auto mt-16 max-w-sm space-y-3 rounded-2xl bg-white p-6 shadow-lg" onSubmit={async (e) => {
      e.preventDefault(); setMsg('Checking…')
      const auth = Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.trim()]))
      try { const repo = await gh(auth, ''); if (!repo.permissions?.push) throw new Error('මේ token එකට write අවසර නැහැ.'); store.set(auth); onLogin(auth) } catch (err) { setMsg(err.message) }
    }}>
      <h1 className="text-xl font-semibold text-forest">WAYU Admin</h1>
      {[['owner', 'GitHub username'], ['repo', 'Repository name'], ['branch', 'Branch'], ['token', 'Fine-grained access token']].map(([k, l]) => (
        <label key={k} className="block text-xs font-medium">{l}<input required type={k === 'token' ? 'password' : 'text'} autoComplete="off" className={input} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></label>
      ))}
      <button className="w-full rounded-lg bg-forest py-2.5 text-sm font-medium text-white">Sign in</button>
      <p role="status" className="text-xs text-red-600">{msg}</p>
      <p className="text-xs text-neutral-500">Token එක මේ browser tab එකේ විතරක් තියෙනවා. Tab එක වැහුවම මැකෙනවා.</p>
    </form>
  )
}

function Editor({ auth, onLogout }) {
  const [data, setData] = useState(null)
  const [sha, setSha] = useState('')
  const [tab, setTab] = useState('destinations')
  const [dirty, setDirty] = useState(false)
  const [msg, setMsg] = useState('')
  const [busy, setBusy] = useState(false)
  const load = async () => {
    try { const f = await gh(auth, `/contents/${FILE}?ref=${encodeURIComponent(auth.branch)}`); setData(withDefaults(JSON.parse(fromB64(f.content)))); setSha(f.sha); setDirty(false); setMsg('') } catch (e) { setMsg(e.message) }
  }
  useEffect(() => { load() }, [])
  useEffect(() => { const warn = (e) => { if (dirty) e.preventDefault() }; addEventListener('beforeunload', warn); return () => removeEventListener('beforeunload', warn) }, [dirty])
  const save = async () => {
    setBusy(true)
    try {
      const content = toB64(new TextEncoder().encode(JSON.stringify(data, null, 2) + '\n'))
      const r = await gh(auth, `/contents/${FILE}`, { method: 'PUT', body: JSON.stringify({ message: 'Update site content from admin', content, sha, branch: auth.branch }) })
      setSha(r.content.sha); setDirty(false); setMsg('Save වුණා ✓ මිනිත්තු 1–3 කින් site එක update වෙයි (repo එකේ Actions tab එක බලන්න).')
    } catch (e) { setMsg(e.message) }
    setBusy(false)
  }
  return (
    <div className="mx-auto max-w-3xl p-4">
      <header className="sticky top-0 z-10 -mx-4 bg-ivory/95 px-4 pb-3 pt-2">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="mr-auto text-lg font-semibold text-forest">WAYU Admin</h1>
          <a className={small} href="../" target="_blank" rel="noreferrer">View site</a>
          <button className={small} onClick={() => (!dirty || confirm('Save නොකළ වෙනස්කම් නැති වෙයි. Reload කරන්නද?')) && load()}>Reload</button>
          <button className={small} onClick={() => { store.set(null); onLogout() }}>Sign out</button>
          <button disabled={!dirty || busy} onClick={save} className="rounded-lg bg-orange px-4 py-1.5 text-sm font-medium text-white disabled:opacity-40">{busy ? 'Saving…' : 'Save'}</button>
        </div>
        {msg && <p role="status" className="mt-2 rounded-lg bg-sage p-2 text-xs">{msg}</p>}
        {data && <nav className="mt-3 flex gap-2 overflow-x-auto">{Object.keys(data).map((k) => <button key={k} onClick={() => setTab(k)} className={`${small} shrink-0 ${tab === k ? '!border-forest !bg-forest text-white' : ''}`}>{label(k)}</button>)}</nav>}
      </header>
      {data && <Field key={tab} name={tab} value={data[tab]} auth={auth} notify={setMsg} onChange={(v) => { setData((d) => ({ ...d, [tab]: v })); setDirty(true) }} />}
    </div>
  )
}

function Admin() {
  const [auth, setAuth] = useState(store.get)
  return auth ? <Editor auth={auth} onLogout={() => setAuth(null)} /> : <Login onLogin={setAuth} />
}
createRoot(document.getElementById('root')).render(<Admin />)
