// Second development stage: the shared layout and landing page are implemented.
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'

function ComingNext() {
  return <section className="container-shell py-12"><h1 className="section-title">Workspace</h1><p className="mt-2 text-muted">The page layout will be added in the next stage.</p></section>
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar/>
      <main className="flex-1"><Routes><Route path="/" element={<Home/>}/><Route path="*" element={<ComingNext/>}/></Routes></main>
      <Footer/>
    </div>
  )
}
