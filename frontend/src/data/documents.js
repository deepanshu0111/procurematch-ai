// Fictional demonstration records only; no supplier or invoice data is live.
export const documents = [
  { id: 'INV-1048', type: 'Invoice', supplier: 'Northline Office Supply', amount: 5100, date: '2026-05-12', status: 'Needs review' },
  { id: 'PO-2081', type: 'Purchase order', supplier: 'Northline Office Supply', amount: 4800, date: '2026-05-10', status: 'Needs review' },
  { id: 'INV-1047', type: 'Invoice', supplier: 'Cedar Industrial Co.', amount: 2340, date: '2026-05-09', status: 'Matched' },
  { id: 'PO-2079', type: 'Purchase order', supplier: 'Cedar Industrial Co.', amount: 2340, date: '2026-05-08', status: 'Matched' },
  { id: 'INV-1046', type: 'Invoice', supplier: 'Summit Packaging', amount: 870, date: '2026-05-07', status: 'Approved' },
  { id: 'INV-1045', type: 'Invoice', supplier: 'Harbor Safety Goods', amount: 1420, date: '2026-05-06', status: 'Pending' },
  { id: 'PO-2076', type: 'Purchase order', supplier: 'Westbrook Materials', amount: 3260, date: '2026-05-05', status: 'Matched' },
  { id: 'INV-1044', type: 'Invoice', supplier: 'Westbrook Materials', amount: 3260, date: '2026-05-05', status: 'Matched' },
]

export const stats = [
  { title: 'Purchase orders', value: '24', description: 'Uploaded purchase orders' },
  { title: 'Invoices', value: '28', description: 'Uploaded invoices' },
  { title: 'Matched documents', value: '19', description: 'Verified document pairs' },
  { title: 'Pending reviews', value: '6', description: 'Verifications to review' },
]

export const formatAmount = amount => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
