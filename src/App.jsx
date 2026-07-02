import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import MatrixRain from './components/MatrixRain'
import Scanlines from './components/Scanlines'
import PageTransition from './components/PageTransition'
import { ToastProvider } from './components/AchievementToast'
import Home from './pages/Home'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import Resume from './pages/Resume'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    // Keyed by pathname so every route change remounts through the
    // "level load" enter transition (fadeUp + scan-wipe + decrypt text).
    <PageTransition key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </PageTransition>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <MatrixRain />
        <div className="relative z-[1] flex min-h-screen flex-col">
          <ScrollToTop />
          <Navbar />
          <div className="flex-1">
            <AnimatedRoutes />
          </div>
          <Footer />
        </div>
        <Scanlines />
      </ToastProvider>
    </BrowserRouter>
  )
}
