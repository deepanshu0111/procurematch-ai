import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const items = [
  { label: 'Home', to: '/' },
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Documents', to: '/documents' },
  { label: 'Login', to: '/login' },
]

function linkClass({ isActive }) {
  return 'rounded-md px-3 py-2 text-sm font-medium transition-colors ' +
    (isActive ? 'bg-soft text-navy font-semibold' : 'text-muted hover:bg-slate-100 hover:text-ink')
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="border-b border-line bg-white">
      <div className="container-shell flex min-h-19 items-center justify-between gap-4 py-3">
        <Link to="/" className="flex shrink-0 items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="40" height="40" className="size-9 sm:size-10" />
          <span className="text-lg font-bold tracking-tight">ProcureMatch <span className="text-navy">AI</span></span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-2 md:flex">
          {items.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>{item.label}</NavLink>)}
        </nav>
        <span className="hidden size-9 items-center justify-center rounded-full border border-line text-sm font-semibold text-navy md:flex" aria-hidden="true">PM</span>
        <button className="rounded-lg border border-line px-3 py-2 text-sm md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>
      </div>
      {open && <nav id="mobile-nav" aria-label="Mobile navigation" className="container-shell flex flex-col gap-1 border-t border-line pb-4 pt-2 md:hidden">
        {items.map(item => <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass} onClick={() => setOpen(false)}>{item.label}</NavLink>)}
      </nav>}
    </header>
  )
}
