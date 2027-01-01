import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="panel relative isolate overflow-hidden px-5 py-14 text-center sm:px-12 sm:py-18">
      <div className="absolute inset-x-0 top-0 h-1 bg-navy" aria-hidden="true"></div>
      <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-6xl">
        AI-powered invoice verification
      </h1>
      <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted sm:text-lg">
        Match purchase orders to invoices, identify discrepancies and organise document approvals in one workspace.
      </p>
      <Link to="/dashboard" className="button-primary mt-8">Get started <span aria-hidden="true">→</span></Link>
    </section>
  )
}
