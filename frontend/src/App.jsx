import { useEffect } from 'react'
import { Routes, Route, useLocation, Link } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import Documents from './pages/Documents'
import Login from './pages/Login'

const titles = { '/': 'Home', '/dashboard': 'Dashboard', '/documents': 'Documents', '/login': 'Login' }

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = (titles[pathname] || 'Page not found') + ' | ProcureMatch AI'
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/dashboard" element={<Dashboard/>}/>
          <Route path="/documents" element={<Documents/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="*" element={<section className="container-shell py-14"><h1 className="section-title">Page not found</h1><Link className="button-primary mt-4" to="/">Back to Home</Link></section>}/>
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
