import { Link } from 'react-router-dom'
import Card from '../components/Card'
import StatusBadge from '../components/StatusBadge'
import { documents, stats, formatAmount } from '../data/documents'

export default function Dashboard() {
  const invoices = documents.filter(doc => doc.type === 'Invoice')
  return (
    <div className="container-shell py-8 sm:py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Dashboard</h1>
          <p className="mt-2 text-muted">Track documents and verifications that need attention.</p>
          <p className="mt-2 text-xs text-muted">Sample data for the frontend prototype.</p>
        </div>
        <Link to="/documents" className="button-secondary">View documents →</Link>
      </div>
      <section aria-label="Overview" className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(item => <Card key={item.title} {...item} />)}
      </section>
      <section aria-labelledby="recent-title" className="mt-9">
        <h2 id="recent-title" className="section-title">Recent verifications</h2>
        <p className="mt-1 text-sm text-muted">Latest invoice checks and their review status.</p>
        <div className="panel mt-4 overflow-hidden">
          <div className="hidden overflow-x-auto sm:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-soft text-muted"><tr>{['Invoice ID','Supplier','Amount','Status'].map(label => <th key={label} scope="col" className="px-5 py-3 font-semibold">{label}</th>)}</tr></thead>
              <tbody>{invoices.map(item => <tr key={item.id} className="border-t border-line"><td className="px-5 py-4 font-medium">{item.id}</td><td className="px-5 py-4">{item.supplier}</td><td className="px-5 py-4">{formatAmount(item.amount)}</td><td className="px-5 py-4"><StatusBadge status={item.status}/></td></tr>)}</tbody>
            </table>
          </div>
          <ul className="divide-y divide-line sm:hidden">{invoices.map(item => <li key={item.id} className="p-4"><div className="flex flex-wrap items-start justify-between gap-2"><span className="font-semibold">{item.id}</span><StatusBadge status={item.status}/></div><p className="mt-1 text-sm text-muted">{item.supplier}</p><p className="mt-2 text-sm font-medium">{formatAmount(item.amount)}</p></li>)}</ul>
        </div>
      </section>
    </div>
  )
}
