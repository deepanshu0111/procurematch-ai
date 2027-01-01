const colors = {
  'Needs review': 'bg-amber-100 text-amber-900',
  'Matched': 'bg-blue-100 text-blue-800',
  'Approved': 'bg-emerald-100 text-emerald-800',
  'Pending': 'bg-slate-100 text-slate-700',
}

export default function StatusBadge({ status }) {
  return <span className={'inline-block rounded-full px-2.5 py-1 text-xs font-medium ' + (colors[status] ?? colors.Pending)}>{status}</span>
}
