import { useState } from 'react'

const KLAVIYO_LIST_ID = 'U26KHc'
const KLAVIYO_API_KEY = 'WA6kHG'

// ─── Helpers ────────────────────────────────────────────────
function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate()
}
function getFirstDayOfMonth(year, month) {
  const d = new Date(year, month, 1).getDay()
  return (d + 6) % 7
}
function toDateStr(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
}
function parseDate(str) {
  if (!str) return null
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}
function formatDisplay(str) {
  if (!str) return ''
  return parseDate(str).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]
const DAY_LABELS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

// ─── Field ───────────────────────────────────────────────────
function Field({ label, id, type = 'text', value, onChange, required }) {
  return (
    <div className="flex flex-col gap-1 w-full">
      <label htmlFor={id} className="text-[10px] tracking-[0.18em] uppercase text-black font-medium">
        {label}{required && '*'}
      </label>
      <input
        id={id} type={type} value={value}
        onChange={e => onChange(e.target.value)}
        required={required}
        className="border-0 border-b border-black bg-transparent text-black text-sm py-1 outline-none focus:border-black w-full"
      />
    </div>
  )
}

// ─── Dropdown ────────────────────────────────────────────────
function Dropdown({ label, options, value, onChange }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative w-full">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between border-b border-black py-1 text-left"
      >
        <span className="text-[10px] tracking-[0.18em] uppercase text-black font-medium">
          {value || label}
        </span>
        <span className="text-black text-xs ml-2">{open ? '∧' : '∨'}</span>
      </button>
      {open && (
        <div className="absolute left-0 right-0 top-full bg-white border border-black z-20 shadow-lg">
          {options.map(opt => (
            <button
              key={opt} type="button"
              onClick={() => { onChange(opt); setOpen(false) }}
              className={`w-full text-left px-4 py-2 text-[10px] tracking-[0.16em] uppercase hover:bg-black hover:text-white transition-colors ${value === opt ? 'bg-black text-white' : 'text-black'}`}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Calendar — date range picker ────────────────────────────
function Calendar({ startDate, endDate, onRangeChange }) {
  const today = new Date(); today.setHours(0, 0, 0, 0)
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() })
  const [hovering, setHovering] = useState(null)
  const { year, month } = view

  const daysInMonth = getDaysInMonth(year, month)
  const firstDay = getFirstDayOfMonth(year, month)

  const prev = () => setView(v => ({
    year: v.month === 0 ? v.year - 1 : v.year,
    month: v.month === 0 ? 11 : v.month - 1,
  }))
  const next = () => setView(v => ({
    year: v.month === 11 ? v.year + 1 : v.year,
    month: v.month === 11 ? 0 : v.month + 1,
  }))

  const isPast = (day) => new Date(year, month, day) < today

  const handleClick = (day) => {
    if (isPast(day)) return
    const clicked = toDateStr(year, month, day)
    if (!startDate || (startDate && endDate) || clicked < startDate) {
      onRangeChange(clicked, '')
    } else if (clicked === startDate) {
      onRangeChange('', '')
    } else {
      onRangeChange(startDate, clicked)
    }
  }

  const getStatus = (day) => {
    const ds = toDateStr(year, month, day)
    const start = startDate
    const end = endDate || (hovering && startDate && !endDate && hovering > startDate ? hovering : null)
    if (ds === start && ds === end) return 'single'
    if (ds === start) return 'start'
    if (ds === end) return 'end'
    if (start && end && ds > start && ds < end) return 'in-range'
    return 'none'
  }

  const cells = []
  for (let i = 0; i < firstDay; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <div className="w-full select-none">
      <div className="flex items-center justify-between mb-4">
        <button type="button" onClick={prev} className="text-black px-2 text-sm hover:opacity-60 transition">◀</button>
        <span className="text-[11px] tracking-[0.22em] uppercase font-semibold text-black">
          {MONTH_NAMES[month]} {year}
        </span>
        <button type="button" onClick={next} className="text-black px-2 text-sm hover:opacity-60 transition">▶</button>
      </div>
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map((d, i) => (
          <div key={i} className="text-center text-[9px] tracking-widest uppercase text-black/40 pb-1">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((day, idx) => {
          if (!day) return <div key={idx} />
          const past = isPast(day)
          const ds = toDateStr(year, month, day)
          const status = getStatus(day)
          const inHoverRange = !endDate && startDate && hovering && hovering > startDate
            && ds > startDate && ds <= hovering
          return (
            <div
              key={idx}
              className={`
                relative flex items-center justify-center h-8
                ${status === 'in-range' || inHoverRange ? 'bg-black/8' : ''}
                ${status === 'start' ? 'bg-black/8 rounded-l-sm' : ''}
                ${status === 'end' ? 'bg-black/8 rounded-r-sm' : ''}
              `}
            >
              <button
                type="button"
                disabled={past}
                onClick={() => handleClick(day)}
                onMouseEnter={() => setHovering(ds)}
                onMouseLeave={() => setHovering(null)}
                className={`
                  w-8 h-8 flex items-center justify-center text-[11px] rounded-sm transition-all duration-150 z-10 relative
                  ${status === 'start' || status === 'end' || status === 'single' ? 'bg-black text-white' : ''}
                  ${status === 'none' && !past ? 'text-black hover:bg-black/10 cursor-pointer' : ''}
                  ${status === 'in-range' && !past ? 'text-black cursor-pointer' : ''}
                  ${past ? 'text-black/20 cursor-default' : ''}
                `}
              >
                {day}
              </button>
            </div>
          )
        })}
      </div>
      <div className="mt-5 border-t border-black/10 pt-4 text-center">
        {!startDate && (
          <p className="text-[9px] tracking-[0.18em] uppercase text-black/40">
            Click a date to set your start date
          </p>
        )}
        {startDate && !endDate && (
          <p className="text-[9px] tracking-[0.18em] uppercase text-black/40">
            Now click an end date
          </p>
        )}
        {startDate && endDate && (
          <p className="text-[10px] tracking-[0.16em] uppercase text-black font-semibold">
            {formatDisplay(startDate)} → {formatDisplay(endDate)}
          </p>
        )}
      </div>
    </div>
  )
}

// ─── Main Component ──────────────────────────────────────────
export default function Reserve() {
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    contactNumber: '',
    emailAddress: '',
    currentVehicle: '',
    acquisitionMethod: '',
    decisionTimeline: '',
    areaOfInterest: '',
    testDriveStart: '',
    testDriveEnd: '',
  })
  const [status, setStatus] = useState('idle')

  const set = (key) => (val) => setForm(f => ({ ...f, [key]: val }))
  const setRange = (s, e) => setForm(f => ({ ...f, testDriveStart: s, testDriveEnd: e }))

  // ── ONLY CHANGED SECTION ────────────────────────────────────
  const handleSubmit = async (ev) => {
    ev.preventDefault()
    if (!form.testDriveStart || !form.testDriveEnd) {
      alert('Please select a start and end date for your test drive.')
      return
    }
    setStatus('submitting')

    const dateRange = `${formatDisplay(form.testDriveStart)} – ${formatDisplay(form.testDriveEnd)}`

    try {
      // ✅ Client-side endpoint — works from the browser, no CORS errors
      const res = await fetch(
        `https://a.klaviyo.com/client/subscriptions/?company_id=${KLAVIYO_API_KEY}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            revision: '2024-02-15',
          },
          body: JSON.stringify({
            data: {
              type: 'subscription',
              attributes: {
                profile: {
                  data: {
                    type: 'profile',
                    attributes: {
                      email: form.emailAddress,
                      first_name: form.firstName,
                      last_name: form.lastName,
                      phone_number: form.contactNumber,
                      properties: {
                        current_vehicle: form.currentVehicle,
                        acquisition_method: form.acquisitionMethod,
                        decision_timeline: form.decisionTimeline,
                        area_of_interest: form.areaOfInterest,
                        test_drive_start: form.testDriveStart,
                        test_drive_end: form.testDriveEnd,
                        test_drive_period: dateRange,
                      },
                    },
                  },
                },
              },
              relationships: {
                list: { data: { type: 'list', id: KLAVIYO_LIST_ID } },
              },
            },
          }),
        }
      )

      if (!res.ok) throw new Error(await res.text())
      setStatus('success')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }
  // ── END OF CHANGED SECTION ──────────────────────────────────

  if (status === 'success') {
    return (
      <section className="w-full bg-white py-24 px-6 flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-black text-3xl md:text-5xl font-bold tracking-[0.08em] uppercase text-center mb-4">
          Your adventure is confirmed.
        </h2>
        <p className="text-black/60 text-sm tracking-widest uppercase text-center max-w-md">
          Check your inbox — a confirmation is on its way. We look forward to welcoming you.
        </p>
      </section>
    )
  }

  return (
    <section className="w-full bg-white py-20 px-10 md:px-12">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-black text-2xl md:text-4xl font-bold tracking-[0.08em] uppercase text-center mb-14">
          Reserve your weekend to remember
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10">

            {/* LEFT */}
            <div className="flex flex-col gap-8">
              <div className="grid grid-cols-2 gap-6">
                <Field label="First Name" id="firstName" value={form.firstName} onChange={set('firstName')} required />
                <Field label="Last Name" id="lastName" value={form.lastName} onChange={set('lastName')} required />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <Field label="Contact Number" id="contactNumber" type="tel" value={form.contactNumber} onChange={set('contactNumber')} required />
                <Field label="Email Address" id="emailAddress" type="email" value={form.emailAddress} onChange={set('emailAddress')} required />
              </div>
              <Field label="What is your current vehicle" id="currentVehicle" value={form.currentVehicle} onChange={set('currentVehicle')} />
              <Dropdown
                label="How do you typically acquire a vehicle"
                options={['Outright Purchase (Cash or Transfer)', 'Corporate / Company Vehicle', 'Financing or Leasing']}
                value={form.acquisitionMethod}
                onChange={set('acquisitionMethod')}
              />
              <Dropdown
                label="What best describes your decision timeline"
                options={[
                  'Ready to make a decision this quarter',
                  'Actively evaluating options. Within 6 months.',
                  'Early research. Within the year.',
                  'Not immediate. But keen on experiencing it.',
                ]}
                value={form.decisionTimeline}
                onChange={set('decisionTimeline')}
              />
              <Dropdown
                label="Which aspect of the AVATR 11 interests you most?"
                options={['The Design and Presence', 'Intelligent Driving Technology', 'Luxury Cabin', 'EV Powertrain']}
                value={form.areaOfInterest}
                onChange={set('areaOfInterest')}
              />
            </div>

            {/* RIGHT — Calendar */}
            <div className="flex flex-col items-center justify-start pt-2">
              <Calendar
                startDate={form.testDriveStart}
                endDate={form.testDriveEnd}
                onRangeChange={setRange}
              />
            </div>

          </div>

          <div className="flex justify-center mt-14">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="border border-black text-black text-[11px] tracking-[0.22em] uppercase px-12 py-4 hover:bg-black hover:text-white transition-all duration-300 disabled:opacity-40"
            >
              {status === 'submitting' ? 'Submitting…' : 'Adventure Starts Here'}
            </button>
          </div>

          {status === 'error' && (
            <p className="text-center text-red-600 text-xs tracking-widest mt-4 uppercase">
              Something went wrong. Please try again or contact us directly.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}