import Hero from '../components/Hero'
import Card from '../components/Card'

const features = [
  { title: 'PO & invoice matching', description: 'Compare invoice line items, quantities and totals with the original purchase order.', icon: '≋', action: { to: '/documents', label: 'View documents' } },
  { title: 'Discrepancy detection', description: 'Flag differences in prices, quantities and other key fields before approval.', icon: '!', action: { to: '/dashboard', label: 'View dashboard' } },
  { title: 'Approval workflow', description: 'Keep track of documents that are matched, pending review or approved.', icon: '✓', action: { to: '/dashboard', label: 'View status' } },
]

export default function Home() {
  return (
    <div className="container-shell py-8 sm:py-12">
      <Hero />
      <section aria-labelledby="features" className="mt-8 sm:mt-10">
        <h2 id="features" className="section-title mb-5">How it works</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(feature => <Card key={feature.title} {...feature} />)}
        </div>
      </section>
    </div>
  )
}
