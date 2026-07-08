import Nav from './components/Nav'
import Boot from './components/Boot'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScanSweep from './components/ScanSweep'

/* Single-page scroll narrative: hero → about → experience → projects →
   skills → contact. The 1px vertical rule down the left gutter is "the
   trail" — every section attaches to it as an entry in one continuous log. */
export default function App() {
  return (
    <>
      <Boot />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <ScanSweep />
      <main>
        <Hero />
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          {/* the audit-trail gutter rule (desktop only) */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-8 hidden w-px bg-line md:block"
          />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  )
}
