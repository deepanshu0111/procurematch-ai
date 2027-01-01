import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-line bg-white">
      <div className="container-shell flex flex-col gap-4 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2027 ProcureMatch AI</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/" className="hover:text-navy">Home</Link>
          <Link to="/documents" className="hover:text-navy">Documents</Link>
          <a href="https://github.com/deepanshu0111/procurematch-ai" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-navy"><span className="rounded-full bg-navy px-2 py-1 text-xs font-bold text-white" aria-hidden="true">GH</span> GitHub</a>
        </nav>
      </div>
    </footer>
  )
}
