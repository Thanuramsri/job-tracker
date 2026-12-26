import { useEffect, useState } from 'react'

const STATUSES = ['APPLIED', 'INTERVIEW', 'OFFER', 'REJECTED']
const EMPTY = { company: '', role: '', status: 'APPLIED', appliedOn: '' }
const API = '/api/applications'
const label = s => s[0] + s.slice(1).toLowerCase()

async function request(url, method = 'GET', body) {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body)
  })
  if (!res.ok) throw new Error(`Request failed (${res.status}). Check the backend terminal.`)
  return res.status === 204 ? null : res.json()
}

export default function App() {
  const [apps, setApps] = useState([])
  const [form, setForm] = useState(EMPTY)
  const [filter, setFilter] = useState('')
  const [error, setError] = useState('')

  const load = () => request(API).then(setApps)
  const run = action => action.then(load).then(() => setError('')).catch(e => setError(e.message))
  useEffect(() => { run(Promise.resolve()) }, [])

  function save(e) {
    e.preventDefault()
    const { id, ...data } = form
    run(request(id ? `${API}/${id}` : API, id ? 'PUT' : 'POST', data).then(() => setForm(EMPTY)))
  }
  const field = name => ({ value: form[name] || '', onChange: e => setForm({ ...form, [name]: e.target.value }) })
  const shown = apps.filter(a => !filter || a.status === filter)

  return (
    <main>
      <h1>Job applications</h1>
      {error && <p className="error">{error}</p>}
      <form onSubmit={save}>
        <input placeholder="Company" required {...field('company')} />
        <input placeholder="Role" required {...field('role')} />
        <select aria-label="Status" {...field('status')}>
          {STATUSES.map(s => <option key={s} value={s}>{label(s)}</option>)}
        </select>
        <input type="date" aria-label="Applied on" {...field('appliedOn')} />
        <button>{form.id ? 'Save changes' : 'Add application'}</button>
        {form.id && <button type="button" onClick={() => setForm(EMPTY)}>Cancel</button>}
      </form>

      <nav>
        {['', ...STATUSES].map(s => (
          <button key={s} className={filter === s ? 'active' : ''} onClick={() => setFilter(s)}>
            {s ? label(s) : 'All'} ({s ? apps.filter(a => a.status === s).length : apps.length})
          </button>
        ))}
      </nav>

      {shown.length === 0 && <p>No applications here yet. Add one above.</p>}
      <ul>
        {shown.map(a => (
          <li key={a.id} className={a.status}>
            <div><strong>{a.company}</strong><br />{a.role}{a.appliedOn && `, ${a.appliedOn}`}</div>
            <span>{label(a.status)}</span>
            <button onClick={() => setForm(a)}>Edit</button>
            <button onClick={() => confirm(`Delete ${a.company}?`) && run(request(`${API}/${a.id}`, 'DELETE'))}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  )
}
