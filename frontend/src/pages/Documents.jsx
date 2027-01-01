import { useState } from 'react'
import StatusBadge from '../components/StatusBadge'
import { documents, formatAmount } from '../data/documents'

export default function Documents() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('All types')
  const [status, setStatus] = useState('All statuses')
  const [selected, setSelected] = useState(null)
  const [uploadInfo, setUploadInfo] = useState(false)
  const filtered = documents.filter(item =>
    (type === 'All types' || item.type === type) &&
    (status === 'All statuses' || item.status === status) &&
    (item.id + ' ' + item.supplier).toLowerCase().includes(query.toLowerCase())
  )
  return (
    <div className="container-shell py-8 sm:py-12">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Purchase orders and invoices</h1><p className="mt-2 text-muted">Manage and review documents in the verification workflow.</p></div>
        <button type="button" className="button-primary" onClick={() => setUploadInfo(!uploadInfo)}>+ Upload document</button>
      </div>
      {uploadInfo && <p role="status" className="mt-4 rounded-md border border-line bg-white p-3 text-sm">Document uploads will be connected to the backend in a later phase. This is a frontend prototype.</p>}
      <section aria-label="Document filters" className="panel mt-7 grid gap-3 p-4 sm:grid-cols-[2fr_1fr_1fr]">
        <label className="text-sm font-medium">Search<input className="field mt-1" placeholder="Document ID or supplier" value={query} onChange={event => setQuery(event.target.value)}/></label>
        <label className="text-sm font-medium">Document type<select className="field mt-1" value={type} onChange={event => setType(event.target.value)}>{['All types','Invoice','Purchase order'].map(v => <option key={v}>{v}</option>)}</select></label>
        <label className="text-sm font-medium">Status<select className="field mt-1" value={status} onChange={event => setStatus(event.target.value)}>{['All statuses','Needs review','Matched','Approved','Pending'].map(v => <option key={v}>{v}</option>)}</select></label>
      </section>
      <div className="panel mt-4 overflow-hidden">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-soft text-muted"><tr>{['Document ID','Supplier','Amount','Date','Status','Action'].map(label => <th key={label} scope="col" className="px-4 py-3 font-semibold">{label}</th>)}</tr></thead>
            <tbody>{filtered.map(item => <tr className="border-t border-line" key={item.id}><td className="px-4 py-4 font-medium">{item.id}</td><td className="px-4 py-4">{item.supplier}</td><td className="px-4 py-4">{formatAmount(item.amount)}</td><td className="whitespace-nowrap px-4 py-4">{item.date}</td><td className="px-4 py-4"><StatusBadge status={item.status}/></td><td className="px-4 py-4"><button className="font-semibold text-navy hover:underline" onClick={() => setSelected(item)}>View</button></td></tr>)}</tbody>
          </table>
        </div>
        <ul className="divide-y divide-line md:hidden">{filtered.map(item => <li key={item.id} className="p-4"><div className="flex flex-wrap justify-between gap-2"><span className="font-semibold">{item.id}</span><StatusBadge status={item.status}/></div><p className="mt-1 text-sm text-muted">{item.supplier} · {item.date}</p><div className="mt-2 flex justify-between text-sm"><span>{formatAmount(item.amount)}</span><button className="font-semibold text-navy" onClick={() => setSelected(item)}>View</button></div></li>)}</ul>
        {!filtered.length && <p className="p-6 text-center text-sm text-muted">No documents match the current filters.</p>}
      </div>
      <p className="mt-3 text-xs text-muted">Showing {filtered.length} of {documents.length} fictional sample documents.</p>
      {selected && <section aria-label="Selected document" className="panel mt-5 p-5">
        <div className="flex items-start justify-between gap-3"><h2 className="text-lg font-semibold">{selected.id} — document details</h2><button type="button" className="text-sm font-semibold text-navy" onClick={() => setSelected(null)}>Close</button></div>
        <p className="mt-2 text-sm text-muted">{selected.supplier} · {selected.type} · {formatAmount(selected.amount)}</p>
        {selected.status === 'Needs review' ? <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-900">Demo discrepancy: invoice INV-1048 is $300 higher than PO-2081 ($51 vs $48 per case for 100 cases). Human review is required.</p> : <p className="mt-3 text-sm">Current sample status: {selected.status}.</p>}
      </section>}
    </div>
  )
}
