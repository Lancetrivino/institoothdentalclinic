import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Logo from '../components/Logo'
import {
  addBlockedDate,
  adminIsSignedIn,
  adminSignIn,
  adminSignOut,
  deleteBooking,
  getBlockedDates,
  listBookings,
  removeBlockedDate,
  updateBookingStatus,
} from '../lib/bookingStore'
import { notifyPatient } from '../lib/notify'
import { formatDate, formatTime, toDateKey } from '../lib/slots'

// Statuses that email the patient. pending, done and no-show don't.
const EMAIL_ON = ['confirmed', 'cancelled']

const STATUSES = ['pending', 'confirmed', 'done', 'no-show', 'cancelled']
const badge = {
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-ice text-brand',
  done: 'bg-emerald-100 text-emerald-800',
  'no-show': 'bg-zinc-200 text-zinc-700',
  cancelled: 'bg-red-100 text-red-700',
}

function SignIn({ onSignedIn }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    const next = {}
    if (!email.trim()) next.email = 'Enter your staff email.'
    if (!password) next.password = 'Enter your password.'
    setErrors(next)
    if (Object.keys(next).length) return
    setBusy(true)
    try {
      await adminSignIn(email, password)
      onSignedIn()
    } catch (err) {
      setErrors({ form: err.message })
      setBusy(false)
    }
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream px-5">
      <form onSubmit={submit} noValidate className="w-full max-w-sm rounded-3xl border border-line bg-white p-8">
        <Logo />
        <h1 className="mt-8 text-[30px]">Staff sign in</h1>
        <p className="mt-2 text-[14px] text-muted">For clinic staff only.</p>
        <label htmlFor="em" className="label mt-6">Email</label>
        <input
          id="em"
          type="email"
          autoComplete="username"
          className="field"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setErrors({}) }}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'em-err' : undefined}
          autoFocus
        />
        {errors.email && <p id="em-err" className="mt-1.5 text-[13px] font-medium text-red-700">{errors.email}</p>}
        <label htmlFor="pw" className="label mt-4">Password</label>
        <input
          id="pw"
          type="password"
          autoComplete="current-password"
          className="field"
          value={password}
          onChange={(e) => { setPassword(e.target.value); setErrors({}) }}
          aria-invalid={Boolean(errors.password)}
          aria-describedby={errors.password ? 'pw-err' : undefined}
        />
        {errors.password && <p id="pw-err" className="mt-1.5 text-[13px] font-medium text-red-700">{errors.password}</p>}
        {errors.form && <p role="alert" className="mt-4 rounded-xl bg-red-50 p-3 text-[14px] font-medium text-red-700">{errors.form}</p>}
        <button className="btn-primary mt-6 w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  )
}

function Dashboard({ onSignOut }) {
  const [bookings, setBookings] = useState([])
  const [blocked, setBlocked] = useState([])
  const [filter, setFilter] = useState('upcoming')
  const [newBlock, setNewBlock] = useState({ date: '', reason: '' })
  const [blockError, setBlockError] = useState('')
  const [actionError, setActionError] = useState('')
  const today = toDateKey(new Date())

  const refresh = useCallback(async () => {
    try {
      const [b, d] = await Promise.all([listBookings(), getBlockedDates()])
      setBookings(b)
      setBlocked(d)
    } catch (err) {
      setActionError(err.message)
    }
  }, [])

  // Runs a change, shows a short message if it fails, and always reloads the list.
  const act = async (fn) => {
    setActionError('')
    try {
      await fn()
    } catch (err) {
      setActionError(err.message)
    }
    refresh()
  }
  useEffect(() => { refresh() }, [refresh])

  const shown = useMemo(() => {
    if (filter === 'today') return bookings.filter((b) => b.date === today)
    if (filter === 'upcoming') return bookings.filter((b) => b.date >= today && b.status !== 'cancelled')
    if (filter === 'pending') return bookings.filter((b) => b.status === 'pending')
    return [...bookings].reverse()
  }, [bookings, filter, today])

  const counts = {
    today: bookings.filter((b) => b.date === today && b.status !== 'cancelled').length,
    pending: bookings.filter((b) => b.status === 'pending').length,
    upcoming: bookings.filter((b) => b.date >= today && b.status !== 'cancelled').length,
  }

  // Per-row note after an email attempt, and which (booking, status) emails already went out
  // so picking the same status again never sends a second email.
  const [emailNotes, setEmailNotes] = useState({})
  const emailed = useRef(new Set())

  const setStatus = async (b, status) => {
    setActionError('')
    try {
      await updateBookingStatus(b.id, status) // save first; email only after it succeeded
    } catch (err) {
      setActionError(err.message)
      refresh()
      return
    }
    refresh()
    const key = `${b.id}:${status}`
    if (!EMAIL_ON.includes(status) || emailed.current.has(key)) return
    emailed.current.add(key)
    const ok = await notifyPatient(b, status)
    if (!ok) emailed.current.delete(key) // allow a retry by picking the status again
    setEmailNotes((n) => ({ ...n, [b.id]: ok }))
  }
  const remove = (b) => {
    if (window.confirm(`Delete ${b.patientName || b.name}'s booking? This can't be undone.`)) act(() => deleteBooking(b.id))
  }
  const block = async (e) => {
    e.preventDefault()
    if (!newBlock.date) return setBlockError('Pick a date to block.')
    setBlockError('')
    try {
      await addBlockedDate(newBlock.date, newBlock.reason.trim())
      setNewBlock({ date: '', reason: '' })
    } catch (err) {
      setBlockError(err.message)
    }
    refresh()
  }

  const tabs = [
    ['upcoming', `Upcoming (${counts.upcoming})`],
    ['today', `Today (${counts.today})`],
    ['pending', `Needs confirming (${counts.pending})`],
    ['all', 'All'],
  ]

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-line bg-white">
        <div className="container-x flex h-[72px] items-center justify-between">
          <Logo />
          <div className="flex items-center gap-4">
            <span className="hidden text-[14px] font-semibold text-muted sm:inline">Booking dashboard</span>
            <button onClick={onSignOut} className="btn-secondary !px-4 !py-2 text-[14px]">Sign out</button>
          </div>
        </div>
      </header>

      <main className="container-x py-10">
        {actionError && (
          <p role="alert" className="mb-6 flex items-start justify-between gap-4 rounded-2xl bg-red-50 p-4 text-[14px] font-medium text-red-700">
            {actionError}
            <button onClick={() => setActionError('')} className="shrink-0 font-semibold underline">Dismiss</button>
          </p>
        )}

        <div className="grid grid-cols-3 gap-4">
          {[['Today', counts.today], ['Needs confirming', counts.pending], ['Upcoming', counts.upcoming]].map(([l, n]) => (
            <div key={l} className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <p className="text-[13px] text-muted">{l}</p>
              <p className="mt-1 font-serif text-[32px] text-navy">{n}</p>
            </div>
          ))}
        </div>

        <section className="mt-10">
          <div className="flex flex-wrap gap-2" role="tablist">
            {tabs.map(([k, l]) => (
              <button
                key={k}
                role="tab"
                aria-selected={filter === k}
                onClick={() => setFilter(k)}
                className={`rounded-full px-4 py-2 text-[14px] font-semibold ${filter === k ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-line'}`}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="mt-5 overflow-x-auto rounded-2xl bg-white ring-1 ring-line">
            {shown.length === 0 ? (
              <p className="p-8 text-center text-[15px] text-muted">No bookings here yet.</p>
            ) : (
              <table className="w-full min-w-[820px] text-left text-[14px]">
                <thead className="border-b border-line text-[12px] uppercase tracking-[0.08em] text-muted">
                  <tr>
                    <th className="px-5 py-3 font-semibold">When</th>
                    <th className="px-5 py-3 font-semibold">Patient</th>
                    <th className="px-5 py-3 font-semibold">Service</th>
                    <th className="px-5 py-3 font-semibold">Notes</th>
                    <th className="px-5 py-3 font-semibold">Status</th>
                    <th className="px-5 py-3"><span className="sr-only">Actions</span></th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((b) => (
                    <tr key={b.id} className="border-b border-line last:border-0 align-top">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-navy">{formatDate(b.date)}</p>
                        <p className="text-muted">{formatTime(b.time)}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-semibold text-navy">{b.patientName || b.name}</p>
                        {b.patientName && (
                          <p className="text-[13px] text-muted">Booked by {b.name} ({b.relationship.toLowerCase()})</p>
                        )}
                        <a href={`tel:${b.phone}`} className="block text-brand">{b.phone}</a>
                        <a href={`mailto:${b.email}`} className="block text-muted">{b.email}</a>
                      </td>
                      <td className="px-5 py-4 text-ink">{b.service}</td>
                      <td className="max-w-[200px] px-5 py-4 text-muted">{b.notes || '—'}</td>
                      <td className="px-5 py-4">
                        <label className="sr-only" htmlFor={`st-${b.id}`}>Status</label>
                        <select
                          id={`st-${b.id}`}
                          value={b.status}
                          onChange={(e) => setStatus(b, e.target.value)}
                          className={`rounded-full px-3 py-1.5 text-[13px] font-semibold capitalize outline-none ${badge[b.status]}`}
                        >
                          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {b.id in emailNotes && (
                          <p role="status" className={`mt-1.5 text-[12px] font-medium ${emailNotes[b.id] ? 'text-brand' : 'text-red-700'}`}>
                            {emailNotes[b.id] ? 'Email sent to patient' : 'Couldn’t send the email — please text the patient.'}
                          </p>
                        )}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button onClick={() => remove(b)} className="text-[13px] font-semibold text-red-700 hover:underline">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-[380px_1fr]">
          <form onSubmit={block} className="rounded-2xl bg-white p-6 ring-1 ring-line">
            <h2 className="font-sans text-[18px] font-bold text-navy">Block a day</h2>
            <p className="mt-1 text-[14px] text-muted">Holidays or days off. Patients won’t be able to book these.</p>
            <label htmlFor="bd" className="label mt-5">Date</label>
            <input id="bd" type="date" min={today} className="field" value={newBlock.date} onChange={(e) => { setNewBlock((n) => ({ ...n, date: e.target.value })); setBlockError('') }} />
            {blockError && <p className="mt-1.5 text-[13px] font-medium text-red-700">{blockError}</p>}
            <label htmlFor="br" className="label mt-4">Reason (optional)</label>
            <input id="br" className="field" placeholder="Christmas Day" value={newBlock.reason} onChange={(e) => setNewBlock((n) => ({ ...n, reason: e.target.value }))} />
            <button className="btn-primary mt-5 w-full">Block this day</button>
          </form>
          <div className="rounded-2xl bg-white p-6 ring-1 ring-line">
            <h2 className="font-sans text-[18px] font-bold text-navy">Blocked days</h2>
            {blocked.length === 0 ? (
              <p className="mt-4 text-[14px] text-muted">No blocked days.</p>
            ) : (
              <ul className="mt-4 divide-y divide-line">
                {blocked.map((d) => (
                  <li key={d.date} className="flex items-center justify-between py-3">
                    <span>
                      <span className="font-semibold text-navy">{formatDate(d.date, { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                      {d.reason && <span className="ml-2 text-muted">· {d.reason}</span>}
                    </span>
                    <button onClick={() => act(() => removeBlockedDate(d.date))} className="text-[13px] font-semibold text-brand hover:underline">
                      Unblock
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default function Admin() {
  const [signedIn, setSignedIn] = useState(null) // null = still checking
  useEffect(() => {
    let alive = true
    adminIsSignedIn()
      .catch(() => false)
      .then((ok) => alive && setSignedIn(ok))
    return () => { alive = false }
  }, [])
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])
  if (signedIn === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream text-[15px] text-muted" role="status">
        Checking…
      </div>
    )
  }
  if (!signedIn) return <SignIn onSignedIn={() => setSignedIn(true)} />
  return <Dashboard onSignOut={async () => { await adminSignOut(); setSignedIn(false) }} />
}
