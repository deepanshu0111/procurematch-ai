import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Login() {
  const [message, setMessage] = useState('')
  return (
    <div className="container-shell flex justify-center py-12 sm:py-16">
      <section className="panel w-full max-w-md p-6 sm:p-8" aria-labelledby="login-heading">
        <h1 id="login-heading" className="text-3xl font-bold tracking-tight">Log in</h1>
        <p className="mt-2 text-sm text-muted">Access your ProcureMatch workspace.</p>
        <p className="mt-4 rounded-md bg-soft p-3 text-xs text-muted">Frontend preview only. Use fictional information; real authentication is not connected.</p>
        <form className="mt-6 space-y-4" onSubmit={event => { event.preventDefault(); setMessage('This is a frontend demo. No login request was sent.') }}>
          <label className="block text-sm font-medium">Email<input type="email" className="field mt-1" placeholder="you@example.com" required autoComplete="off"/></label>
          <label className="block text-sm font-medium">Password<input type="password" className="field mt-1" placeholder="Demo password" required autoComplete="off"/></label>
          <label className="block text-sm font-medium">Account role<select className="field mt-1" required defaultValue=""><option value="" disabled>Select a role</option><option>Buyer</option><option>Approver</option><option>Administrator</option></select></label>
          <button type="submit" className="button-primary w-full">Log in</button>
          {message && <p className="text-sm text-navy" role="status">{message}</p>}
        </form>
        <p className="mt-5 text-center text-sm text-muted">New to ProcureMatch? <button type="button" className="font-semibold text-navy hover:underline" onClick={() => setMessage('Sign-up will be enabled when authentication is implemented.')}>Sign up</button></p>
        <Link to="/" className="mt-3 block text-center text-sm text-navy hover:underline">Back to Home</Link>
      </section>
    </div>
  )
}
