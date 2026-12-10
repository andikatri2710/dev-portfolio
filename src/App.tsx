import { lazy, Suspense } from 'react'
import { BackToTop } from './components/BackToTop'
import { Background } from './components/Background'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { useLanguage } from './i18n/LanguageContext'

/**
 * Below-the-hero sections are code-split so the initial bundle only carries
 * the navbar + hero (the LCP path). Chunks start loading as soon as this
 * tree renders, and each section swaps in independently when ready.
 */
const ExplodedView = lazy(() =>
  import('./components/ExplodedView').then((module) => ({ default: module.ExplodedView })),
)
const About = lazy(() => import('./components/About').then((module) => ({ default: module.About })))
const Services = lazy(() =>
  import('./components/Services').then((module) => ({ default: module.Services })),
)
const Projects = lazy(() =>
  import('./components/Projects').then((module) => ({ default: module.Projects })),
)
const Skills = lazy(() =>
  import('./components/Skills').then((module) => ({ default: module.Skills })),
)
const AiSection = lazy(() =>
  import('./components/AiSection').then((module) => ({ default: module.AiSection })),
)
const Experience = lazy(() =>
  import('./components/Experience').then((module) => ({ default: module.Experience })),
)
const GithubSection = lazy(() =>
  import('./components/GithubSection').then((module) => ({ default: module.GithubSection })),
)
const Contact = lazy(() =>
  import('./components/Contact').then((module) => ({ default: module.Contact })),
)

export default function App() {
  const { s } = useLanguage()

  return (
    /* `isolate` keeps Background's negative z-index behind the content
       instead of behind the page itself. */
    <div className="relative isolate min-h-svh text-fg">
      <Background />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-contrast"
      >
        {s.skipLink}
      </a>

      <Navbar />

      <main id="main">
        <Hero />

        {/* Sections below the hero keep light surfaces over the dark
            backdrop; the shadow softens the transition between them. */}
        <div className="relative z-10 bg-bg shadow-[0_-24px_60px_-24px_rgba(10,10,15,0.45)]">
          <Suspense fallback={null}>
            <ExplodedView />
          </Suspense>
          <Suspense fallback={null}>
            <About />
          </Suspense>
          <Suspense fallback={null}>
            <Services />
          </Suspense>
          <Suspense fallback={null}>
            <Projects />
          </Suspense>
          <Suspense fallback={null}>
            <Skills />
          </Suspense>
          <Suspense fallback={null}>
            <AiSection />
          </Suspense>
          <Suspense fallback={null}>
            <Experience />
          </Suspense>
          <Suspense fallback={null}>
            <GithubSection />
          </Suspense>
          <Suspense fallback={null}>
            <Contact />
          </Suspense>
        </div>
      </main>

      <div className="relative z-10 bg-bg">
        <Footer />
      </div>
      <BackToTop />
    </div>
  )
}
