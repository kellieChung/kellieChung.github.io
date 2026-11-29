import { Link, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import { lazy, Suspense } from 'react'
const ProjectPage = lazy(() => import('./pages/ProjectPage'))

export default function App() {
  return (
    <>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/project/:id" element={<Suspense fallback={<main className="page">Loading…</main>}><ProjectPage /></Suspense>} />
      <Route path="*" element={<main className="page"><h1>Fighter not found</h1><Link to="/">Back to Select</Link></main>} />
    </Routes>
    <footer className="site-footer">
      UI art: <a href="https://doboui.itch.io/">Cozy UI Pack by doboui</a> (itch.io).
    </footer>
    </>
  )
}
